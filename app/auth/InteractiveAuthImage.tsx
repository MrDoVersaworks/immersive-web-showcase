"use client";

import { useState, type PointerEvent } from "react";

type Point = { x: number; y: number };

export function InteractiveAuthImage() {
  const [point, setPoint] = useState<Point>({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || event.pointerType === "pen" || event.pointerType === "mouse") {
      const rect = event.currentTarget.getBoundingClientRect();
      setPoint({
        x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
      });
      setActive(true);
    }
  }

  function reset() {
    setPoint({ x: 0, y: 0 });
    setActive(false);
  }

  const x = point.x;
  const y = point.y;

  return (
    <div
      className={`auth-scene ${active ? "is-active" : ""}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
      aria-label="Interactive rainforest image. Move your pointer or drag across the image to explore its depth."
    >
      <div className="auth-scene-depth" style={{ transform: `rotateX(${-y * 5}deg) rotateY(${x * 6}deg)` }}>
        <div className="auth-scene-image" style={{ transform: `translate3d(${-x * 15}px, ${-y * 12}px, -24px) scale(1.08)` }} />
        <div className="auth-scene-light" style={{ transform: `translate3d(${x * 25}px, ${y * 18}px, 35px)` }} />
        <div className="auth-scene-foreground" style={{ transform: `translate3d(${x * -30}px, ${y * -22}px, 75px)` }} />
        <div className="auth-scene-grain" />
        <div className="auth-scene-copy" style={{ transform: `translate3d(${x * -12}px, ${y * -10}px, 55px)` }}>
          <span className="auth-scene-kicker">UNSEEN ATLAS / FIELD NOTE 001</span>
          <span className="auth-scene-title">Stay curious<span>.</span></span>
          <span className="auth-scene-subtitle">A living archive of the extraordinary.</span>
        </div>
        <div className="auth-scene-coordinate" style={{ transform: `translate3d(${x * 10}px, ${y * 8}px, 90px)` }}>
          <span className="auth-coordinate-dot" />
          <span>RAINFOREST CANOPY</span>
          <b>00° 00′ 00″ N</b>
        </div>
        <div className="auth-scene-edge" />
      </div>
      <div className="auth-scene-hint"><span className="auth-hint-orbit">✳</span> MOVE TO EXPLORE <span className="auth-hint-line" /></div>
    </div>
  );
}
