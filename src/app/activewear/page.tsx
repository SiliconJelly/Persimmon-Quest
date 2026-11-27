import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Chrono, ClothDrift, Hero, Stride } from "../components/site/HomeMotion";
import Lookbook from "../components/site/Lookbook";
import { ProductRail } from "../components/site/Storefront";
import { edits } from "../catalog";

export const metadata: Metadata = {
  title: "Activewear | Persimmon Quest",
  description: "Activewear with biosensors woven in: breath, posture and steady steps, in clothes made for how you move."
};

// Activewear: the body and the feet. The clothing story that used to sit in the middle of the homepage, now its own
// place: the silk film, the clothes that listen, the lookbook and the edits, ending on Quest Stride.
export default function ActivewearPage() {
  return (
    <main>
      <Hero />
      <Chrono />
      <Lookbook />

      <section className="q-section" aria-label="New arrivals">
        <ProductRail eyebrow="Pre-orders open" title="New arrivals" />
      </section>

      <section className="q-section q-shell" aria-labelledby="edits-title" style={{ paddingTop: 0 }}>
        <div className="q-edits__head">
          <div style={{ display: "grid", gap: 8 }}>
            <span className="q-mono q-mono--bronze">Shop the collection</span>
            <h2 id="edits-title" className="q-h2">Made for how you move</h2>
          </div>
          <nav className="q-edits__more" aria-label="More to shop">
            <Link href="/shop?c=activewear">All activewear</Link>
            <Link href="/shop?c=shoes">Footwear</Link>
            <Link href="/shop?c=accessories">Accessories</Link>
          </nav>
        </div>
        <ul className="q-edits">
          {edits.map((e) => (
            <li key={e.id}>
              <Link href={`/shop?edit=${e.id}`} className="q-cat">
                <span className="q-cat__media"><img src={e.image} alt={e.alt} loading="lazy" width={900} height={1125} /></span>
                <span className="q-cat__label">{e.label} <ArrowRight size={18} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ClothDrift />
      <div className="q-finale">
        <Stride />
      </div>
    </main>
  );
}
