const PATHS = {
  search: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M20 20l-3.5-3.5",
  account: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6",
  heart: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
  bag: "M5 8h14l-1 12H6L5 8z M9 8V6a3 3 0 016 0v2",
  truck: "M3 7h11v9H3z M14 10h4l3 3v3h-7 M5.4 17.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0 M15.4 17.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0",
  cash: "M3 7h18v10H3z M3 11h18 M7 15h3",
  chat: "M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4.1-1.1L4 20z",
  shield: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z",
  star: "M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5L12 3z",
  instagram: "M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4v-8a4 4 0 0 1 4 -4z M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
  tiktok: "M14 4v10.5a3.5 3.5 0 11-3.5-3.5 M14 4c.5 2.5 2.2 4 5 4",
  facebook: "M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
};
export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 22, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
