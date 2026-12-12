"use client";

import React, { useEffect, useRef, useState } from "react";

interface CarTheme {
  id: string;
  label: string;
  bodyTop: string;
  bodyBottom: string;
  bodyStroke: string;
  lowerSkirt: string;
  hood: string;
  stripe: string;
  spoiler: string;
  glass: string;
  rimOuter: string;
  rimCenter: string;
  caliper: string;
  headlight: string;
  beamColor: string;
  flameColor: string;
  trailColor: string;
  isPopup: boolean;
}

const CAR_THEMES: CarTheme[] = [
  {
    id: "ae86",
    label: "AE86 · Panda Trueno",
    bodyTop: "#fafafa",
    bodyBottom: "#e4e4e7",
    bodyStroke: "#27272a",
    lowerSkirt: "#18181b",
    hood: "#18181b",
    stripe: "#18181b",
    spoiler: "#18181b",
    glass: "#3f3f46",
    rimOuter: "#52525b",
    rimCenter: "#e4e4e7",
    caliper: "#ef4444",
    headlight: "#fef08a",
    beamColor: "rgba(254, 249, 195, 0.44)",
    flameColor: "rgba(251, 146, 60, 0.85)",
    trailColor: "rgba(228, 228, 231, 0.72)",
    isPopup: true,
  },
  {
    id: "devil-z",
    label: "S30Z · Midnight Blue",
    bodyTop: "#2563eb",
    bodyBottom: "#1e3a8a",
    bodyStroke: "#93c5fd",
    lowerSkirt: "#09090b",
    hood: "#0f172a",
    stripe: "#38bdf8",
    spoiler: "#0f172a",
    glass: "#1e293b",
    rimOuter: "#d4d4d8",
    rimCenter: "#38bdf8",
    caliper: "#38bdf8",
    headlight: "#e0f2fe",
    beamColor: "rgba(186, 230, 253, 0.45)",
    flameColor: "rgba(56, 189, 248, 0.9)",
    trailColor: "rgba(102, 191, 255, 0.75)",
    isPopup: false,
  },
  {
    id: "fd3s",
    label: "FD3S · Sunswept RX-7",
    bodyTop: "#facc15",
    bodyBottom: "#ca8a04",
    bodyStroke: "#713f12",
    lowerSkirt: "#18181b",
    hood: "#18181b",
    stripe: "#18181b",
    spoiler: "#18181b",
    glass: "#27272a",
    rimOuter: "#27272a",
    rimCenter: "#facc15",
    caliper: "#ef4444",
    headlight: "#fef9c3",
    beamColor: "rgba(254, 240, 138, 0.42)",
    flameColor: "rgba(249, 115, 22, 0.9)",
    trailColor: "rgba(250, 204, 21, 0.7)",
    isPopup: true,
  },
  {
    id: "cyber-gt",
    label: "GT3 · Obsidian Cyan",
    bodyTop: "#27272a",
    bodyBottom: "#09090b",
    bodyStroke: "#66bfff",
    lowerSkirt: "#09090b",
    hood: "#18181b",
    stripe: "#66bfff",
    spoiler: "#66bfff",
    glass: "#0c4a6e",
    rimOuter: "#3f3f46",
    rimCenter: "#66bfff",
    caliper: "#66bfff",
    headlight: "#bae6fd",
    beamColor: "rgba(102, 191, 255, 0.45)",
    flameColor: "rgba(56, 189, 248, 0.95)",
    trailColor: "rgba(102, 191, 255, 0.75)",
    isPopup: false,
  },
  {
    id: "sakura-gt",
    label: "S15 · Sakura Spec",
    bodyTop: "#fff1f5",
    bodyBottom: "#fbcfe8",
    bodyStroke: "#be185d",
    lowerSkirt: "#1f1219",
    hood: "#27272a",
    stripe: "#ec4899",
    spoiler: "#ec4899",
    glass: "#3f3f46",
    rimOuter: "#f4f4f5",
    rimCenter: "#ec4899",
    caliper: "#f472b6",
    headlight: "#fdf2f8",
    beamColor: "rgba(249, 168, 212, 0.42)",
    flameColor: "rgba(244, 114, 182, 0.9)",
    trailColor: "rgba(244, 114, 182, 0.72)",
    isPopup: false,
  },
];

