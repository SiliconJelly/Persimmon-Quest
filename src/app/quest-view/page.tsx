import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import QuestViewStory from "./QuestViewStory";

export const metadata: Metadata = {
  title: "Quest View | Persimmon Quest",
  description: "Four keys, one gentle companion. Quest View brings movement, calm and sleep together on qPad, and learns your rhythm."
};

export default function QuestViewPage() {
  return (
    <main className="qv">
      <QuestViewStory />
      {/* The second mode: the same view, for a coach and a whole squad */}
      <section className="qv-pro" aria-labelledby="qv-pro-title">
        <div className="q-shell qv-pro__inner">
          <div>
            <p className="qv-pro__modes"><span>Access, for you and your family</span><span className="is-pro">Pro, for coaches and clubs</span></p>
            <h2 id="qv-pro-title" className="q-display">Quest View Pro</h2>
            <p className="q-lead">The same calm view, for a whole squad. Youth football coaches see who slept well, who had a heavy week and who needs water on a hot day, before training starts.</p>
          </div>
          <Link className="q-btn q-btn--light" href="/quest-view/pro">See Quest View Pro <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
