"use client";

import { useState } from "react";
import Fold from "@/components/Fold";
import Icon from "@/components/Icon";
import { usePersona } from "@/components/PersonaProvider";
import { CONTACT_URL, MEDIA } from "@/lib/site";
import { GOALS, PERSONAS, ROLES, goalLabel, personaKey, roleLabel, type Choice } from "@/lib/persona";
import Link from "next/link";

function Pick({ items, onPick }: { items: Choice[]; onPick: (id: string) => void }) {
  return (
    <div className={`mt-10 grid w-full gap-5 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 md:px-[12%]"}`}>
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          onClick={() => onPick(it.id)}
          className="group rounded-xl border-2 border-line bg-card px-6 py-9 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-accent-bright hover:shadow-lg"
        >
          <span className="block font-head text-[26px] font-bold leading-snug text-band-deep transition group-hover:text-accent">{it.title}</span>
          <span className="mt-2 block text-[17px] text-muted">{it.sub}</span>
        </button>
      ))}
    </div>
  );
}

function Gate() {
  const p = usePersona();
  const role = p.role;
  const showGoals = !!role;
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-16 pt-16 text-center sm:px-6">
      <h1 className="text-lg font-semibold text-muted">Cô Hồng dạy IELTS tại <a href="https://nemo12.com" rel="noopener" className="underline">Nemo12</a></h1>
      <div className="mt-6 flex items-center" role="img" aria-label={`Bước ${showGoals ? 2 : 1} trên 2`}>
        <span className={`dot ${showGoals ? "done" : "on"}`} /><span className="h-0.5 w-20 bg-line" /><span className={`dot ${showGoals ? "on" : ""}`} />
      </div>
      <h2 className="mt-3 text-4xl sm:text-5xl">{showGoals ? <>Mục tiêu <span className="said">của bạn?</span></> : <>Bạn là <span className="said">ai?</span></>}</h2>
      {!showGoals && (
        <Pick
          items={ROLES}
          onPick={(id) => p.setRole(id as typeof ROLES[number]["id"])}
        />
      )}
      {showGoals && (
        <>
          <Pick items={GOALS[role!]} onPick={(id) => p.setGoal(id as "admission")} />
          <button type="button" onClick={p.reset} className="mt-7 text-[15px] font-semibold text-muted underline">← Chọn lại vai trò</button>
        </>
      )}
    </section>
  );
}

function PersonaHero() {
  const p = usePersona();
  const [copied, setCopied] = useState(false);
  if (!p.role || !p.goal) return null;
  const d = PERSONAS[personaKey(p.role, p.goal)];
  const copy = async () => {
    try { await navigator.clipboard.writeText(d.template); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[7fr_5fr] lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex min-h-8 items-center rounded-xl border border-line bg-card px-3.5 text-sm font-semibold">{roleLabel(p.role)} · {goalLabel(p.role, p.goal)}</span>
            <button type="button" onClick={p.reset} className="text-sm font-semibold text-accent underline">Đổi lựa chọn</button>
          </div>
          <h1 className="mt-5 text-4xl sm:text-5xl">{d.promise}</h1>
          <p className="mt-4 max-w-xl text-[19px] text-muted">{d.empathy}</p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a href={CONTACT_URL} className="btn btn-accent">Hỏi cô Hồng</a>
            <Link href={d.proof.href} className="text-[15px] font-bold text-accent">{d.proof.label} →</Link>
          </div>
        </div>
        <div className="frame overflow-hidden bg-secondary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${MEDIA}/photos/avatar.png`} alt="Cô Hồng Đặng" className="h-[420px] w-full object-cover object-[50%_18%] lg:h-[440px]" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
        <h2 className="text-[28px]">Cô Hồng làm gì cho {p.role === "parent" ? "bố mẹ" : p.role === "student" ? "em" : "bạn"}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {d.does.map((x) => (
            <div key={x.title} className="card-box flex flex-col gap-3 p-6">
              <Icon name={x.icon} size={28} />
              <h3 className="text-xl">{x.title}</h3>
              <span className="text-[15px] text-muted">{x.text}</span>
              {x.href && <Link href={x.href} className="mt-auto text-[15px] font-bold text-accent">Mở công cụ →</Link>}
            </div>
          ))}
        </div>
        {d.note && <p className="mt-4 max-w-3xl text-sm text-muted">{d.note}</p>}
        <Fold summary="Mẫu tin nhắn gửi cô" className="card-box mt-4">
          <p>{d.template}</p>
          <button type="button" onClick={copy} className="btn btn-outline mt-3 text-sm">{copied ? "Đã chép" : "Chép mẫu"}</button>
        </Fold>
      </section>
    </>
  );
}

export default function Landing() {
  const p = usePersona();
  return p.role && p.goal ? <PersonaHero /> : <Gate />;
}