export function RacingCarBar() {
  const runnerRef = useRef<HTMLDivElement>(null);
  const rearWheelRef = useRef<SVGGElement>(null);
  const frontWheelRef = useRef<SVGGElement>(null);
  const [themeIndex, setThemeIndex] = useState(0);

  const car = CAR_THEMES[themeIndex];

  useEffect(() => {
    const runner = runnerRef.current;
    if (!runner) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let isUnmounted = false;
    let isVisible = !document.hidden;
    let lastTime = 0;
    let x = -170;
    let wheelAngle = 0;
    let elapsed = 0;
    let speedMultiplier = 1;

    const pointer = { x: -9999, y: -9999, active: false };

    const applyTransform = (posX: number, wDeg: number, bobY: number) => {
      runner.style.transform = `translate3d(${posX.toFixed(2)}px, ${bobY.toFixed(2)}px, 0)`;
      if (rearWheelRef.current) {
        rearWheelRef.current.style.transform = `rotate(${wDeg.toFixed(1)}deg)`;
      }
      if (frontWheelRef.current) {
        frontWheelRef.current.style.transform = `rotate(${wDeg.toFixed(1)}deg)`;
      }
    };

    const tick = (now: number) => {
      if (isUnmounted || !isVisible) return;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      elapsed += dt;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let isCursorOnCar = false;
      if (pointer.active) {
        const carWidth = 118;
        const carHeight = 38;
        const carLeft = x - 12;
        const carRight = x + carWidth + 12;
        const carTop = vh - 3 - carHeight - 18;
        const carBottom = vh;
        isCursorOnCar =
          pointer.x >= carLeft &&
          pointer.x <= carRight &&
          pointer.y >= carTop &&
          pointer.y <= carBottom;
      }

      // Smoothly brake to a complete stop on hover, then accelerate when leaving
      const targetMultiplier = isCursorOnCar ? 0 : 1;
      const lerpAlpha = 1 - Math.exp(-dt * (isCursorOnCar ? 14 : 6));
      speedMultiplier += (targetMultiplier - speedMultiplier) * lerpAlpha;
      if (isCursorOnCar && speedMultiplier < 0.015) {
        speedMultiplier = 0;
      }

      const isStopped = isCursorOnCar && speedMultiplier < 0.08;
      runner.classList.toggle("is-braking", isCursorOnCar);
      runner.classList.toggle("is-door-open", isStopped);

      const progress = Math.max(0, Math.min(1, (x + 170) / (vw + 340)));
      const speedFactor = 0.85 + Math.sin(progress * Math.PI) * 0.45;
      const baseSpeed = Math.max(185, vw * 0.19);
      const currentSpeed = baseSpeed * speedFactor * speedMultiplier;

      x += currentSpeed * dt;
      wheelAngle = (wheelAngle + currentSpeed * dt * 2.8) % 360;

      const bobY = Math.sin(elapsed * 22) * 0.45 * speedMultiplier;

      if (x > vw + 170) {
        x = -170;
        setThemeIndex((prev) => (prev + 1) % CAR_THEMES.length);
      }

      applyTransform(x, wheelAngle, bobY);
      animId = requestAnimationFrame(tick);
    };

    if (prefersReducedMotion) {
      applyTransform(36, 0, 0);
    } else {
      applyTransform(x, 0, 0);
      animId = requestAnimationFrame(tick);
    }

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !prefersReducedMotion) {
        lastTime = 0;
        animId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(animId);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      isUnmounted = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="racing-track-bar" aria-hidden="true">
      <div className="racing-road-line" />
      <div className="racing-dashes" />

      <div ref={runnerRef} className="racing-car-runner">
        <div className="racing-speed-lines">
          <span
            className="speed-line speed-line-1"
            style={{
              background: `linear-gradient(to left, ${car.trailColor}, transparent)`,
            }}
          />
          <span
            className="speed-line speed-line-2"
            style={{
              background: `linear-gradient(to left, ${car.trailColor}, transparent)`,
            }}
          />
          <span
            className="speed-line speed-line-3"
            style={{
              background: `linear-gradient(to left, ${car.trailColor}, transparent)`,
            }}
          />
        </div>

        <div
          className="racing-exhaust-flame"
          style={{
            background: `linear-gradient(to left, #ffffff 0%, ${car.flameColor} 45%, transparent 100%)`,
          }}
        />
        <div className="ae86-smoke ae86-smoke-1" />
        <div className="ae86-smoke ae86-smoke-2" />

        <div
          className="racing-headlight-beam"
          style={{
            background: `linear-gradient(to right, ${car.beamColor}, transparent)`,
          }}
        />

        <svg
          className="racing-car-svg"
          width="118"
          height="38"
          viewBox="0 0 136 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: "visible" }}
        >
          <defs>
            <linearGradient
              id={`bodyGrad-${car.id}`}
              x1="0"
              y1="8"
              x2="0"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={car.bodyTop} />
              <stop offset="100%" stopColor={car.bodyBottom} />
            </linearGradient>
          </defs>

          <ellipse cx="68" cy="39.5" rx="56" ry="3.2" fill="rgba(0,0,0,0.48)" />

          {/* GT Swan-Neck Carbon Rear Wing */}
          <path d="M16 14L23 14L21 22H16.5Z" fill={car.spoiler} />
          <path d="M7 10.5L26 11.5L24.5 14.5L9 13.5Z" fill={car.spoiler} />
          <rect x="6" y="9.5" width="3.5" height="5" rx="1" fill={car.stripe} />

          {/* Sculpted Upper Racing Body */}
          <path
            d="M15 26L18 19.5L35 17.5L47 9.5C51 7.6 59 7.2 70 7.4C79 7.6 85 11.5 92 17.2L118 19.5C124 20.4 127 23 126.5 26.5H15Z"
            fill={`url(#bodyGrad-${car.id})`}
            stroke={car.bodyStroke}
            strokeWidth="0.9"
          />

          {/* Cockpit Interior Cutout (revealed when door opens!) */}
          <g className="car-cabin-interior">
            <path
              d="M46 17.5L51 10.2C54 9 61 8.8 69 9C75 9.2 79 11.5 84 17.4V25.5H46Z"
              fill="#09090b"
            />
            {/* Roll cage bar */}
            <path
              d="M50 24.5L53 10.5L68 10.5"
              stroke="#52525b"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Racing bucket seat */}
            <path
              d="M50 25L52 13.5C52.5 12.2 54.5 12 56 12.8L57.5 20.5L63.5 21.5L64 25Z"
              fill="#27272a"
            />
            <rect x="52.5" y="13" width="3.2" height="2.4" rx="0.8" fill={car.stripe} />
            {/* Steering column & wheel */}
            <line
              x1="77.5"
              y1="22.5"
              x2="71.5"
              y2="17"
              stroke="#71717a"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <line
              x1="70.2"
              y1="15"
              x2="72.8"
              y2="19"
              stroke={car.stripe === "#18181b" ? "#e4e4e7" : car.stripe}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {car.isPopup ? (
            <>
              <path d="M111 16L121 16.8L121 20.5H111Z" fill="#18181b" />
              <rect x="119.5" y="17" width="3" height="3" rx="0.6" fill={car.headlight} />
            </>
          ) : (
            <path d="M115 20.5L125 22L123 24.5L113 23.5Z" fill={car.headlight} />
          )}

          <path d="M92 17.2L117 19.4L110 20.3H90Z" fill={car.hood} opacity="0.85" />

          {/* Rear quarter window & Front windshield pillars outside the door */}
          <path d="M40 17.5L47 11.2V17.4Z" fill="#111827" />
          <path d="M84 17.4L80 11.8L87 17.4Z" fill="#111827" />
          <path d="M52 9.4H70" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" strokeLinecap="round" />

          {/* Lower Black Side Skirt, Diffuser & Front Splitter */}
          <path
            d="M12 26H126.5C127.5 28.2 126.5 31 123 32H14.5C11.5 31.2 11 28.5 12 26Z"
            fill={car.lowerSkirt}
          />
          <path d="M117 30.5L131 31.2L129 33L114 32.2Z" fill="#27272a" />

          {/* Front & Rear Livery Stripe Segments */}
          <path d="M22 23.2H45.5V24.8H20Z" fill={car.stripe} opacity="0.92" />
          <path d="M83.5 23.2H112L115 24.8H83.5Z" fill={car.stripe} opacity="0.92" />

          {/* Animated Scissor / Gullwing Door ("Gate") */}
          <g className="car-door-group" style={{ transformOrigin: "83px 18px" }}>
            {/* Window frame & tinted glass */}
            <path
              d="M46 17.5L51 10.2C54 9 61 8.8 69 9C75 9.2 79 11.5 84 17.4Z"
              fill="#111827"
            />
            <path d="M51 10.6L64 10.6V16.6H47.5Z" fill={car.glass} />
            <path d="M66.2 10.6H70.5C74.5 10.7 78 12.6 82 16.6H66.2Z" fill={car.glass} opacity="0.88" />
            {/* Door skin */}
            <path
              d="M46 17.4H84V25.7H46Z"
              fill={`url(#bodyGrad-${car.id})`}
              stroke={car.bodyStroke}
              strokeWidth="0.7"
            />
            {/* Door livery stripe & aero vent */}
            <rect x="46" y="23.2" width="38" height="1.6" fill={car.stripe} opacity="0.92" />
            <path d="M54 20.5H72L68.5 23.2H52Z" fill="#09090b" opacity="0.55" />
            {/* Door handle & side mirror */}
            <rect x="52" y="18.6" width="5.5" height="1.4" rx="0.6" fill={car.bodyStroke} />
            <ellipse cx="81" cy="16.8" rx="2.8" ry="1.6" fill={car.lowerSkirt} />
          </g>

          {/* LED Tail / Brake Light */}
          <rect
            x="13"
            y="21"
            width="3.5"
            height="3.6"
            rx="0.8"
            fill="#ef4444"
            className="car-brake-light"
          />
          <rect x="123" y="26.8" width="3.5" height="2" rx="0.6" fill="#f59e0b" />

          <path d="M23 32A10.5 10.5 0 0 1 44 32Z" fill="#09090b" />
          <path d="M90 32A10.5 10.5 0 0 1 111 32Z" fill="#09090b" />

          <g>
            <circle cx="33.5" cy="31.5" r="8.6" fill="#09090b" stroke="#27272a" strokeWidth="1.4" />
            <circle cx="33.5" cy="31.5" r="5.2" fill="#3f3f46" />
            <path d="M36.5 27.5A4.8 4.8 0 0 1 38 31" stroke={car.caliper} strokeWidth="2.1" strokeLinecap="round" />
            <g ref={rearWheelRef} style={{ transformOrigin: "33.5px 31.5px" }}>
              <circle cx="33.5" cy="31.5" r="5.4" fill="none" stroke={car.rimOuter} strokeWidth="1.2" />
              <line x1="33.5" y1="26.5" x2="33.5" y2="36.5" stroke={car.rimOuter} strokeWidth="1.3" />
              <line x1="28.5" y1="31.5" x2="38.5" y2="31.5" stroke={car.rimOuter} strokeWidth="1.3" />
              <line x1="29.9" y1="27.9" x2="37.1" y2="35.1" stroke={car.rimOuter} strokeWidth="1.1" />
              <line x1="37.1" y1="27.9" x2="29.9" y2="35.1" stroke={car.rimOuter} strokeWidth="1.1" />
              <circle cx="33.5" cy="31.5" r="1.7" fill={car.rimCenter} />
            </g>
          </g>

          <g>
            <circle cx="100.5" cy="31.5" r="8.6" fill="#09090b" stroke="#27272a" strokeWidth="1.4" />
            <circle cx="100.5" cy="31.5" r="5.2" fill="#3f3f46" />
            <path d="M103.5 27.5A4.8 4.8 0 0 1 105 31" stroke={car.caliper} strokeWidth="2.1" strokeLinecap="round" />
            <g ref={frontWheelRef} style={{ transformOrigin: "100.5px 31.5px" }}>
              <circle cx="100.5" cy="31.5" r="5.4" fill="none" stroke={car.rimOuter} strokeWidth="1.2" />
              <line x1="100.5" y1="26.5" x2="100.5" y2="36.5" stroke={car.rimOuter} strokeWidth="1.3" />
              <line x1="95.5" y1="31.5" x2="105.5" y2="31.5" stroke={car.rimOuter} strokeWidth="1.3" />
              <line x1="96.9" y1="27.9" x2="104.1" y2="35.1" stroke={car.rimOuter} strokeWidth="1.1" />
              <line x1="104.1" y1="27.9" x2="96.9" y2="35.1" stroke={car.rimOuter} strokeWidth="1.1" />
              <circle cx="100.5" cy="31.5" r="1.7" fill={car.rimCenter} />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
