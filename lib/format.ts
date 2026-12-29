export const clock = (s?: number) =>
  s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : undefined;

/** schema.org wants ISO 8601, e.g. PT1M5S */
export const isoDuration = (s?: number) =>
  s ? `PT${s >= 60 ? `${Math.floor(s / 60)}M` : ""}${Math.round(s % 60)}S` : undefined;

export const two = (n: number) => String(n).padStart(2, "0");
