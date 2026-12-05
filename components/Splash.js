"use client";
import { useEffect, useRef, useState } from "react";
import { W, H, CX, CY, DURATION, COLORS, BUBBLE_PATH, frameAt } from "../lib/logoReveal";

// Splash: the Memrise logo reveal, drawn live as vectors (no video), once each time the app is opened,
// then it fades into the app. sessionStorage keeps it from replaying on every tab switch.
// Add ?splash to any URL to replay it.

function setSquare(el, size, r) {
  if (!el) return;
  el.setAttribute("x", CX - size / 2);
  el.setAttribute("y", CY - size / 2);
  el.setAttribute("width", Math.max(size, 0));
  el.setAttribute("height", Math.max(size, 0));
  el.setAttribute("rx", r);
}

export function LogoReveal({ onDone, at, style }) {
  const orange = useRef(null), plum = useRef(null), clip = useRef(null), wipe = useRef(null);
  const done = useRef(onDone); done.current = onDone;
  useEffect(() => {
    let raf, start;
    const draw = (now) => {
      if (start == null) start = now;
      const t = at != null ? at : (now - start) / 1000;
      const s = frameAt(t);
      setSquare(orange.current, s.orange, s.radius(s.orange));
      setSquare(plum.current, s.plum, s.radius(s.plum));
      setSquare(clip.current, s.plum, s.radius(s.plum));
      wipe.current?.setAttribute("y", s.reveal);
      if (at != null) return;
      if (t < DURATION) raf = requestAnimationFrame(draw);
      else done.current?.();
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [at]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block", ...style }}>
      <defs>
        <clipPath id="lr-plum"><rect ref={clip} x={-790} y={-544} width={2000} height={2000} /></clipPath>
        <clipPath id="lr-wipe"><rect ref={wipe} x={0} y={469} width={W} height={H} /></clipPath>
      </defs>
      <rect width={W} height={H} fill={COLORS.cream} />
      <rect ref={orange} x={-790} y={-544} width={2000} height={2000} fill={COLORS.orange} />
      <rect ref={plum} x={-790} y={-544} width={2000} height={2000} fill={COLORS.plum} />
      <g clipPath="url(#lr-plum)">
        <path clipPath="url(#lr-wipe)" d={BUBBLE_PATH} fill={COLORS.yellow} />
      </g>
    </svg>
  );
}

export default function Splash() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    let seen = false;
    const replay = new URLSearchParams(location.search).has("splash");
    try { seen = sessionStorage.getItem("memrise-splash") === "1"; sessionStorage.setItem("memrise-splash", "1"); } catch (e) {}
    if (seen && !replay) return;
    setShow(true);
    document.documentElement.dataset.splash = "1";
    const fallback = setTimeout(() => setLeaving(true), 3200);
    return () => clearTimeout(fallback);
  }, []);
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => { setShow(false); delete document.documentElement.dataset.splash; }, 380);
    return () => clearTimeout(t);
  }, [leaving]);
  if (!show) return null;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1000, background: COLORS.plum, opacity: leaving ? 0 : 1, transition: "opacity .38s ease", pointerEvents: leaving ? "none" : "auto" }}>
      <LogoReveal onDone={() => setTimeout(() => setLeaving(true), 120)} />
    </div>
  );
}
