"use client";
import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";

/** Hover zoom shared by project cards: spread evenly over 3s, settles gently. Tailwind v4 zooms with `scale`, so that is what transitions. */
export const ZOOM_CLASSES =
  "[will-change:opacity,scale] [transition:opacity_1100ms_cubic-bezier(0.4,0,0.2,1),scale_3000ms_cubic-bezier(0.25,0.46,0.45,0.94)] motion-safe:group-hover:scale-[1.045]";

/**
 * State for a card that cycles its photos while hovered. The first change comes
 * soon after the pointer arrives, then a calm rhythm; picking a dot stops the
 * cycling until the pointer leaves; leaving returns to the first photo.
 */
export function useHoverCarousel(count: number) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [picked, setPicked] = useState(false);
  const many = count > 1;

  useEffect(() => {
    if (!many || !hovered || picked) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval>;
    const first = setTimeout(() => {
      setIndex((i) => (i + 1) % count);
      t = setInterval(() => setIndex((i) => (i + 1) % count), 2800);
    }, 700);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [many, hovered, picked, count]);

  return {
    index,
    many,
    pick: (i: number) => {
      setPicked(true);
      setIndex(i);
    },
    hoverProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => {
        setHovered(false);
        setPicked(false);
        setIndex(0);
      },
    },
  };
}

/** The stacked photos; only the current one is visible, the others fade out. */
export function CarouselImages({
  images,
  index,
  alt,
  sizes,
  className = "",
  placeholder,
}: {
  images: StaticImageData[];
  index: number;
  alt: string;
  sizes: string;
  className?: string;
  placeholder?: "blur";
}) {
  return (
    <>
      {images.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt={images.length > 1 ? `${alt} (view ${i + 1} of ${images.length})` : alt}
          fill
          sizes={sizes}
          placeholder={placeholder}
          aria-hidden={i !== index}
          className={`object-cover ${ZOOM_CLASSES} ${className} ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </>
  );
}

/** Dots to jump between photos; the current one stretches into a pill. */
export function CarouselDots({
  count,
  index,
  onPick,
  label,
  className = "",
}: {
  count: number;
  index: number;
  onPick: (i: number) => void;
  label: string;
  className?: string;
}) {
  if (count < 2) return null;
  return (
    <div className={`flex justify-center gap-1.5 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Show view ${i + 1} of ${label}`}
          aria-current={i === index}
          onClick={(e) => {
            e.stopPropagation();
            onPick(i);
          }}
          className="p-1.5 -m-0.5"
        >
          <span
            className={`block h-2 rounded-full bg-white shadow transition-all duration-300 ${
              i === index ? "w-6 opacity-100" : "w-2 opacity-60"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
