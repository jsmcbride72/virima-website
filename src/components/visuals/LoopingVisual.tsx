import { useEffect, useRef } from "react";
import { useMedia } from "../../lib/useMedia";
import { cx } from "../../lib/cx";

export function LoopingVisual({
  src,
  video,
  alt,
  width,
  height,
  priority = false,
  decorative = false,
  className,
}: {
  src: string;
  video?: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaClass = cx("absolute inset-0 h-full w-full object-cover object-center", className);

  useEffect(() => {
    const node = videoRef.current;
    if (!node || reduceMotion || !video) return;
    node.muted = true;
    const tryPlay = () => {
      const play = node.play();
      if (play) play.catch(() => undefined);
    };
    tryPlay();
    node.addEventListener("loadeddata", tryPlay);
    node.addEventListener("canplay", tryPlay);
    return () => {
      node.removeEventListener("loadeddata", tryPlay);
      node.removeEventListener("canplay", tryPlay);
    };
  }, [reduceMotion, video]);

  if (reduceMotion || !video) {
    return (
      <img
        src={src}
        alt={decorative ? "" : alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={mediaClass}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload={priority ? "auto" : "metadata"}
      poster={src}
      width={width}
      height={height}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : alt}
      className={mediaClass}
    >
      <source src={video} type="video/mp4" />
    </video>
  );
}
