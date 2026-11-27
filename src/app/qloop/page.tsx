import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import AppShowcase from "../components/site/AppShowcase";
import FourPlaces from "../components/site/FourPlaces";
import { productBySlug, won } from "../catalog";
import LoopHero from "./LoopHero";

export const metadata: Metadata = {
  title: "qLoop | Persimmon Quest",
  description: "A screenless wristband that reads your sleep, recovery and load, with Quest View Access on your phone.",
  openGraph: { title: "qLoop by Persimmon Quest", description: "Wear it and forget it. One morning number for how ready you are.", images: ["/media/shop/qloop/sage-still.webp"] }
};

// The qLoop page, after the pattern of a membership page: one hero, the four things it reads (each marked with the
// plans that include it), people wearing it, the phone, the first thirty days, the colours, and plain reassurance.

const READS = [
  { id: "sleep", title: "Sleep", line: "How long, how deep and how regular, night after night.", plans: "Access and Pro" },
  { id: "ready", title: "Readiness", line: "One morning number from your heart rate, HRV and temperature, against your own usual.", plans: "Access and Pro" },
  { id: "load", title: "Load", line: "Steps, sprints and effort across the week, so hard days and easy days stay in balance.", plans: "Access and Pro" },
  { id: "heat", title: "Heat", line: "On hot Korean summer days, a nudge to slow down, drink and cool off before it shows.", plans: "Access and Pro", beta: true }
] as const;

const DAYS = [
  { src: "/media/shop/qloop/sage-context.webp", alt: "Two people in their sixties stretching on a mat at home, both wearing qLoop", who: "A stretch at home", chip: "Ready 82" },
  { src: "/media/shop/qloop/stone-context.webp", alt: "A woman with silver hair on a brisk morning walk, a Stone qLoop on the wrist", who: "A walk in the park", chip: "Steady pace, 5.1 km" },
  { src: "/media/shop/qloop/graphite-context.webp", alt: "A young footballer lacing up before training, a Graphite qLoop on the wrist", who: "Sprints on the pitch", chip: "12 sprints" }
] as const;

const FIRST_DAYS = [
  { day: "Day 1", title: "Put it on and live as usual", line: "Wear it day and night. qLoop starts learning what normal looks like for you." },
  { day: "Day 7", title: "Your first readiness score", line: "A week of nights is enough for a first morning number." },
  { day: "Day 14", title: "Trends you can trust", line: "Sleep and load patterns settle, and the gentle nudges begin." },
  { day: "Day 30", title: "Your baseline is set", line: "Every number now speaks about you, not about an average." }
] as const;

