"use client";

import { useState } from "react";
import { useLang } from "./Language";
import { Picture } from "./Picture";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  return (
    <div className="gallery">
      <Picture src={images[current]} alt={images.length > 1 ? `${name}, ${t.image} ${current + 1}` : name} eager />
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((image, i) => (
            <button key={image} type="button" aria-label={`${t.image} ${i + 1}`} aria-pressed={i === current} onClick={() => setCurrent(i)}><Picture src={image} alt="" /></button>
          ))}
        </div>
      )}
    </div>
  );
}
