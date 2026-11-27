"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";

// qLoop Labs: what a wrist can tell you, one use case at a time, each with the published study behind it.
// The studies used other teams' wrist and ring wearables; they show what the signals can do, never qLoop's own results.
// Every citation was checked against PubMed (authors, year, journal, DOI). Sources: docs/qloop-redesign-plan.md.

type Level = "proven" | "promising" | "testing";
type Area = "Ageing well" | "Sleep" | "Recovery" | "Stress" | "Women's health" | "Heat" | "Young athletes";
type Study = { cite: string; doi?: string };
type Case = { id: string; title: string; line: string; area: Area; signals: string[]; level: Level; see: string; studies: Study[]; limit: string; regulated?: boolean };

const LEVELS: Record<Level, string> = { proven: "Proven on the wrist", promising: "Promising", testing: "We are testing it" };
const LEVEL_NOTE: Record<Level, string> = {
  proven: "Validated in wrist or ring wearables against a reference measure.",
  promising: "Shown in another kind of device, or as a link in large studies.",
  testing: "Needs our own study before qLoop shows it to you."
};

const CASES: Case[] = [
  { id: "rhr", title: "Your resting heart rate baseline", line: "Your own normal, so a change means something.", area: "Ageing well", signals: ["Resting heart rate"], level: "proven",
    see: "A weekly line of your resting heart rate, with your usual range shaded.", studies: [{ cite: "Quer G, Gouda P, Galarnyk M, Topol EJ et al. 2020, PLoS One", doi: "10.1371/journal.pone.0227709" }],
    limit: "Normal ranges differ widely between people, so qLoop compares you with yourself, never with others." },
  { id: "steps-brain", title: "Daily steps and brain ageing", line: "More steps, in large studies, go with healthier ageing of the brain.", area: "Ageing well", signals: ["Movement"], level: "promising",
    see: "Your steps against a gentle weekly goal that grows with you.", studies: [{ cite: "Del Pozo Cruz B et al. 2022, JAMA Neurology", doi: "10.1001/jamaneurol.2022.2672" }],
    limit: "An association across many people, not proof that steps alone protect the brain." },
  { id: "rhythm", title: "Irregular rhythm notice", line: "A wrist can flag a heartbeat that looks irregular.", area: "Ageing well", signals: ["Pulse rhythm"], level: "testing", regulated: true,
    see: "Nothing yet. This is a medical feature and needs approval in Korea before qLoop could offer it.", studies: [{ cite: "Perez MV et al. 2019, New England Journal of Medicine", doi: "10.1056/NEJMoa1901183" }, { cite: "Lubitz SA et al. 2022, Circulation", doi: "10.1161/CIRCULATIONAHA.122.060291" }],
    limit: "Regulated as a medical device. We will not show it without clearance from the Ministry of Food and Drug Safety." },
  { id: "sleep-stages", title: "How well the band reads sleep", line: "Light, deep and dream sleep from heart rate and movement.", area: "Sleep", signals: ["Heart rate", "Movement"], level: "proven",
    see: "Last night's stages as one calm strip, and how long you slept.", studies: [{ cite: "Chinoy ED et al. 2021, Sleep", doi: "10.1093/sleep/zsaa291" }, { cite: "Miller DJ, Sargent C, Roach GD 2022, Sensors", doi: "10.3390/s22166317" }],
    limit: "Wearables agree well with sleep labs on total sleep, less well on exact stages." },
  { id: "regularity", title: "Sleep regularity", line: "Going to bed and waking at steady times matters as much as how long.", area: "Sleep", signals: ["Movement"], level: "promising",
    see: "A regularity score for the week, with your bedtimes as dots.", studies: [{ cite: "Windred DP et al. 2024, Sleep", doi: "10.1093/sleep/zsad253" }],
    limit: "Linked to health outcomes in large studies; the link is not proof of cause." },
  { id: "hrv", title: "Overnight HRV as recovery", line: "The small variations between heartbeats, read while you sleep.", area: "Recovery", signals: ["HRV"], level: "proven",
    see: "Your morning readiness number, and the part HRV played in it.", studies: [{ cite: "Bellenger CR et al. 2021, Sensors (funded by a wearable maker)", doi: "10.3390/s21103571" }],
    limit: "Readings at night are reliable; readings while moving are not, so qLoop only uses sleep." },
  { id: "off", title: "An early something is off signal", line: "Heart rate, HRV and temperature can shift before you feel unwell.", area: "Recovery", signals: ["Resting heart rate", "HRV", "Skin temperature", "Sleep"], level: "proven",
    see: "A quiet note when several of your signals move away from your usual at once.", studies: [{ cite: "Mishra T et al. 2020, Nature Biomedical Engineering", doi: "10.1038/s41551-020-00640-6" }, { cite: "Quer G et al. 2021, Nature Medicine", doi: "10.1038/s41591-020-1123-x" }],
    limit: "A nudge to rest and check in, never a diagnosis." },
  { id: "stress", title: "Stress load on exam and work weeks", line: "How hard your body is working when you are not exercising.", area: "Stress", signals: ["HRV", "Heart rate"], level: "testing",
    see: "A day strip of calm and load, with the moments you took a breath.", studies: [{ cite: "Hickey BA et al. 2021, Sensors (systematic review)", doi: "10.3390/s21103461" }],
    limit: "Research is mixed in daily life. We are studying it with Korean students and workers first." },
  { id: "cycle", title: "Cycle phase from wrist temperature", line: "Night temperature rises and falls across the menstrual cycle.", area: "Women's health", signals: ["Skin temperature", "Resting heart rate"], level: "proven",
    see: "Your cycle phase in the app only. Never shared with a coach or anyone else unless you choose.", studies: [{ cite: "Goodale BM et al. 2019, Journal of Medical Internet Research", doi: "10.2196/13404" }, { cite: "Zhu TY et al. 2021, Journal of Medical Internet Research", doi: "10.2196/20710" }],
    limit: "Not for contraception." },
  { id: "night-heat", title: "Night heat in perimenopause", line: "Hot nights that break sleep, seen as they happen.", area: "Women's health", signals: ["Skin temperature", "Heart rate", "Sleep"], level: "testing",
    see: "Nights with heat episodes marked on your sleep strip.", studies: [],
    limit: "We found no wrist study yet. We are planning one with women in Korea." },
  { id: "oxygen", title: "Overnight oxygen dips", line: "Oxygen in the blood, read by light through the skin while you sleep.", area: "Sleep", signals: ["SpO2"], level: "promising", regulated: true,
    see: "A simple night range. qLoop will not screen for sleep apnoea.", studies: [{ cite: "Walzel S et al. 2023, Sensors", doi: "10.3390/s23229164" }],
    limit: "Shown in the lab; screening for sleep apnoea is a medical claim we do not make." },
  { id: "heat-strain", title: "Heat strain on hot Korean days", line: "How hard your body works to stay cool in summer.", area: "Heat", signals: ["Heart rate", "Skin temperature", "Movement"], level: "testing",
    see: "A beta heat note on hot days: slow down, drink, find shade.", studies: [{ cite: "Method basis: Buller MJ et al. 2013, Physiological Measurement", doi: "10.1088/0967-3334/34/7/781" }],
    limit: "The method comes from chest sensors and soldiers. We are testing it on wrists, in Korean summers." },
  { id: "acclimate", title: "Heat acclimatisation in two weeks", line: "The body gets better at heat over about two weeks of exposure.", area: "Heat", signals: ["Heart rate", "Resting heart rate"], level: "testing",
    see: "A count of heat days as your body adapts.", studies: [],
    limit: "Needs our own study." },
  { id: "teen-sleep", title: "Teen sleep and training load", line: "Young athletes sleep less in heavy weeks. A wrist can see it.", area: "Young athletes", signals: ["Sleep", "Movement"], level: "proven",
    see: "For players, their own sleep. For coaches, a colour per player, never the raw numbers.", studies: [{ cite: "de Zambotti M et al. 2016, Physiology and Behavior", doi: "10.1016/j.physbeh.2016.03.006" }, { cite: "Figueiredo P et al. 2021, IJERPH (under 15 footballers)", doi: "10.3390/ijerph18042076" }],
    limit: "Shown in research groups, not yet in Korean school teams." },
  { id: "growth", title: "Growth spurt watch", line: "Fast growth is when young players get hurt most often.", area: "Young athletes", signals: ["Training load", "Height you enter"], level: "testing",
    see: "A gentle flag to ease load when height jumps quickly.", studies: [{ cite: "Method basis: Johnson D et al. 2023, Annals of Human Biology", doi: "10.1080/03014460.2023.2261854" }],
    limit: "Height is entered by a coach or parent; the band does not measure it." },
  { id: "balance", title: "Training load balance", line: "Hard weeks and easy weeks, kept in a healthy rhythm.", area: "Young athletes", signals: ["Movement", "Heart rate"], level: "testing",
    see: "This week against the last four, as one band of colour.", studies: [{ cite: "Caution: Impellizzeri FM et al. 2020, IJSPP", doi: "10.1123/ijspp.2019-0864" }],
    limit: "Load ratios do not predict injury on their own. We show balance, never a risk score." }
];

