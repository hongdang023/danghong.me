// Calendar-day arithmetic on "YYYY-MM-DD" strings. UTC keeps it free of time zone and DST shifts.

const DAY = 86_400_000;

export const toMs = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
export const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => toIso(toMs(iso) + n * DAY);
export const daysBetween = (from: string, to: string) => Math.round((toMs(to) - toMs(from)) / DAY);

/** Same calendar day `n` years later; 29 Feb becomes 1 Mar when the target year has no 29 Feb. */
export const addYears = (iso: string, n: number) => {
  const d = new Date(toMs(iso));
  d.setUTCFullYear(d.getUTCFullYear() + n);
  return toIso(d.getTime());
};

export const todayIso = () => {
  const d = new Date();
  return toIso(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
};

export const viDate = (iso: string) => iso.split("-").reverse().join("/");
