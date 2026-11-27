import { ArrowRight } from "lucide-react";
import Link from "next/link";

// The whole lineup in one look: four places on the body, one product each, and the one view they share.
// Used on the homepage, at the top of the shop and on the qLoop page (which lights its own place).

export const PLACES = [
  { id: "head", place: "Head", name: "qBand Sage Duo", line: "Focus and calm", href: "/duet", img: "/media/shop/qband-sage-duo/sage-cut.webp", alt: "Sage Duo, a woven headband with two soft forehead pods" },
  { id: "wrist", place: "Wrist", name: "qLoop", line: "Sleep, recovery and load", href: "/qloop", img: "/media/shop/qloop/sage-cut.webp", alt: "qLoop in Sage, a screenless band with a persimmon light seam" },
  { id: "body", place: "Body", name: "Activewear", line: "Breath and posture", href: "/activewear", img: "/media/shop/quest-hood/pine-cut.webp", alt: "The Pine Quest Hood, with sensors woven in" },
  { id: "feet", place: "Feet", name: "Quest Stride", line: "Steady steps", href: "/shop/quest-stride", img: "/media/shop/quest-stride/ivory-cut.webp", alt: "Quest Stride in Ivory, a walking shoe with a sensing sole" }
] as const;

type Props = { title?: string; lead?: string; current?: (typeof PLACES)[number]["id"]; headingLevel?: "h1" | "h2" | "h3"; className?: string };

export default function FourPlaces({ title = "Four places. One view.", lead = "Each piece senses where it is worn. Quest View turns all of it into one calm plan for your day.", current, headingLevel = "h2", className = "" }: Props) {
  const H = headingLevel;
  return (
    <section className={`q-places ${className}`} aria-labelledby="places-title">
      <div className="q-shell">
        <div className="q-places__head">
          <H id="places-title" className="q-display">{title}</H>
          <p className="q-lead">{lead}</p>
        </div>
        <ul className="q-places__row">
          {PLACES.map((p) => (
            <li key={p.id} className={`q-place ${current === p.id ? "is-current" : ""}`}>
              <Link href={p.href} className="q-place__link" aria-current={current === p.id ? "page" : undefined}>
                <span className="q-place__where">{p.place}</span>
                <span className="q-place__media"><img src={p.img} alt={p.alt} loading="lazy" width={1000} height={1250} /></span>
                <span className="q-place__name">{p.name} <ArrowRight size={18} aria-hidden="true" /></span>
                <span className="q-place__line">{p.line}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/quest-view" className="q-places__view">
          <span className="q-places__seam" aria-hidden="true" />
          <span><b>Quest View</b> brings all four together on your phone and qPad</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
