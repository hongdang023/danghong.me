"use client";

import { useState } from "react";
import { RAW_MARKS, SKILLS, bandsShort, overallOf, type Skill } from "@/lib/exam";

const BANDS = Array.from({ length: 19 }, (_, i) => i / 2);
const TARGETS = BANDS.filter((b) => b >= 4);
const fmt = (n: number) => n.toFixed(1);
const field = "min-h-11 w-full rounded-xl border border-line bg-card px-3 font-bold";

export function BandCalculator() {
  const [scores, setScores] = useState<Record<Skill, number>>({ Listening: 7.5, Reading: 8.5, Writing: 7, Speaking: 6 });
  const [target, setTarget] = useState(7.5);
  const [floor, setFloor] = useState(6.5);
  const list = SKILLS.map((s) => scores[s]);
  const overall = overallOf(list);
  const short = bandsShort(list, target);
  const low = SKILLS.filter((s) => scores[s] < floor);
  const pass = short === 0 && low.length === 0;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="card-box p-6">
        <h2 className="text-xl">Điểm của bạn</h2>
        <p className="mt-1 text-sm text-muted">Đang điền sẵn điểm thật của cô Hồng. Hãy đổi thành điểm của bạn.</p>
        <div className="mt-5 grid grid-cols-2 gap-4">
          {SKILLS.map((s) => (
            <label key={s} className="text-sm font-semibold">
              {s}
              <select value={scores[s]} onChange={(e) => setScores({ ...scores, [s]: Number(e.target.value) })} className={`${field} mt-1.5 text-lg`}>
                {BANDS.map((b) => <option key={b} value={b}>{fmt(b)}</option>)}
              </select>
            </label>
          ))}
        </div>
        <h2 className="mt-7 text-xl">Nơi bạn nộp yêu cầu</h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <label className="text-sm font-semibold">
            Overall
            <select value={target} onChange={(e) => setTarget(Number(e.target.value))} className={`${field} mt-1.5 text-lg`}>
              {TARGETS.map((b) => <option key={b} value={b}>{fmt(b)}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Mỗi kỹ năng từ
            <select value={floor} onChange={(e) => setFloor(Number(e.target.value))} className={`${field} mt-1.5 text-lg`}>
              <option value={0}>Không yêu cầu</option>
              {TARGETS.map((b) => <option key={b} value={b}>{fmt(b)}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-col rounded-xl bg-band-deep p-6 text-white" aria-live="polite">
        <span className="text-sm font-bold text-[#A8CFE0]">Overall của bạn</span>
        <div className="mt-1 flex flex-wrap items-baseline gap-3">
          <span className="font-head text-7xl font-extrabold leading-tight">{fmt(overall)}</span>
          <span className="text-[#A8CFE0]">trung bình {(list.reduce((a, b) => a + b, 0) / 4).toLocaleString("vi-VN")}</span>
        </div>
        <div className="mt-5 flex flex-col gap-3">
          {SKILLS.map((s) => {
            const under = scores[s] < floor;
            return (
              <div key={s} className="grid grid-cols-[84px_1fr_36px] items-center gap-3 text-sm">
                <span>{s}</span>
                <div className="relative h-3.5 rounded-lg bg-white/15">
                  <div className={`h-3.5 rounded-lg ${under ? "bg-highlight" : "bg-[#A8CFE0]"}`} style={{ width: `${(scores[s] / 9) * 100}%` }} />
                  {floor > 0 && <div aria-hidden="true" className="absolute -bottom-1 -top-1 w-0.5 bg-white" style={{ left: `${(floor / 9) * 100}%` }} />}
                </div>
                <strong className="text-right">{fmt(scores[s])}</strong>
              </div>
            );
          })}
        </div>
        <div className="mt-6 rounded-xl bg-white/10 p-4 text-[17px]">
          {pass ? <strong>Đủ yêu cầu bạn đã nhập.</strong> : (
            <ul className="flex flex-col gap-2">
              {short > 0 && <li>Overall còn thiếu: cần thêm tổng cộng <strong>{fmt(short)} band</strong>, dồn vào một hoặc chia cho nhiều kỹ năng.</li>}
              {low.length > 0 && <li>Dưới mức từng kỹ năng: <strong>{low.map((s) => `${s} (thiếu ${fmt(floor - scores[s])})`).join(", ")}</strong>.</li>}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function rangeOf(marks: number, key: "listening" | "reading") {
  const hit = RAW_MARKS.findLast((r) => marks >= r[key]);
  if (!hit) return `dưới band ${RAW_MARKS[0].band}`;
  const next = RAW_MARKS.find((r) => r.band === hit.band + 1);
  if (marks === hit[key]) return `khoảng band ${hit.band}`;
  return next ? `giữa band ${hit.band} và ${next.band}` : `từ band ${hit.band} trở lên`;
}

export function RawMarks() {
  const [marks, setMarks] = useState(27);
  return (
    <div className="card-box p-6">
      <label className="block font-bold">
        Số câu đúng: <span className="text-2xl text-accent">{marks}</span> / 40
        <input type="range" min={0} max={40} value={marks} onChange={(e) => setMarks(Number(e.target.value))} className="mt-3 block h-11 w-full accent-[#F45B32]" />
      </label>
      <div className="mt-3 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-xl bg-secondary p-4"><span className="text-sm text-tag-ink">Listening</span><div className="text-xl font-extrabold">{rangeOf(marks, "listening")}</div></div>
        <div className="rounded-xl bg-secondary p-4"><span className="text-sm text-tag-ink">Academic Reading</span><div className="text-xl font-extrabold">{rangeOf(marks, "reading")}</div></div>
      </div>
    </div>
  );
}
