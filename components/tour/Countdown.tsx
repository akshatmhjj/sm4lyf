"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** "IN 4 DAYS", "TONIGHT" or "PLAYED", worked out in the visitor's browser. */
export function Countdown({ date }: { date: string }) {
  const today = useSyncExternalStore(
    noop,
    () => new Date().toISOString().slice(0, 10),
    () => null,
  );
  if (!today) return <span>{date}</span>;
  const days = Math.round((Date.parse(date) - Date.parse(today)) / 86_400_000);
  if (days < 0) return <span>PLAYED</span>;
  if (days === 0) return <span>TODAY</span>;
  if (days === 1) return <span>TOMORROW</span>;
  return <span>IN {days} DAYS</span>;
}
