import { ArrowRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import type { Product } from "../../catalog";

// qLoop: what it reads, what comes with it, and how to wear it. The full story lives on /qloop.

export function LoopDetails({ product }: { product: Product }) {
  return (
    <div className="q-acc">
      <details open>
        <summary>What it reads <Plus size={20} aria-hidden="true" /></summary>
        <div className="q-acc__body">
          <ul className="q-checks">
            {product.senses.map((s) => <li key={s}><Check size={18} aria-hidden="true" />{s}</li>)}
          </ul>
          <p className="q-hint" style={{ marginTop: 12 }}>General wellness insight, not medical advice.</p>
        </div>
      </details>
      <details>
        <summary>What comes with it <Plus size={20} aria-hidden="true" /></summary>
        <div className="q-acc__body">
          <ul className="q-checks">
            <li><Check size={18} aria-hidden="true" />qLoop band and its charger</li>
            <li><Check size={18} aria-hidden="true" />12 months of Quest View Access on your phone and qPad</li>
            <li><Check size={18} aria-hidden="true" />Free exchanges for 60 days</li>
          </ul>
        </div>
      </details>
      <details>
        <summary>Wearing it <Plus size={20} aria-hidden="true" /></summary>
        <div className="q-acc__body">
          <p style={{ margin: 0 }}>
            Wear it a finger&rsquo;s width above your wrist bone, snug but comfortable, day and night. There is no screen to check:
            your sleep, readiness and load arrive on your phone each morning.
          </p>
        </div>
      </details>
      <Link className="q-link" href="/qloop" style={{ marginTop: 20 }}>How qLoop works <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  );
}
