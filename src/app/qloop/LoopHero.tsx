"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useState } from "react";

const COLOURS = [
  { id: "sage", name: "Sage", hex: "#5d6b4b", note: "Matches Sage Duo" },
  { id: "stone", name: "Stone", hex: "#8b8178", note: "Warm and quiet" },
  { id: "graphite", name: "Graphite", hex: "#3b3937", note: "Made for the pitch" }
] as const;

// The qLoop page opens on the band alone, its seam lit, with the three colours to choose from beside the words.
export default function LoopHero({ price }: { price: string }) {
  const [pick, setPick] = useState(0);
  const c = COLOURS[pick];
  return (
    <section className="ql-hero" aria-labelledby="ql-title">
      <div className="q-shell ql-hero__grid">
        <div className="ql-hero__words">
          <h1 id="ql-title" className="ql-hero__name">qLoop</h1>
          <p className="ql-hero__title">Wear it and forget it</p>
          <p className="ql-hero__lead">A screenless band that reads your sleep, recovery and load. Each morning, one number on your phone tells you how ready you are.</p>
          <div className="ql-hero__pick" role="radiogroup" aria-label="Colour">
            {COLOURS.map((k, i) => (
              <button key={k.id} type="button" role="radio" aria-checked={pick === i} onClick={() => setPick(i)} style={{ "--sw": k.hex } as CSSProperties}>
                <i aria-hidden="true" />{k.name}
              </button>
            ))}
          </div>
          <p className="ql-hero__price"><b>{price}</b> with 12 months of Quest View Access</p>
          <div className="ql-hero__ctas">
            <Link className="q-btn q-btn--primary" href={`/shop/qloop?colour=${c.id}`}>Reserve qLoop <ArrowRight size={18} aria-hidden="true" /></Link>
            <a className="q-btn q-btn--ghost" href="#reads">What it reads</a>
          </div>
        </div>
        <div className="ql-hero__stage">
          <span className="ql-hero__halo" aria-hidden="true" />
          {COLOURS.map((k, i) => (
            <img key={k.id} src={`/media/site/qloop/band-${k.id}.webp`} alt={i === pick ? `qLoop in ${k.name}: a screenless band with a pebble pod and a persimmon light seam` : ""}
              aria-hidden={i === pick ? undefined : true} className={i === pick ? "is-on" : ""} width={900} height={1241} fetchPriority={i === 0 ? "high" : undefined} />
          ))}
          <p className="ql-hero__note" aria-live="polite">{c.name}. {c.note}</p>
        </div>
      </div>
    </section>
  );
}
