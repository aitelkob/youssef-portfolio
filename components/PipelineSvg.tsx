'use client';
import { useEffect, useRef } from 'react';

export default function PipelineSvg() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);
    let start: number | null = null;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      path.style.strokeDashoffset = '0';
      return;
    }

    const duration = 2500;
    const animate = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      path.style.strokeDashoffset = String(length * (1 - progress));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  return (
    <svg viewBox="0 0 800 200" className="w-full h-40">
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0,0 L8,4 L0,8 z" className="fill-current" />
        </marker>
      </defs>
      <path
        ref={pathRef}
        d="M20 100 C 150 20, 300 180, 430 100 S 700 20, 780 100"
        className="stroke-neutral-400 dark:stroke-neutral-600"
        strokeWidth={3}
        fill="none"
        markerEnd="url(#arrow)"
      />
      {[
        { x: 20, label: 'Upload' },
        { x: 200, label: 'Preprocess' },
        { x: 380, label: 'CNN + Transformer' },
        { x: 560, label: 'Segmentation' },
        { x: 740, label: 'Heatmap → API' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={100} r={10} className="fill-accent/60" />
          <text x={n.x} y={125} textAnchor="middle" className="fill-current text-[10px]">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}