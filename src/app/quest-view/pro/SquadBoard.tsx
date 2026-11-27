"use client";

import { useState } from "react";

// A sample squad on the Quest View Pro board. Players appear by shirt number and position only, and coaches see a
// colour and a reason in plain words, never raw heart or sleep numbers. Nothing here ranks a player.

type Status = "ready" | "check" | "rest";
type Player = { no: number; pos: string; status: Status; why: string; ko: string };

const SQUAD: Player[] = [
  { no: 1, pos: "GK", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" },
  { no: 2, pos: "DF", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" },
  { no: 3, pos: "DF", status: "check", why: "Short sleep last night, 5 h 40 m", ko: "어젯밤 수면이 짧았어요 (5시간 40분)" },
  { no: 4, pos: "DF", status: "ready", why: "Recovered after Saturday's match", ko: "토요일 경기 후 회복됐어요" },
  { no: 5, pos: "DF", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" },
  { no: 6, pos: "MF", status: "check", why: "Heavy week, load well above their usual", ko: "이번 주 훈련량이 평소보다 많이 높아요" },
  { no: 7, pos: "MF", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" },
  { no: 8, pos: "MF", status: "rest", why: "Signals off their usual for two days, worth a chat", ko: "이틀째 평소와 달라요. 대화를 나눠 보세요" },
  { no: 9, pos: "FW", status: "ready", why: "Recovered after Saturday's match", ko: "토요일 경기 후 회복됐어요" },
  { no: 10, pos: "MF", status: "check", why: "Hot day yesterday, drink well today", ko: "어제 더위에 많이 노출됐어요. 오늘 수분을 챙겨 주세요" },
  { no: 11, pos: "FW", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" },
  { no: 14, pos: "MF", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" },
  { no: 17, pos: "FW", status: "check", why: "Exam week, sleep shorter for three nights", ko: "시험 기간이라 사흘째 수면이 짧아요" },
  { no: 19, pos: "DF", status: "ready", why: "Growth check due this month", ko: "이번 달 성장기 체크가 예정되어 있어요" },
  { no: 22, pos: "MF", status: "ready", why: "Slept well, steady week", ko: "잘 잤고 이번 주 훈련량도 안정적이에요" }
];

const STATUS: Record<Status, { en: string; ko: string }> = {
  ready: { en: "Ready", ko: "준비됨" },
  check: { en: "Worth checking", ko: "확인 필요" },
  rest: { en: "Talk first", ko: "먼저 대화" }
};

export default function SquadBoard() {
  const [pick, setPick] = useState(7);
  const p = SQUAD[pick];
  const count = (s: Status) => SQUAD.filter((x) => x.status === s).length;
  return (
    <div className="qp-board">
      <div className="qp-board__top">
        <p className="qp-board__date">Tuesday training, 6:30 pm <span lang="ko">화요일 훈련</span></p>
        <ul className="qp-board__sum" aria-label="Squad summary">
          {(Object.keys(STATUS) as Status[]).map((s) => (
            <li key={s}><i className={`qp-dot qp-dot--${s}`} aria-hidden="true" />{count(s)} {STATUS[s].en}</li>
          ))}
        </ul>
      </div>
      <div className="qp-board__grid" role="group" aria-label="Squad, by shirt number. Choose a player to see why.">
        {SQUAD.map((x, i) => (
          <button key={x.no} type="button" className={`qp-tile qp-tile--${x.status}`} aria-pressed={pick === i} onClick={() => setPick(i)}
            aria-label={`Number ${x.no}, ${x.pos}, ${STATUS[x.status].en}`}>
            <b>{x.no}</b><span>{x.pos}</span><i className={`qp-dot qp-dot--${x.status}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="qp-board__why" aria-live="polite">
        <p className="qp-board__who"><i className={`qp-dot qp-dot--${p.status}`} aria-hidden="true" />Number {p.no}, {STATUS[p.status].en} <span lang="ko">{STATUS[p.status].ko}</span></p>
        <p className="qp-board__reason">{p.why}</p>
        <p className="qp-board__ko" lang="ko">{p.ko}</p>
      </div>
      <p className="qp-board__fine">Sample squad. Coaches see colours and reasons, never raw sleep or heart data.</p>
    </div>
  );
}
