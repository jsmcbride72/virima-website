import { useEffect, useRef, useState } from "react";
import { useMedia } from "../../lib/useMedia";
import { MTTR_HERO } from "./assets";

export function MttrHeroVideo() {
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const videoRef = useRef<HTMLVideoElement>(null);
  const userStarted = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [allowVideo, setAllowVideo] = useState(!reduceMotion);

  useEffect(() => {
    if (reduceMotion && !userStarted.current) {
      setAllowVideo(false);
      setPlaying(false);
      return;
    }
    if (!reduceMotion) setAllowVideo(true);
  }, [reduceMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !allowVideo) return;
    if (reduceMotion && !userStarted.current) {
      video.pause();
      setPlaying(false);
      return;
    }
    const play = video.play();
    if (play) {
      play.then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [allowVideo, reduceMotion]);

  function togglePlayback() {
    if (!allowVideo) {
      userStarted.current = true;
      setAllowVideo(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      const play = video.play();
      if (play) play.then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <figure className="overflow-hidden rounded-2xl bg-[#07111F] shadow-[0_12px_32px_rgba(7,17,31,0.08)] ring-1 ring-slate-900/10">
      <div className="relative aspect-video w-full">
        {allowVideo ? (
          <video
            ref={videoRef}
            autoPlay={!reduceMotion}
            loop
            muted
            playsInline
            preload="metadata"
            poster={MTTR_HERO.src}
            width={MTTR_HERO.width}
            height={MTTR_HERO.height}
            aria-label={MTTR_HERO.alt}
            className="absolute inset-0 h-full w-full object-cover object-center"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={MTTR_HERO.video} type="video/mp4" />
          </video>
        ) : (
          <img
            src={MTTR_HERO.src}
            alt={MTTR_HERO.alt}
            width={MTTR_HERO.width}
            height={MTTR_HERO.height}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={playing}
          aria-label={playing ? "Pause runtime truth video" : "Play runtime truth video"}
          className="absolute bottom-3 right-3 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/30 bg-ink-950/75 px-3 text-sm font-semibold text-white shadow-sm backdrop-blur-sm hover:bg-ink-950/90"
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <figcaption className="border-t border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink-700 sm:text-base">
        Stale records hide the failing hop. Trusted Runtime Truth shows the blocked checkout, the owner, and the blast
        radius while the incident is still live.
      </figcaption>
    </figure>
  );
}
