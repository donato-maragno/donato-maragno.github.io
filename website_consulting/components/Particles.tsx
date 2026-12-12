import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let frame = 0;
    let previous = 0;
    let visible = false;

    function draw() {
      if (!canvas || !context) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      if (
        canvas.width !== Math.round(width * ratio) ||
        canvas.height !== Math.round(height * ratio)
      ) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const time = elapsed.current / 1000;
      const compact = width < 720;
      const centerX = width * (compact ? 0.75 : 0.8);
      const centerY = height * (compact ? 0.62 : 0.52);
      const scale = Math.min(width * (compact ? 0.72 : 0.34), height * 0.64);
      const spin = time * 0.12;
      const cos = Math.cos(spin);
      const sin = Math.sin(spin);
      const bands = compact ? 26 : 40;
      const points = compact ? 68 : 100;

      // Sample a twisted torus. Its rotation and travelling waves move every dot.
      for (let band = 0; band < bands; band++) {
        const v = (band / bands) * Math.PI * 2;
        for (let point = 0; point < points; point++) {
          const u = (point / points) * Math.PI * 2;
          const ripple = 0.045 * Math.sin(u * 5 + v * 3 - time * 0.9);
          const radius = 0.72 + (0.25 + ripple) * Math.cos(v);
          const x = radius * Math.cos(u);
          const y = radius * Math.sin(u);
          const z = 0.31 * Math.sin(v) + 0.13 * Math.sin(u * 3 + time * 0.35);
          const rotatedX = x * cos - z * sin;
          const rotatedZ = x * sin + z * cos;
          const projectedY = y * 0.72 - rotatedZ * 0.52;
          const perspective = 1 + rotatedZ * 0.16;
          const screenX = centerX + rotatedX * scale * perspective;
          const screenY = centerY + projectedY * scale * perspective;
          const depth = (rotatedZ + 1.1) / 2.2;
          const fade = compact
            ? 0.65
            : Math.min(1, Math.max(0.12, (screenX / width) * 1.6 - 0.3));
          const alpha = (0.18 + depth * 0.62) * fade;
          context.fillStyle =
            band % 7 === 0
              ? "rgba(177,208,238," + alpha + ")"
              : "rgba(148,145,233," + alpha + ")";
          context.beginPath();
          context.arc(
            screenX,
            screenY,
            (0.55 + depth * 0.95) * (compact ? 0.85 : 1),
            0,
            Math.PI * 2,
          );
          context.fill();
        }
      }
    }

    function tick(now: number) {
      if (now - previous >= 32) {
        elapsed.current += Math.min(now - previous, 64);
        previous = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !document.hidden && !paused && !reduced) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, reduced]);

  return (
    <>
      <canvas ref={ref} className="particle-field" aria-hidden="true" />
      {!reduced && (
        <button
          className="particle-control"
          type="button"
          aria-label={
            paused ? "Play background animation" : "Pause background animation"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </>
  );
}
