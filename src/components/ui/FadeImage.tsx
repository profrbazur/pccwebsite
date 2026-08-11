import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/**
 * A plain <img> that fades in once loaded instead of popping in abruptly.
 * Width/height (or an aspect-ratio class) should still be passed so the
 * layout doesn't shift — this only smooths the pixels appearing, it
 * doesn't reserve space on its own.
 */
export function FadeImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Image may already be cached/complete before this effect runs.
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  const { className = "", ...rest } = props;

  return (
    <img
      ref={imgRef}
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-500 ease-standard ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
      {...rest}
    />
  );
}
