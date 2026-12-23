// Facts about the exam. Every number comes from ielts.org, read on 2026-12-23 (docs/sites/ielts/content.md §5.2).

export const ACCESSED = "23/12/2026";

export const EXAM_SOURCES = {
  scoring: { title: "IELTS scoring in detail", url: "https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" },
  academic: { title: "IELTS Academic test format and sections", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test" },
  listening: { title: "IELTS Academic: Listening test format", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening" },
  reading: { title: "IELTS Academic: Reading test format", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading" },
  writing: { title: "IELTS Academic: Writing test format", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing" },
  speaking: { title: "IELTS Academic: Speaking test format", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking" },
  results: { title: "Getting and sharing your results", url: "https://ielts.org/take-a-test/your-results/getting-and-sharing-your-results" },
  retake: { title: "IELTS One Skill Retake", url: "https://ielts.org/take-a-test/booking-your-test/one-skill-retake" },
} as const;
export type SourceKey = keyof typeof EXAM_SOURCES;

export const SKILLS = ["Listening", "Reading", "Writing", "Speaking"] as const;
export type Skill = (typeof SKILLS)[number];

/** Average marks out of 40 at whole bands. Actual marks vary slightly between test versions. */
export const RAW_MARKS: { band: number; listening: number; reading: number }[] = [
  { band: 5, listening: 16, reading: 15 },
  { band: 6, listening: 23, reading: 23 },
  { band: 7, listening: 30, reading: 30 },
  { band: 8, listening: 35, reading: 35 },
];

/** Overall = average of four skills, to the nearest half band; .25 and .75 round up. */
export const overallOf = (scores: number[]) => Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 2) / 2;

/** Bands still missing, summed over the four skills, before the average rounds to `target`. */
export const bandsShort = (scores: number[], target: number) =>
  Math.max(0, (target - 0.25) * scores.length - scores.reduce((a, b) => a + b, 0));

/** Computer-delivered results arrive in 1 to 5 days; plan with the slowest. */
export const RESULT_DAYS = 5;
export const RETAKE_WINDOW_DAYS = 60;
