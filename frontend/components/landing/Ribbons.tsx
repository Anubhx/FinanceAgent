"use client";

import { useEffect, useRef } from "react";

const RIBBONS = [
  { hue: "196,255,41", y: 0.34, amp: 70, speed: 0.00022 },
  { hue: "120,170,40", y: 0.52, amp: 100, speed: 0.00016 },
  { hue: "40,120,70", y: 0.7, amp: 80, speed: 0.00028 },
];

export default function Ribbons() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (time: number) => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const ratio = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(w * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const r of RIBBONS) {
        for (let strand = 0; strand < 14; strand++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 16) {
            const y = h * r.y + Math.sin(x * 0.004 + time * r.speed + strand * 0.16) * r.amp + strand * 4;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(${r.hue},${0.1 - strand * 0.006})`;
          ctx.stroke();
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none" />;
}
