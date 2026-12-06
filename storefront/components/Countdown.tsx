"use client";

import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 1000);
  return () => clearInterval(timer);
};
const two = (n: number) => String(n).padStart(2, "0");

export function Countdown({ until, day }: { until: number; day: string }) {
  // The server can't know the visitor's second, so the first paint shows zeros, then the clock starts.
  const left = useSyncExternalStore(subscribe, () => Math.max(0, Math.floor((until - Date.now()) / 1000)), () => 0);
  const days = Math.floor(left / 86400);
  return (
    <b className="clock">
      {days > 0 && <>{days}&nbsp;{day}&ensp;</>}
      <bdi dir="ltr">{two(Math.floor((left % 86400) / 3600))} : {two(Math.floor((left % 3600) / 60))} : {two(left % 60)}</bdi>
    </b>
  );
}
