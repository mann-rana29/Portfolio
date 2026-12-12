"use client";

import React, { useRef, useState } from "react";
import { PHOTO_STACK_IMAGES } from "@/data/portfolioData";

const ROTATIONS = [-8, 6, -3, 0];
const SCALES = [0.95, 0.97, 0.99, 1];
const OPACITIES = [0.6, 0.75, 0.88, 1];

export function PhotoStack() {
  const [order, setOrder] = useState<string[]>(PHOTO_STACK_IMAGES);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef<{ x: number; y: number } | null>(null);

  const cycleTopCard = () => {
    setOrder((prev) => {
      const next = [...prev];
      const top = next.pop();
      if (top) next.unshift(top);
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !startRef.current) return;
    setDragOffset({
      x: e.clientX - startRef.current.x,
      y: e.clientY - startRef.current.y,
    });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const swiped = Math.abs(dragOffset.x) > 60;
    const clicked = Math.abs(dragOffset.x) < 6 && Math.abs(dragOffset.y) < 6;
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
    startRef.current = null;
    if (swiped || clicked) {
      cycleTopCard();
    }
  };

  return (
    <div
      className="photo-stack"
      id="photoStack"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {order.map((src, idx) => {
        const isTop = idx === order.length - 1;
        const rot = ROTATIONS[idx] ?? 0;
        const sc = SCALES[idx] ?? 1;
        const op = OPACITIES[idx] ?? 1;

        const transform =
          isTop && isDragging
            ? `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${dragOffset.x * 0.15}deg) scale(1)`
            : `rotate(${rot}deg) scale(${sc})`;

        return (
          <div
            key={src}
            className="photo-card"
            style={{
              zIndex: idx + 1,
              opacity: op,
              transform,
              boxShadow: isTop
                ? "0 12px 28px -8px rgba(0,0,0,0.45), 0 4px 8px -2px rgba(0,0,0,0.2)"
                : "none",
              transition:
                isTop && isDragging
                  ? "none"
                  : "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.5s ease, opacity 0.5s ease",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="Profile photo" draggable={false} />
          </div>
        );
      })}
    </div>
  );
}
