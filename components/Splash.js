"use client";
import { useEffect, useRef, useState } from "react";

// Splash: plays splash-v2.mp4 (420 × 912, ~2s) once each time the app is opened, then fades into the app.
// sessionStorage keeps it from replaying on every tab switch; a fresh launch starts a new session.
export default function Splash() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const v = useRef(null);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("memrise-splash") === "1"; sessionStorage.setItem("memrise-splash", "1"); } catch (e) {}
    if (seen) return;
    setShow(true);
    document.documentElement.dataset.splash = "1";
    const fallback = setTimeout(() => setLeaving(true), 3200); // if autoplay is blocked
    return () => clearTimeout(fallback);
  }, []);
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => { setShow(false); delete document.documentElement.dataset.splash; }, 380);
    return () => clearTimeout(t);
  }, [leaving]);
  useEffect(() => { if (show && v.current) v.current.play().catch(() => {}); }, [show]);
  if (!show) return null;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1000, background: "#3d092d", opacity: leaving ? 0 : 1, transition: "opacity .38s ease", pointerEvents: leaving ? "none" : "auto" }}>
      <video ref={v} src="/splash-v2.mp4" poster="/splash-v2-poster.jpg" muted playsInline autoPlay preload="auto"
        onEnded={() => setLeaving(true)} onError={() => setLeaving(true)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </div>
  );
}