function Visual({ id }: { id: (typeof READS)[number]["id"] }) {
  if (id === "sleep") {
    // A night's stages, from awake at the top to deep at the bottom
    const steps = [0, 1, 2, 3, 2, 1, 2, 3, 3, 2, 1, 1, 2, 1, 0];
    const d = steps.map((s, i) => `${i === 0 ? "M" : "L"}${i * 20} ${14 + s * 18} H${(i + 1) * 20}`).join(" ");
    return <svg viewBox="0 0 300 80" className="ql-vis"><path d={d} className="ql-vis__line" /></svg>;
  }
  if (id === "ready") {
    return (
      <svg viewBox="0 0 120 120" className="ql-vis ql-vis--ring">
        <circle cx="60" cy="60" r="46" className="ql-vis__track" />
        <circle cx="60" cy="60" r="46" className="ql-vis__ring" pathLength={100} strokeDasharray="82 100" transform="rotate(-90 60 60)" />
        <text x="60" y="68" textAnchor="middle" className="ql-vis__num">82</text>
      </svg>
    );
  }
  if (id === "load") {
    const bars = [38, 52, 30, 64, 44, 22, 58];
    return (
      <svg viewBox="0 0 300 80" className="ql-vis">
        {bars.map((b, i) => <rect key={i} x={i * 42 + 6} y={76 - b} width="28" height={b} rx="5" className={i === 6 ? "ql-vis__bar is-today" : "ql-vis__bar"} />)}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 300 80" className="ql-vis">
      <defs><linearGradient id="ql-heat" x1="0" x2="1"><stop offset="0" stopColor="#d8ddd2" /><stop offset="0.6" stopColor="#ebc09e" /><stop offset="1" stopColor="#e8692f" /></linearGradient></defs>
      <rect x="6" y="34" width="288" height="12" rx="6" fill="url(#ql-heat)" />
      <circle cx="214" cy="40" r="11" className="ql-vis__dot" />
    </svg>
  );
}

export default function QLoopPage() {
  const p = productBySlug("qloop")!;
  return (
    <main className="ql">
      <LoopHero price={won(p.price)} />

      <section id="reads" className="ql-reads" aria-labelledby="reads-title">
        <div className="q-shell">
          <div className="ql-head">
            <h2 id="reads-title" className="q-display">Four things it reads<br /><em>so you don&rsquo;t have to</em></h2>
            <p className="q-lead">No screen on your wrist. The insight waits on your phone and qPad, in plain words.</p>
          </div>
          <ul className="ql-reads__grid">
            {READS.map((r) => (
              <li key={r.id} className="ql-read">
                <Visual id={r.id} />
                <h3>{r.title}</h3>
                <p>{r.line}</p>
                <p className="ql-avail"><span>Available on {r.plans}</span>{"beta" in r && <span className="ql-avail__beta">Beta</span>}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ql-days" aria-labelledby="days-title">
        <div className="q-shell">
          <div className="ql-head">
            <h2 id="days-title" className="q-display">Every age moves differently</h2>
            <p className="q-lead">Same band. Your own loop.</p>
          </div>
          <ul className="ql-days__row">
            {DAYS.map((d) => (
              <li key={d.src}>
                <figure>
                  <img src={d.src} alt={d.alt} width={960} height={1200} loading="lazy" />
                  <figcaption><span>{d.who}</span><b>{d.chip}</b></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppShowcase />

      <section className="ql-first" aria-labelledby="first-title">
        <div className="q-shell">
          <div className="ql-head">
            <h2 id="first-title" className="q-display">Your first 30 days</h2>
            <p className="q-lead">A screenless band earns its numbers. Here is what to expect, and when.</p>
          </div>
          <ol className="ql-first__line">
            {FIRST_DAYS.map((f) => (
              <li key={f.day}>
                <span className="ql-first__day">{f.day}</span>
                <h3>{f.title}</h3>
                <p>{f.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ql-colours" aria-labelledby="colours-title">
        <div className="q-shell">
          <div className="ql-head">
            <h2 id="colours-title" className="q-display">Three colours<br /><em>one light</em></h2>
            <p className="q-lead">The persimmon seam glows softly while qLoop reads you, and stays dark the rest of the time.</p>
          </div>
          <ul className="ql-colours__row">
            {p.colorways.map((c) => (
              <li key={c.name}>
                <Link href={`/shop/qloop?colour=${c.name.toLowerCase()}`}>
                  <img src={c.still!} alt={`qLoop in ${c.name}`} width={1000} height={1250} loading="lazy" />
                  <span>{c.name}</span>
                </Link>
              </li>
            ))}
            <li className="ql-colours__seam">
              <img src="/media/shop/qloop/stone-seam.webp" alt="Close up of the qLoop pod and its persimmon light seam" width={1000} height={1250} loading="lazy" />
              <span>The light seam</span>
            </li>
          </ul>
        </div>
      </section>

      <FourPlaces title="One part of something bigger" lead="qLoop reads the wrist. Add a qBand, clothes that listen and a sensing sole, and Quest View sees the whole day." current="wrist" />

      <section className="ql-trust" aria-labelledby="trust-title">
        <div className="q-shell">
          <h2 id="trust-title" className="q-sr">Our promises</h2>
          <ul className="ql-trust__row">
            <li><Check size={20} aria-hidden="true" /><div><h3>Free exchanges for 60 days</h3><p>Wrong colour or wrong fit, we swap it.</p></div></li>
            <li><Check size={20} aria-hidden="true" /><div><h3>Your data is yours</h3><p>See it, export it or delete it at any time. Family see only what you share.</p></div></li>
            <li><Check size={20} aria-hidden="true" /><div><h3>Honest about what it is</h3><p>General wellness insight, not a medical device. We show the research behind every feature.</p></div></li>
          </ul>
        </div>
      </section>

      <section className="ql-more" aria-label="More about qLoop">
        <div className="q-shell ql-more__row">
          <Link href="/research#qloop-labs" className="ql-more__card">
            <h2>What your wrist can tell you</h2>
            <p>Sixteen use cases, each with the study behind it.</p>
            <span>qLoop Labs <ArrowRight size={18} aria-hidden="true" /></span>
          </Link>
          <Link href="/quest-view/pro" className="ql-more__card ql-more__card--dark">
            <h2>For football coaches</h2>
            <p>Quest View Pro shows your squad&rsquo;s sleep, load and heat before training.</p>
            <span>Quest View Pro <ArrowRight size={18} aria-hidden="true" /></span>
          </Link>
          <div className="ql-more__card ql-more__card--gift">
            <h2>A gift that keeps watch</h2>
            <p>For Parents&rsquo; Day, Chuseok and Seollal, or the long weeks of exam season.</p>
            <Link className="q-link" href="/shop/qloop">Give qLoop <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
