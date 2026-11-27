import type { Metadata } from "next";
import { Suspense } from "react";
import ShopGrid from "./ShopGrid";
import FourPlaces from "../components/site/FourPlaces";

export const metadata: Metadata = { title: "Shop | Persimmon Quest" };

export default function ShopPage() {
  return (
    <main style={{ paddingBottom: 120 }}>
      <FourPlaces headingLevel="h1" className="q-places--top" title="Shop by place" lead="One piece for each place on the body. Start with one, and Quest View joins them as you add more." />
      <div className="q-shell">
        <h2 className="q-h2" style={{ margin: "56px 0 24px" }}>Everything</h2>
        <Suspense fallback={<div style={{ minHeight: 600 }} />}>
          <ShopGrid />
        </Suspense>
      </div>
    </main>
  );
}
