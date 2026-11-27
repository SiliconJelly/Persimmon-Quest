import type { Metadata } from "next";
import { ArrowRight, CalendarDays, Check, MessageSquareText, Ruler, Thermometer, TrendingUp } from "lucide-react";
import Link from "next/link";
import SquadBoard from "./SquadBoard";

export const metadata: Metadata = {
  title: "Quest View Pro for football clubs | Persimmon Quest",
  description: "Quest View Pro shows a youth football coach their squad's sleep, load and heat before training, with qLoop on every wrist and guardian consent built in.",
  openGraph: { title: "Quest View Pro", description: "Know your squad before warm up. 훈련 전에 먼저 보는 오늘의 스쿼드", images: ["/media/site/qloop/squad.webp"] }
};

// Quest View Pro: the coach's view, for youth football clubs in Korea. It leads with the squad board, then the
// five modules, the facts on summer heat, and the promise to players and parents. Korean sits beside English, since
// the coaches it speaks to read Korean first.

const MODULES = [
  { Icon: Thermometer, en: "Heat safety", ko: "폭염 안전", line: "Heat warnings, the WBGT you measure on site, a cooling break timer and each player's acclimatisation days.", tag: "Beta" },
  { Icon: TrendingUp, en: "Weekly load", ko: "주간 훈련량", line: "This week against the last four, as one band of colour. Spikes are noted; nothing is called an injury risk." },
  { Icon: Ruler, en: "Growth check", ko: "성장기 체크", line: "Coaches or parents enter height each month. A fast growth spurt brings a gentle prompt to ease the load." },
  { Icon: CalendarDays, en: "School calendar", ko: "학기 캘린더", line: "Exam weeks, tournaments and the days of school a player has already used, beside their sleep." },
  { Icon: MessageSquareText, en: "Parent report", ko: "학부모 리포트", line: "A short weekly note on sleep, load and heat days, shared with the parents a player chooses." }
] as const;

const PROMISES = [
  "Parents give verified consent for every player under 14, and health data has its own separate consent.",
  "Players aged 14 to 17 choose for themselves; their parents are told.",
  "Coaches see colours and reasons, never raw heart, sleep or cycle data.",
  "The board is never used to pick or drop a player, and there are no leaderboards.",
  "Every view of a player's data is logged, and players can see the log.",
  "Data stays in Korea and is deleted at the end of the season or when a player leaves.",
  "Quest View Pro is not a medical device. A worrying sign is a prompt to talk, and to refer to a doctor."
];

const PILOT = [
  { title: "Talk to us", line: "Tell us about your club, your age groups and your season." },
  { title: "Fit the squad", line: "Every player gets a qLoop. Parents and players give consent in the app." },
  { title: "A season together", line: "We meet each month, and the board changes with what your coaches need." }
];

export default function ProPage() {
  return (
    <main className="qp">
      <section className="qp-hero" aria-labelledby="qp-title">
        <div className="q-shell qp-hero__grid">
          <div className="qp-hero__words">
            <p className="qp-hero__mode">Quest View Pro <span>for football clubs</span></p>
            <h1 id="qp-title" className="qp-hero__title">Know your squad before warm up</h1>
            <p className="qp-hero__ko" lang="ko">훈련 전에 먼저 보는 오늘의 스쿼드</p>
            <p className="qp-hero__lead">Every player wears a qLoop. Before training, the board shows who slept well, who had a heavy week and who needs water on a hot day, so 감독님 and 코치님 can start with the right conversation.</p>
            <div className="qp-hero__ctas">
              <Link className="q-btn q-btn--primary" href="/contact">Apply for the club pilot <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className="q-btn qp-btn--line" href="#board">See the board</a>
            </div>
          </div>
          <figure className="qp-hero__photo">
            <img src="/media/site/qloop/squad.webp" alt="Two young footballers resting on the grass after training, qLoop bands on their wrists" width={900} height={1225} />
          </figure>
        </div>
      </section>

      <section id="board" className="qp-boardsec" aria-labelledby="board-title">
        <div className="q-shell qp-boardsec__grid">
          <div className="qp-head">
            <h2 id="board-title" className="q-display">Today&rsquo;s squad</h2>
            <p className="qp-ko" lang="ko">오늘의 스쿼드 컨디션</p>
            <p className="q-lead">One tile per player, from their sleep, overnight recovery and the week&rsquo;s load, against their own usual. Tap a number to see why.</p>
          </div>
          <SquadBoard />
        </div>
      </section>

      <section className="qp-modules" aria-labelledby="modules-title">
        <div className="q-shell">
          <div className="qp-head">
            <h2 id="modules-title" className="q-display">Made for a Korean season</h2>
            <p className="q-lead">Summer heat, school weeks and growing bodies, in five small tools that sit beside the board.</p>
          </div>
          <ul className="qp-modules__grid">
            {MODULES.map(({ Icon, en, ko, line, ...m }) => (
              <li key={en} className="qp-module">
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                <h3>{en} <span lang="ko">{ko}</span></h3>
                <p>{line}</p>
                {"tag" in m && <span className="qp-module__tag">{m.tag}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="qp-heat" aria-labelledby="heat-title">
        <div className="q-shell qp-heat__grid">
          <h2 id="heat-title" className="qp-heat__stat"><b>4,460</b> heat illness cases in Korea in 2025, nearly four in five outdoors</h2>
          <div className="qp-heat__side">
            <p>Most youth teams train outdoors through July and August, often on artificial turf, and most have no medical trainer on the touchline. A cooling break timer and a heat note for each player turn a hot afternoon into a planned one.</p>
            <p className="qp-heat__src">Source: Korea Disease Control and Prevention Agency, Public Health Weekly Report, 2026.</p>
          </div>
        </div>
      </section>

      <section className="qp-promise" aria-labelledby="promise-title">
        <div className="q-shell qp-promise__grid">
          <div className="qp-head">
            <h2 id="promise-title" className="q-display">Our promise to players and parents</h2>
            <p className="qp-ko" lang="ko">선수와 학부모님께 드리는 약속</p>
          </div>
          <ul className="qp-promise__list">
            {PROMISES.map((t) => <li key={t}><Check size={20} aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="qp-pilot" aria-labelledby="pilot-title">
        <div className="q-shell">
          <div className="qp-head">
            <h2 id="pilot-title" className="q-display">How the club pilot works</h2>
            <p className="qp-ko" lang="ko">클럽 파일럿 진행 방법</p>
          </div>
          <ol className="qp-pilot__steps">
            {PILOT.map((s, i) => (
              <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.line}</p></li>
            ))}
          </ol>
          <div className="qp-pilot__cta">
            <Link className="q-btn q-btn--primary" href="/contact">Apply for the club pilot <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link className="q-link" href="/qloop">About qLoop <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
