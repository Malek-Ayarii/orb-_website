/** Product photos are served by the API, already sized for the web, so they skip the Next.js optimizer. */
export function Picture({ src, alt, eager = false }: { src: string | null | undefined; alt: string; eager?: boolean }) {
  if (!src) return <span className="picture-missing" role="img" aria-label={alt} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={1024} height={1280} loading={eager ? "eager" : "lazy"} />;
}
