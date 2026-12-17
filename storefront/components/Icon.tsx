const PATHS = {
  search: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M20 20l-3.5-3.5",
  parcel: "M4 7.5l8-4 8 4v9l-8 4-8-4z M4 7.5l8 4 8-4 M12 11.5v9 M8 5.5l8 4",
  box: "M4 10h16v10H4z M3 6h18v4H3z M12 6v14 M12 6c-1.5-3-5-3-5-1s3.5 1 5 1c1.5 0 5 1 5-1s-3.5-2-5 1",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12 M18 6L6 18",
  shop: "M4 9.5l1.5-5h13L20 9.5 M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5 M5.5 12v8h13v-8 M10 20v-5h4v5",
  chevron: "M9.5 5.5l6.5 6.5-6.5 6.5",
  pause: "M9 6v12 M15 6v12",
  play: "M8.5 5.8v12.4l9.5-6.2z",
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
