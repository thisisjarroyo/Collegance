"use client";

import { useEffect, useRef, useState } from "react";

const WIKIMEDIA = "https://upload.wikimedia.org/wikipedia/commons";

const T20 = [
  { abbr: "H",    name: "Harvard",       bg: "#ffffff", domain: "harvard.edu" },
  { abbr: "MIT",  name: "MIT",           bg: "#ffffff", domain: "mit.edu" },
  { abbr: "Stan", name: "Stanford",      bg: "#ffffff", domain: "stanford.edu" },
  { abbr: "Yale", name: "Yale",          bg: "#ffffff", domain: "yale.edu", logo: `${WIKIMEDIA}/0/07/Yale_University_Shield_1.svg` },
  { abbr: "Prin", name: "Princeton",     bg: "#ffffff", domain: "princeton.edu" },
  { abbr: "Col",  name: "Columbia",      bg: "#ffffff", domain: "columbia.edu" },
  { abbr: "Penn", name: "UPenn",         bg: "#ffffff", domain: "upenn.edu" },
  { abbr: "Duke", name: "Duke",          bg: "#ffffff", domain: "duke.edu", logo: `${WIKIMEDIA}/e/e6/Duke_University_logo.svg` },
  { abbr: "NW",   name: "Northwestern",  bg: "#ffffff", domain: "northwestern.edu", logo: `${WIKIMEDIA}/7/7c/Northwestern_Wildcats_logo.svg` },
  { abbr: "JHU",  name: "Johns Hopkins", bg: "#ffffff", domain: "jhu.edu" },
];

const SIZE = 56;

export function FloatingLogos() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const stateRef = useRef<{ x: number; y: number; vx: number; vy: number }[]>([]);
  const rafRef = useRef<number>(0);
  const ready = useRef(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container || ready.current) return;
    ready.current = true;

    const w = container.clientWidth;
    const h = container.clientHeight;

    stateRef.current = T20.map(() => ({
      x: Math.random() * (w - SIZE),
      y: Math.random() * (h - SIZE),
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
    }));

    function tick() {
      const cw = container!.clientWidth;
      const ch = container!.clientHeight;
      stateRef.current.forEach((s, i) => {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x <= 0)         { s.x = 0;         s.vx =  Math.abs(s.vx); }
        if (s.x >= cw - SIZE) { s.x = cw - SIZE;  s.vx = -Math.abs(s.vx); }
        if (s.y <= 0)         { s.y = 0;         s.vy =  Math.abs(s.vy); }
        if (s.y >= ch - SIZE) { s.y = ch - SIZE;  s.vy = -Math.abs(s.vy); }
        const el = itemsRef.current[i];
        if (el) el.style.transform = `translate(${s.x}px, ${s.y}px)`;
      });
      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div ref={containerRef} className="relative h-64 w-full overflow-hidden">
      {T20.map((school, i) => (
        <div
          key={school.name}
          ref={(el) => { itemsRef.current[i] = el; }}
          title={school.name}
          className="absolute flex items-center justify-center rounded-full overflow-hidden border border-black/10 shadow-md"
          style={{ background: school.bg, width: SIZE, height: SIZE, top: 0, left: 0 }}
        >
          {!failed[i] ? (
            <img
              src={school.logo ?? `https://www.google.com/s2/favicons?domain=${school.domain}&sz=128`}
              alt={school.name}
              className="h-8 w-8 object-contain"
              onError={() => setFailed((prev) => ({ ...prev, [i]: true }))}
            />
          ) : (
            <span className="flex items-center justify-center text-[11px] font-bold text-black/70">
              {school.abbr}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
