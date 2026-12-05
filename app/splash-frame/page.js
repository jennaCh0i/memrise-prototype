"use client";
import { useEffect, useState } from "react";
import { LogoReveal } from "../../components/Splash";

// Renders one still of the logo reveal at ?t=<seconds>, for checking and exporting.
export default function SplashFrame() {
  const [t, setT] = useState(null);
  useEffect(() => { setT(parseFloat(new URLSearchParams(location.search).get("t") || "0")); }, []);
  if (t == null) return null;
  return <div id="frame" style={{ position: "fixed", left: 0, top: 0, width: 420, height: 912, zIndex: 2000 }}><LogoReveal at={t} /></div>;
}
