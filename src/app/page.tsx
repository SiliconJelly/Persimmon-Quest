import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import QBandStory from "./components/site/QBandStory";
import QLoopStory from "./components/site/QLoopStory";
import FourPlaces from "./components/site/FourPlaces";
import { Film, Reveal } from "./components/site/HomeMotion";
import { CASES, CaseVisual } from "./components/site/ResearchCases";
import { products, won } from "./catalog";
import { DUET_PRICE } from "./sensors";
import Partners from "./components/site/Partners";
import { StoryCarousel, type Story } from "./components/site/Storefront";

// Research carousel: an entry point into our case studies. Each slide opens its full story on /research.
const stories: Story[] = CASES.map((c, i) => ({
  id: c.id,
  eyebrow: c.eyebrow,
  title: c.title,
  line: c.line,
  cta: { label: c.cta, href: i === 0 ? "/research" : c.id === "brain-every-day" ? "/research#join" : `/research#${c.id}` },
  image: c.visual ? undefined : c.photo?.src,
  alt: c.photo?.alt ?? c.title,
  visual: c.visual ? <CaseVisual kind={c.visual} /> : undefined
}));

// The ending is where people choose what to buy, as a ladder up the body. Level one is qLoop with Access, the easiest
// way in. Level two is the Duet bundle, offered to founding members whose pre-orders help us make it. Level three is the
// wardrobe that joins them. Each path shows its signature piece from three angles (scripts/studio/closing.py, qloop.py).
const duetSaving = products.filter((p) => p.slug === "qband-sage-duo" || p.slug === "qpad-one").reduce((sum, p) => sum + p.price, 0) - DUET_PRICE;
const wardrobeFrom = Math.min(...products.filter((p) => ["Tops", "Bottoms", "Outerwear"].includes(p.category)).map((p) => p.price));
const loopPrice = products.find((p) => p.slug === "qloop")!.price;
const PATHS = [
  {
    id: "loop", level: "Level 1", badge: "Start here", title: "qLoop with Access",
    line: "A screenless band for sleep, recovery and load, with a year of Quest View Access on your phone.",
    perks: ["qLoop in Sage, Stone or Graphite", "12 months of Quest View Access", "Your morning readiness, every day"],
    price: won(loopPrice), sub: "Band included", note: "Prices are placeholders until launch.",
    cta: { label: "Meet qLoop", href: "/qloop", tone: "q-btn--ink" },
    views: ["/media/shop/qloop/sage-still.webp", "/media/shop/qloop/stone-still.webp", "/media/shop/qloop/graphite-still.webp"], label: "qLoop in Sage, Stone and Graphite"
  },
  {
    id: "duet", level: "Level 2", badge: "Founding member", title: "The Duet bundle",
    line: "Be one of the first to wear it. Your pre-order helps us make Sage Duo and qPad One and bring them to you with Quest View.",
    perks: ["Sage Duo and qPad One, made to work as one", "12 months of Quest View, bundled in", "The founding member price"],
    price: won(DUET_PRICE), sub: `Save ${won(duetSaving)}`, note: "We plan to ship by April 2027.",
    cta: { label: "Become a founding member", href: "/duet", tone: "q-btn--primary" },
    views: ["/media/site/closing/duet-front.webp", "/media/site/closing/duet-side.webp", "/media/site/closing/duet-back.webp"], label: "Sage Duo worn, seen from the front, the side and the back"
  },
  {
    id: "wear", level: "Level 3", badge: "The 2080s wardrobe", title: "Dress for the 2080s",
    line: "Clothes that sense how you move and turn it into daily quests. They join your qBand and qPad on Quest View.",
    perks: ["Heart, breath and posture sensors, woven in", "Every walk and stretch becomes a quest", "Your size, your colours, your sensors"],
    price: `From ${won(wardrobeFrom)}`, sub: "Fitted sensors included", note: "Best with Duet. Your clothes report to qPad One.",
    cta: { label: "Explore activewear", href: "/activewear", tone: "q-btn--ghost" },
    views: ["/media/site/closing/wear-front.webp", "/media/site/closing/wear-worn.webp", "/media/site/closing/wear-back.webp"], label: "The Pine Quest Hood from the front, worn, and from the back"
  }
] as const;

export default function Home() {
  return (
    <main>
      {/* ---------- Head, then wrist: qBand and qPad, who backs them, then qLoop from night to morning ---------- */}
      <QBandStory />
      <Partners tone="night" />
      <QLoopStory />

      {/* ---------- The whole lineup at a glance: four places on the body, one view ---------- */}
      <FourPlaces />

      <Film />

      {/* ---------- After the film, the research behind it: on the film's own ground, the case studies on one dark screen ---------- */}
      <div className="q-cases">
        <section className="q-section q-shell" aria-labelledby="research-title" style={{ paddingBottom: 0 }}>
          <Reveal className="q-section-head">
            <div style={{ display: "grid", gap: 20 }}>
              <span className="q-mono q-mono--bronze q-rule">Our research</span>
              <h2 id="research-title" className="q-display">Built with you<br /><em>not just for you</em></h2>
            </div>
            <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
              <p className="q-lead">Every product starts as a question we explore with older adults. These case studies show where self care is heading, and how you can help shape it from day one.</p>
              <Link className="q-link" href="/research">See all case studies <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </section>
        <StoryCarousel stories={stories} label="Research case studies" />
      </div>

      {/* ---------- The ending: three ways in, on the silk ---------- */}
      <div className="q-finale">

        <section className="q-closing-band" aria-labelledby="closing-title">
          <div className="q-closing-band__cloth" aria-hidden="true">
            <img src="/media/site/material/silk.webp" alt="" loading="lazy" />
            <span className="q-grain" />
          </div>
          <Reveal className="q-closing q-shell">
            <h2 id="closing-title" className="q-display-xl">See you on<br /><em>the long run</em></h2>
            <p className="q-lead q-closing__lead">Your quest unlocks in three levels</p>
            {/* Two matching cards. The whole card is one link, carried by its button so it is reached and read once. */}
            <ul className="q-paths">
              {PATHS.map((path) => (
                <li key={path.id} className={`q-path q-path--${path.id}`}>
                  <span className="q-tri" role="img" aria-label={path.label}>
                    {path.views.map((src) => <img key={src} src={src} alt="" loading="lazy" width={600} height={800} />)}
                  </span>
                  <div className="q-path__body">
                    <p className="q-path__level"><span className="q-path__step">{path.level}</span><span className="q-path__badge">{path.badge}</span></p>
                    <h3 className="q-path__title">{path.title}</h3>
                    <p className="q-path__line">{path.line}</p>
                    <ul className="q-path__perks">
                      {path.perks.map((perk) => <li key={perk}><Check size={18} aria-hidden="true" />{perk}</li>)}
                    </ul>
                    <div className="q-path__foot">
                      <p className="q-path__price"><b>{path.price}</b><span>{path.sub}</span></p>
                      <Link className={`q-btn ${path.cta.tone} q-path__go`} href={path.cta.href}>{path.cta.label} <ArrowRight size={18} aria-hidden="true" /></Link>
                    </div>
                    <p className="q-path__note">{path.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
