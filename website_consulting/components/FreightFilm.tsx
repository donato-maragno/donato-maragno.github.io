import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function FreightFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const manual = useRef<boolean | null>(null);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function update() {
      if (!video) return;
      if (visible && !document.hidden && (manual.current ?? !reduced.matches)) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    function preferenceChanged() {
      manual.current = null;
      update();
    }
    reduced.addEventListener("change", preferenceChanged);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", preferenceChanged);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function toggle() {
    const video = film.current;
    if (!video) return;
    manual.current = video.paused;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <figure className="freight-film">
      <video ref={film} src="/videos/freight-route.mp4" poster="/images/freight-route.webp"
        aria-label="A freight truck crossing a road bridge" muted loop playsInline preload="metadata"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <figcaption>
        <span>Freight in transit</span>
        {!failed && <button type="button" onClick={toggle} aria-label={playing ? "Pause freight video" : "Play freight video"}>
          {playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? "Pause" : "Play"}
        </button>}
      </figcaption>
    </figure>
  );
}