const AREAS: ("All" | Area)[] = ["All", "Ageing well", "Sleep", "Recovery", "Stress", "Women's health", "Heat", "Young athletes"];

export default function LoopLabs() {
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [level, setLevel] = useState<"all" | Level>("all");
  const list = CASES.filter((c) => (area === "All" || c.area === area) && (level === "all" || c.level === level));
  return (
    <section id="qloop-labs" className="q-labs" aria-labelledby="labs-title">
      <div className="q-shell">
        <div className="q-labs__head">
          <h2 id="labs-title" className="q-display">qLoop Labs<br /><em>what your wrist can tell you</em></h2>
          <p className="q-lead">Sixteen things a wristband can read, each with the published study behind it and an honest note on its limits. Where the research is not there yet, we say so, and we are running the study.</p>
        </div>
        <p className="q-labs__ticker" aria-hidden="true">
          <span>Heart rate</span><span>HRV</span><span>Skin temperature</span><span>SpO2</span><span>Sleep stages</span><span>Movement</span><span>Training load</span>
        </p>

        <div className="q-labs__filters">
          <div role="group" aria-label="Life area" className="q-labs__chips">
            {AREAS.map((a) => <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}>{a}</button>)}
          </div>
          <div role="group" aria-label="Evidence" className="q-labs__chips q-labs__chips--level">
            <button type="button" aria-pressed={level === "all"} onClick={() => setLevel("all")}>Any evidence</button>
            {(Object.keys(LEVELS) as Level[]).map((l) => (
              <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}><i className={`q-labs__dot q-labs__dot--${l}`} aria-hidden="true" />{LEVELS[l]}</button>
            ))}
          </div>
        </div>
        <p className="q-labs__count" aria-live="polite">{list.length} {list.length === 1 ? "use case" : "use cases"}</p>

        <ul className="q-labs__grid">
          {list.map((c) => (
            <li key={c.id} className="q-lab">
              <p className="q-lab__meta"><span className={`q-lab__level q-lab__level--${c.level}`}><i className={`q-labs__dot q-labs__dot--${c.level}`} aria-hidden="true" />{LEVELS[c.level]}</span><span className="q-lab__area">{c.area}</span></p>
              <h3>{c.title}</h3>
              <p className="q-lab__line">{c.line}</p>
              <p className="q-lab__signals">{c.signals.map((s) => <span key={s}>{s}</span>)}</p>
              <details>
                <summary>How we know <Plus size={18} aria-hidden="true" /></summary>
                <div className="q-lab__more">
                  <p><b>What you will see.</b> {c.see}</p>
                  <p className="q-lab__note">{LEVEL_NOTE[c.level]}</p>
                  {c.studies.length > 0 ? (
                    <ul className="q-lab__studies">
                      {c.studies.map((s) => (
                        <li key={s.cite}>{s.doi ? <a href={`https://doi.org/${s.doi}`} target="_blank" rel="noopener noreferrer">{s.cite} <ArrowUpRight size={14} aria-hidden="true" /><span className="q-sr"> (opens in a new tab)</span></a> : s.cite}</li>
                      ))}
                    </ul>
                  ) : <p className="q-lab__note">No published wrist study yet.</p>}
                  <p><b>Limits.</b> {c.limit}</p>
                  {c.regulated && <p className="q-lab__reg">Medical feature. Not offered until it is cleared in Korea.</p>}
                </div>
              </details>
            </li>
          ))}
        </ul>
        <p className="q-labs__foot">The studies above used other teams&rsquo; wearables and show what each signal can do. qLoop&rsquo;s own results will be published here as our studies finish. General wellness insight, not medical advice.</p>
      </div>
    </section>
  );
}
