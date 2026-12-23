"use client";

import { useState } from "react";
import { RESULT_DAYS } from "@/lib/exam";
import { addDays, addYears, daysBetween, todayIso, viDate } from "@/lib/dates";

const field = "mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-card px-3 text-lg font-bold";

export default function Countdown() {
  // `today` is read when the reader types a date, so the static HTML never carries a build-time date.
  const [deadline, setDeadline] = useState<{ date: string; today: string } | null>(null);
  const [taken, setTaken] = useState("");
  const [paper, setPaper] = useState(14);
  const [spare, setSpare] = useState(30);

  const plan = deadline && (() => {
    const lastTest = addDays(deadline.date, -(paper + RESULT_DAYS));
    const firstTest = addDays(lastTest, -spare);
    return { lastTest, firstTest, left: daysBetween(deadline.today, deadline.date), toFirst: daysBetween(deadline.today, firstTest), toLast: daysBetween(deadline.today, lastTest) };
  })();
  const validTo = taken ? addYears(taken, 2) : "";

  const status = !plan ? "" : plan.left < 0 ? "Hạn này đã qua. Hãy kiểm tra lại ngày."
    : plan.toLast < 0 ? "Không còn kịp thi với các khoảng trừ hao này. Hỏi nơi nhận hồ sơ xem có cho nộp bổ sung phiếu điểm không."
    : plan.toFirst < 0 ? "Bạn vẫn kịp thi, nhưng không còn đủ thời gian cho một lần thi dự phòng."
    : `Bạn có khoảng ${Math.floor(plan.toFirst / 7)} tuần để ôn trước lần thi đầu.`;

  return (
    <div className="grid gap-5 lg:grid-cols-[5fr_7fr]">
      <div className="card-box flex flex-col gap-5 p-6">
        <label className="font-semibold">
          Hạn nộp hồ sơ
          <input type="date" value={deadline?.date ?? ""} onChange={(e) => setDeadline(e.target.value ? { date: e.target.value, today: todayIso() } : null)} className={field} />
        </label>
        <label className="font-semibold">
          Đã có phiếu? Ngày thi trên phiếu <span className="font-normal text-muted">(không bắt buộc)</span>
          <input type="date" value={taken} onChange={(e) => setTaken(e.target.value)} className={field} />
        </label>
        <details>
          <summary className="cursor-pointer font-semibold">Khoảng trừ hao: {paper} ngày giấy tờ, {spare} ngày dự phòng</summary>
          <div className="mt-4 flex flex-col gap-5">
        <label className="font-semibold">
          Số ngày để làm giấy tờ sau khi có điểm
          <input type="number" min={0} max={120} value={paper} onChange={(e) => setPaper(Math.min(120, Math.max(0, Math.trunc(Number(e.target.value)))))} className={field} />
        </label>
        <label className="font-semibold">
          Số ngày dự phòng cho một lần thi lại
          <input type="number" min={0} max={180} value={spare} onChange={(e) => setSpare(Math.min(180, Math.max(0, Math.trunc(Number(e.target.value)))))} className={field} />
        </label>
            <p className="text-sm text-muted">14 và 30 ngày chỉ là số điền sẵn. Hãy đổi theo trường hợp của bạn.</p>
          </div>
        </details>
      </div>

      <div className="rounded-xl bg-band-deep p-6 text-white sm:p-8" aria-live="polite">
        {!plan || !deadline ? (
          <div className="flex h-full min-h-60 flex-col justify-center">
            <h2 className="text-2xl text-white">Nhập hạn nộp để xem các mốc.</h2>
            <p className="mt-2 text-[#A8CFE0]">Công cụ trừ ngược thời gian làm giấy tờ, chờ kết quả, và một lần thi dự phòng.</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl text-white">{status}</h2>
            {plan.left >= 0 && (
              <ol className="mt-6 flex flex-col gap-5 border-l-2 border-[#A8CFE0]/50 pl-6">
                {([
                  ["Nên thi lần đầu trước", plan.firstTest, plan.toFirst],
                  ["Ngày thi muộn nhất", plan.lastTest, plan.toLast],
                  ["Có kết quả chậm nhất", addDays(plan.lastTest, RESULT_DAYS), plan.toLast + RESULT_DAYS],
                  ["Hạn nộp hồ sơ", deadline.date, plan.left],
                ] as [string, string, number][]).map(([t, d, n]) => (
                  <li key={t} className="relative">
                    <span aria-hidden="true" className="absolute -left-[33px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent-bright" />
                    <div className="text-sm text-[#A8CFE0]">{t}</div>
                    <div className="flex flex-wrap items-baseline gap-x-3"><strong className="text-2xl">{viDate(d)}</strong><span className="text-[#A8CFE0]">{n < 0 ? "đã qua" : n === 0 ? "hôm nay" : `còn ${n} ngày`}</span></div>
                  </li>
                ))}
              </ol>
            )}
          </>
        )}
        {validTo && (
          <p className="mt-6 rounded-xl bg-white/10 p-4">
            Phiếu thi ngày {viDate(taken)} tròn 2 năm vào <strong>{viDate(validTo)}</strong>.{" "}
            {deadline && (validTo < deadline.date ? "Mốc này đến trước hạn nộp, nên bạn cần hỏi nơi nhận hồ sơ hoặc thi lại." : "Phiếu còn trong khuyến nghị 2 năm vào ngày hết hạn nộp.")}
          </p>
        )}
      </div>
    </div>
  );
}
