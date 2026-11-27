"use client";

import Link from "next/link";
import { AnimatePresence, type MotionValue, type Variants, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";

// qLoop, the screenless wristband, told in one pinned scroll that picks up the night the qBand story ends in.
// One line of light carries it: it leaves the persimmon seam on the band, runs through the night as a calm heart
// trace, curls into the morning's readiness ring as the room turns to dawn, runs out through three people's days, and
// comes back to the band. The scene follows the scroll; the words change by step, one calm block at a time.
// On phones the scene follows the finger directly and nothing in it uses a filter, so every frame stays cheap.
// Pictures come from scripts/studio/qloop.py.

const COLOURS = [
  { id: "sage", name: "Sage", hex: "#5d6b4b" },
  { id: "stone", name: "Stone", hex: "#8b8178" },
  { id: "graphite", name: "Graphite", hex: "#3b3937" }
] as const;
type Colour = (typeof COLOURS)[number]["id"];
const BAND = (c: Colour) => `/media/site/qloop/band-${c}.webp`;
// The cutouts share one shape; the seam's middle, as shares of the picture
const ASPECT = 0.725;
const SEAM = { x: 0.47, y: 0.46 };

const DAYS = [
  { id: "stretch", src: "/media/site/qloop/stretch.webp", alt: "Two people in their sixties stretching on a mat at home, both wearing qLoop", chip: "Ready", value: "82" },
  { id: "walk", src: "/media/site/qloop/walk.webp", alt: "A woman with silver hair on a brisk morning walk in the park, a Stone qLoop on the wrist", chip: "Steady pace", value: "5.1 km" },
  { id: "futsal", src: "/media/site/qloop/futsal.webp", alt: "A young footballer lacing up before training, a Graphite qLoop on the wrist", chip: "Sprints", value: "12" }
] as const;

// Where each beat sits along the scroll, from 0 to 1
const T = {
  shrink: [0.1, 0.2] as const, // the band steps aside to make room for the night
  trace: [0.17, 0.37] as const, // the line leaves the seam and runs through the night
  ring: [0.36, 0.48] as const, // it curls into the morning ring
  dawn: [0.42, 0.55] as const, // the room turns to day
  days: [0.55, 0.8] as const, // three people's days
  back: [0.8, 0.88] as const // the band comes back, in your colour
};

const CHAPTERS = [
  { at: 0, title: "qLoop", line: "Nothing to look at. Everything to know." },
  { at: 0.16, title: "It reads your night", line: "Heart rate, breathing and skin temperature, quietly, while you sleep." },
  { at: 0.43, title: "One morning number", line: "How ready you are today, measured against your own nights, not anyone else's." },
  { at: 0.56, title: "Every age moves differently", line: "A stretch at home, a walk in the park, sprints on the pitch. Same band, your own loop." },
  { at: 0.81, title: "One loop around your day", line: "Included with Quest View Access. Choose your colour." }
] as const;
const SLACK = 0.003;

/* ---------- small helpers ---------- */
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const along = (v: number, [a, b]: readonly number[]) => clamp01((v - a) / (b - a));

type Box = { cx: number; cy: number; w: number };
type Frame = { x: number; y: number; w: number; h: number };

/** Where everything sits: the words in a column on the left of wide screens, above the scene on tall ones. */
function plan(w: number, h: number) {
  const wide = w >= 900 && w / h > 1.05;
  const V = wide ? { l: w * 0.4, t: h * 0.12, r: w * 0.97, b: h * 0.92 } : { l: w * 0.05, t: Math.max(h * 0.34, 250), r: w * 0.95, b: h - 40 };
  const vw = V.r - V.l, vh = V.b - V.t, vx = (V.l + V.r) / 2, vy = (V.t + V.b) / 2;
  const hero: Box = { cx: vx, cy: vy, w: Math.min(vw * 0.62, vh * 0.86 * ASPECT) };
  const small: Box = wide
    ? { cx: V.l + vw * 0.12, cy: V.t + vh * 0.26, w: hero.w * 0.42 }
    : { cx: V.l + vw * 0.16, cy: V.t + vh * 0.16, w: hero.w * 0.44 };
  const r = wide ? Math.min(vw * 0.2, vh * 0.3) : Math.min(vw * 0.3, vh * 0.24);
  const ring = wide ? { cx: V.l + vw * 0.7, cy: V.t + vh * 0.58, r } : { cx: vx + vw * 0.08, cy: V.b - r - vh * 0.08, r };
  // The days: three frames side by side on wide screens, one at a time on phones
  const fw = wide ? Math.min((vw - 48) / 3, vh * 0.78 * 0.8) : Math.min(vw * 0.8, vh * 0.86 * 0.8);
  const fh = fw / 0.8;
  const frames: Frame[] = wide
    ? [0, 1, 2].map((i) => ({ x: vx - (fw * 3 + 48) / 2 + i * (fw + 24), y: vy - fh / 2, w: fw, h: fh }))
    : [0, 1, 2].map(() => ({ x: vx - fw / 2, y: vy - fh / 2, w: fw, h: fh }));
  return { w, h, wide, hero, small, ring, frames };
}
type Plan = ReturnType<typeof plan>;

/** The night's heart trace: from the seam to the ring, calm and slowing, with the soft swells of a sleeping pulse. */
function trace(x0: number, y0: number, x1: number, y1: number, cycles: number, amp: number) {
  const steps = 220, len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const env = Math.pow(Math.sin(Math.PI * t), 0.7) * (1 - 0.45 * t);
    const off = amp * env * (Math.sin(t * Math.PI * 2 * cycles) * 0.8 + Math.sin(t * Math.PI * 2 * cycles * 0.37 + 1.1) * 0.35);
    pts.push(`${(x0 + (x1 - x0) * t + nx * off).toFixed(1)} ${(y0 + (y1 - y0) * t + ny * off).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

/** Where the band sits for a given moment of the scroll. */
function bandPose(v: number, L: Plan) {
  const s = smooth(along(v, T.shrink)), b = smooth(along(v, T.back));
  const out = smooth(along(v, [T.ring[0], T.ring[0] + 0.06]));
  const cx = mix(mix(L.hero.cx, L.small.cx, s), L.hero.cx, b);
  const cy = mix(mix(L.hero.cy, L.small.cy, s), L.hero.cy, b);
  const w = mix(mix(L.hero.w, L.small.w, s), L.hero.w, b);
  const o = b > 0 ? b : 1 - out;
  return { cx, cy, w, o };
}

const EASE = [0.22, 1, 0.36, 1] as const;
const spot: Variants = {
  enter: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  leave: { opacity: 0, transition: { duration: 0.2, ease: "linear" } }
};

/** One day, framed: on wide screens the three arrive one after another; on phones each takes the frame in turn. */
function Day({ p, d, i, L }: { p: MotionValue<number>; d: (typeof DAYS)[number]; i: number; L: Plan }) {
  const [a, b] = T.days, step = (b - a) / 3;
  const o = useTransform(() => {
    const v = p.get();
    if (L.wide) return smooth(along(v, [a + i * 0.035, a + i * 0.035 + 0.05])) * (1 - smooth(along(v, [b, b + 0.04])));
    const from = a + i * step, to = from + step;
    return smooth(along(v, [from - 0.02, from + 0.02])) * (i === 2 ? 1 - smooth(along(v, [b, b + 0.04])) : 1 - smooth(along(v, [to - 0.02, to + 0.02])));
  });
  const y = useTransform(() => (1 - smooth(along(p.get(), [a + i * 0.035, a + i * 0.035 + 0.06]))) * (L.wide ? 40 : 18));
  const f = L.frames[i];
  return (
    <motion.figure className="q-loop__day" style={{ left: f.x, top: f.y, width: f.w, height: f.h, opacity: o, y }}>
      <img src={d.src} alt={d.alt} width={800} height={1000} loading="lazy" />
      <figcaption className="q-loop__chip"><span>{d.chip}</span><b>{d.value}</b></figcaption>
    </motion.figure>
  );
}

/** For anyone who prefers less motion: the same story in order, standing still. */
function Still() {
  return (
    <section className="q-loop q-loop--still" aria-labelledby="loop-title">
      <div className="q-shell q-loop__flow">
        <h2 id="loop-title" className="q-loop__name">qLoop</h2>
        <img src={BAND("sage")} alt="qLoop in Sage: a screenless band with a pebble pod and a persimmon light seam" width={882} height={1205} className="q-loop__stillband" />
        {CHAPTERS.slice(1).map((c) => (
          <div key={c.title} className="q-loop__chapter"><h3>{c.title}</h3><p>{c.line}</p></div>
        ))}
        <div className="q-loop__stilldays">
          {DAYS.map((d) => <img key={d.id} src={d.src} alt={d.alt} width={800} height={1000} loading="lazy" />)}
        </div>
        <div className="q-loop__links">
          <Link className="q-btn q-btn--primary" href="/qloop">Meet qLoop</Link>
          <Link className="q-btn q-btn--ghost" href="/quest-view/pro">For coaches</Link>
        </div>
      </div>
    </section>
  );
}

export default function QLoopStory() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);

  // Progress through the story, measured against the screen's smallest height so a phone's toolbar never moves it
  const { scrollY } = useScroll();
  const geo = useMotionValue({ top: 0, span: 1 });
  const raw = useTransform(() => clamp01((scrollY.get() - geo.get().top) / geo.get().span));
  const eased = useSpring(raw, { stiffness: 130, damping: 30, mass: 0.6, restDelta: 0.0002 });
  const touch = useMotionValue(0);
  const p = useTransform(() => { const r = raw.get(), e = eased.get(); return touch.get() ? r : e; });
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(hover: none) and (pointer: coarse)");
    const sync = () => { touch.set(q.matches ? 1 : 0); setLite(q.matches); };
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, [touch]);

  const [L, setL] = useState<Plan>(() => plan(1440, 900));
  const [ready, setReady] = useState(false);
  const size = useMotionValue<Plan>(L);
  useEffect(() => {
    const el = stage.current, section = ref.current;
    if (!el || !section) return;
    let last = "";
    const sync = () => {
      const h = Math.min(el.clientHeight, probeRef.current?.offsetHeight || Infinity);
      geo.set({ top: section.getBoundingClientRect().top + window.scrollY, span: Math.max(1, section.offsetHeight - h) });
      const key = `${el.clientWidth},${h}`;
      if (key === last) return;
      last = key;
      const next = plan(el.clientWidth, h);
      size.set(next); setL(next); setReady(true);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    // Sections above this one can still change height as their pictures load
    const onLoad = () => sync();
    window.addEventListener("load", onLoad);
    return () => { ro.disconnect(); window.removeEventListener("load", onLoad); };
  }, [size, geo]);

  // Which chapter, whether day has come, and the colour chosen at the end
  const [chapter, setChapter] = useState(0);
  const [day, setDay] = useState(false);
  const [colour, setColour] = useState<Colour>("sage");
  useMotionValueEvent(p, "change", (v) => {
    let i = chapter;
    while (i + 1 < CHAPTERS.length && v > CHAPTERS[i + 1].at + SLACK) i++;
    while (i > 0 && v < CHAPTERS[i].at - SLACK) i--;
    if (i !== chapter) setChapter(i);
    const d = v > (T.dawn[0] + T.dawn[1]) / 2;
    if (d !== day) setDay(d);
  });

  // The band, by its centre
  const pose = useTransform(() => bandPose(p.get(), size.get()));
  const bandStyle = {
    x: useTransform(() => pose.get().cx), y: useTransform(() => pose.get().cy),
    scale: useTransform(() => pose.get().w / size.get().hero.w), opacity: useTransform(() => pose.get().o),
    width: L.hero.w, marginLeft: -L.hero.w / 2, marginTop: -L.hero.w / ASPECT / 2
  };
  const glow = useTransform(() => (1 - smooth(along(p.get(), [T.shrink[0], T.trace[0] + 0.04]))) * 0.9 + smooth(along(p.get(), T.back)) * 0.35);
  const night = useTransform(() => 1 - smooth(along(p.get(), T.dawn)));

  // The line: from the seam of the band (where it rests at the start of the night) to the ring
  const { d, ring, labels } = useMemo(() => {
    const sx = L.small.cx + (SEAM.x - 0.5) * L.small.w, sy = L.small.cy + (SEAM.y - 0.5) * (L.small.w / ASPECT);
    const ex = L.ring.cx - L.ring.r, ey = L.ring.cy;
    const len = Math.hypot(ex - sx, ey - sy);
    const d = trace(sx, sy, ex, ey, Math.max(3, Math.round(len / 95)), L.wide ? 16 : 11);
    const { cx, cy, r } = L.ring;
    const ring = `M${ex.toFixed(1)} ${ey.toFixed(1)} A${r} ${r} 0 1 1 ${(cx + r).toFixed(1)} ${cy.toFixed(1)} A${r} ${r} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    const at = (t: number) => ({ x: sx + (ex - sx) * t, y: sy + (ey - sy) * t });
    const labels = [{ t: L.wide ? 0.08 : 0.22, text: "11 pm" }, { t: 0.5, text: "3 am" }, { t: 0.93, text: "6:40 am" }].map((l) => ({ ...l, ...at(l.t) }));
    return { d, ring, labels };
  }, [L]);
  const draw = useTransform(() => 1 - along(p.get(), T.trace));
  const ringDraw = useTransform(() => 1 - smooth(along(p.get(), T.ring)));
  const lineO = useTransform(() => smooth(along(p.get(), [T.trace[0] - 0.01, T.trace[0] + 0.01])) * (1 - smooth(along(p.get(), [T.days[0] - 0.02, T.days[0] + 0.02]))));
  const scoreO = useTransform(() => smooth(along(p.get(), [T.ring[1] - 0.03, T.ring[1] + 0.01])) * (1 - smooth(along(p.get(), [T.days[0] - 0.02, T.days[0] + 0.02]))));
  const labelO = [0, 1, 2].map((i) => useTransform(() => smooth(along(p.get(), [T.trace[0] + (T.trace[1] - T.trace[0]) * (0.05 + i * 0.42), T.trace[0] + (T.trace[1] - T.trace[0]) * (0.12 + i * 0.42)])) * (1 - smooth(along(p.get(), [T.days[0] - 0.02, T.days[0] + 0.02])))));
  const pickO = useTransform(() => smooth(along(p.get(), [T.back[0] + 0.02, T.back[1]])));

  if (reduce) return <Still />;
  const c = CHAPTERS[chapter];
  const last = chapter === CHAPTERS.length - 1;

  return (
    <section ref={ref} className={`q-loop ${ready ? "is-ready" : ""} ${day ? "is-day" : ""} ${lite ? "is-lite" : ""}`} aria-labelledby="loop-title">
      <div ref={stage} className="q-loop__sticky">
        <div ref={probeRef} className="q-loop__probe" aria-hidden="true" />
        <motion.div className="q-loop__night" style={{ opacity: night }} aria-hidden="true" />

        <motion.div className="q-loop__glow" style={{ opacity: glow, left: bandStyle.x, top: bandStyle.y, width: L.hero.w * 1.6, height: L.hero.w * 1.6 }} aria-hidden="true" />

        <svg className="q-loop__line" aria-hidden="true">
          <motion.g style={{ opacity: lineO }}>
            <circle className="q-loop__track" cx={L.ring.cx} cy={L.ring.cy} r={L.ring.r} />
            <motion.path className="q-loop__trace" d={d} pathLength={1} style={{ strokeDashoffset: draw }} />
            <motion.path className="q-loop__trace q-loop__trace--ring" d={ring} pathLength={1} style={{ strokeDashoffset: ringDraw }} />
          </motion.g>
          {labels.map((l, i) => (
            <motion.text key={l.text} className="q-loop__time" x={L.wide ? l.x : l.x + 44} y={L.wide ? l.y - 40 : l.y + 4} style={{ opacity: labelO[i] }}>{l.text}</motion.text>
          ))}
        </svg>

        <motion.div className="q-loop__score" style={{ opacity: scoreO, left: L.ring.cx, top: L.ring.cy, width: L.ring.r * 1.6 }} aria-hidden="true">
          <b>82</b>
          <span>Ready</span>
          <small>Slept 7 h 20 m, heart rate settled early</small>
        </motion.div>

        {DAYS.map((d, i) => <Day key={d.id} p={p} d={d} i={i} L={L} />)}

        <motion.div className="q-loop__band" style={bandStyle} role="img" aria-label={`qLoop in ${COLOURS.find((k) => k.id === colour)!.name}: a screenless band with a pebble pod and a persimmon light seam`}>
          {COLOURS.map((k) => (
            <img key={k.id} src={BAND(k.id)} alt="" width={900} height={1241} className={k.id === colour ? "is-on" : ""} fetchPriority={k.id === "sage" ? "high" : undefined} />
          ))}
          <i className="q-loop__seamlight" aria-hidden="true" />
        </motion.div>

        <div className="q-shell q-loop__words">
          <div className={`q-loop__copy ${day ? "is-day" : ""}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={chapter} className="q-loop__spot" variants={spot} initial="enter" animate="show" exit="leave">
                {chapter === 0
                  ? <h2 id="loop-title" className="q-loop__name">{c.title}</h2>
                  : <p className="q-loop__title" aria-hidden="true">{c.title}</p>}
                <p className="q-loop__caption" aria-hidden={chapter > 0 ? true : undefined}>{c.line}</p>
                {last && (
                  <>
                    <motion.div className="q-loop__swatches" role="radiogroup" aria-label="qLoop colour" style={{ opacity: pickO }}>
                      {COLOURS.map((k) => (
                        <button key={k.id} type="button" role="radio" aria-checked={colour === k.id} onClick={() => setColour(k.id)} style={{ "--sw": k.hex } as CSSProperties}>
                          <i aria-hidden="true" />{k.name}
                        </button>
                      ))}
                    </motion.div>
                    <div className="q-loop__links">
                      <Link className="q-btn q-btn--primary" href="/qloop">Meet qLoop</Link>
                      <Link className="q-btn q-btn--ghost" href="/quest-view/pro">For coaches</Link>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {chapter > 0 && <h2 id="loop-title" className="q-sr">qLoop</h2>}
          <div className="q-sr">
            {CHAPTERS.slice(1).map((m) => <div key={m.title}><h3>{m.title}</h3><p>{m.line}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
