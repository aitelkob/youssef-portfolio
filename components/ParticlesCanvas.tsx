'use client';
import { useEffect, useRef } from 'react';

export default function ParticlesCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = (canvas.width = Math.floor(canvas.clientWidth * dpr));
    let h = (canvas.height = Math.floor(canvas.clientHeight * dpr));
    ctx.scale(dpr, dpr);

    const particles = Array.from({ length: prefersReduced ? 40 : 140 }, () => ({
      x: Math.random() * (w / dpr),
      y: Math.random() * (h / dpr),
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.4,
    }));

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--pc') || '#999';
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w / dpr) p.vx *= -1;
        if (p.y < 0 || p.y > h / dpr) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => {
      w = canvas.width = Math.floor(canvas.clientWidth * dpr);
      h = canvas.height = Math.floor(canvas.clientHeight * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <canvas ref={ref} className="w-full h-[320px] md:h-[380px] opacity-40 dark:opacity-30" />
      <style jsx global>{`
        :root { --pc: rgba(120,120,120,0.45); }
        html.dark :root { --pc: rgba(200,200,200,0.35); }
      `}</style>
    </div>
  );
}