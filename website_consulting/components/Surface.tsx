import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

// Sample a fixed example surface once, then project its sections as the view turns.
const samples = 112;
function elevation(x: number, y: number) {
  const peak = (cx: number, cy: number, wx: number, wy: number) =>
    Math.exp(-(((x - cx) / wx) ** 2 + ((y - cy) / wy) ** 2));
  return (
    206 * peak(0.32, -0.18, 0.38, 0.51) +
    119 * peak(-0.47, -0.24, 0.33, 0.42) +
    51 * peak(-0.05, 0.49, 0.43, 0.29)
  );
}
const rows = Array.from({ length: 77 }, (_, row) => {
  const y = (row / 76 - 0.5) * 2;
  return Array.from({ length: samples + 1 }, (_, col) => {
    const x = (col / samples - 0.5) * 2;
    return { x: x * 194, y: y * 160, z: elevation(x, y) };
  });
});
const summit = rows.flat().reduce((a, b) => (a.z > b.z ? a : b));

export default function Surface() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let frame = 0,
      last = 0,
      visible = false;
    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (
        canvas.width !== Math.round(w * dpr) ||
        canvas.height !== Math.round(h * dpr)
      ) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(canvas.width / 620, 0, 0, canvas.height / 390, 0, 0);
      ctx.clearRect(0, 0, 620, 390);

      const scrollTurn =
        reduce || paused
          ? 0
          : Math.max(0, -canvas.getBoundingClientRect().top / innerHeight) *
            0.28;
      const rotation =
        -0.48 + 0.13 * Math.sin(elapsed.current / 6800) + scrollTurn;
      const cos = Math.cos(rotation),
        sin = Math.sin(rotation);
      const project = (x: number, y: number, z = 0) => [
        310 + x * cos - y * sin,
        281 + (x * sin + y * cos) * 0.44 - z,
      ];
      const line = (x: number, y: number, a: number, b: number) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(a, b);
        ctx.stroke();
      };
      // The reference plane shares the projection of the level curves.
      const floor = project;
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = "rgba(190,195,222,.24)";
      for (let i = -176; i <= 176; i += 22) {
        const a = floor(i, -176),
          b = floor(i, 176),
          c = floor(-176, i),
          d = floor(176, i);
        line(a[0], a[1], b[0], b[1]);
        line(c[0], c[1], d[0], d[1]);
      }
      const ink = ctx.createLinearGradient(98, 185, 512, 265);
      ink.addColorStop(0, "#a8a2e5");
      ink.addColorStop(0.4, "#c7c0ef");
      ink.addColorStop(0.73, "#a6cece");
      ink.addColorStop(1, "#82c4b8");
      for (const [index, row] of rows.entries()) {
        const curve = new Path2D();
        row.forEach((point, col) => {
          const [x, y] = project(point.x, point.y, point.z);
          if (col === 0) curve.moveTo(x, y);
          else curve.lineTo(x, y);
        });
        const fill = new Path2D(curve);
        const first = row[0],
          last = row[row.length - 1];
        const [rightX, rightY] = floor(last.x, last.y),
          [leftX, leftY] = floor(first.x, first.y);
        fill.lineTo(rightX, rightY + 1);
        fill.lineTo(leftX, leftY + 1);
        fill.closePath();
        ctx.fillStyle = "#41435b";
        ctx.fill(fill);
        ctx.strokeStyle = ink;
        ctx.lineWidth = index % 6 === 0 ? 1.5 : 1.05;
        ctx.stroke(curve);
      }
      const peak = project(summit.x, summit.y, summit.z);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#e9bda9";
      ctx.setLineDash([2.5, 3]);
      line(peak[0], peak[1], peak[0] + 22, peak[1] - 38);
      line(peak[0] + 22, peak[1] - 38, peak[0] + 71, peak[1] - 38);
      ctx.setLineDash([]);
      ctx.fillStyle = "#f6c6ab";
      ctx.beginPath();
      ctx.arc(peak[0], peak[1], 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(peak[0], peak[1], 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = "11px Consolas, monospace";
      ctx.fillText("Maximum", peak[0] + 77, peak[1] - 35);
    }
    function tick(now: number) {
      if (now - last > 32) {
        elapsed.current += Math.min(now - last, 48);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !document.hidden && !paused && !reduce) {
        last = performance.now();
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
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, reduce]);
  return (
    <figure className="surface">
      <div className="surface-head">
        <span className="figure-id">
          <i /> Objective surface
        </span>
        <span>3D</span>
      </div>
      <div className="plot">
        <i className="cross tl" />
        <i className="cross tr" />
        <i className="cross bl" />
        <i className="cross br" />
        <canvas
          ref={ref}
          role="img"
          aria-label="An illustrative objective surface with lavender and mint cross sections. A peach marker shows its highest point."
        />
      </div>
      <figcaption>
        <span>
          <b /> Illustrative model
        </span>
        {!reduce && (
          <button
            aria-label={
              paused ? "Play model animation" : "Pause model animation"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={11} /> : <Pause size={11} />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
