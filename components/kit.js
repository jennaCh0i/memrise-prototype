"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { T, Box } from "@/components/ui";
import { Svg } from "@/components/Shapes";

// Shared pieces for the onboarding / profile / flash-card / community screens (week 10 frames).
// All top bars sit at y 96 — below iOS 26's status-bar blur.
export const TOP = 96;
export const C = { plum: "#430b27", paper: "#fefff8", cream: "#f3f4ef", yellow: "#ffcf00", ink: "#2a2a28", ink2: "#1f1d1c", grey: "#7e7e7e", grey2: "#8a857e", stone: "#deded8", soft: "#ecebe4", line: "#e8e5de", lilac: "#e1b3e3", peri: "#b1c2fa", sand: "#ddd9c9", warm: "#e1ded1" };

export function BackBtn({ href, onClick, color = "#444444", y = TOP }) {
  const router = useRouter();
  const go = onClick || (() => (href ? router.push(href) : router.back()));
  return (
    <button onClick={go} aria-label="Back" style={{ position: "absolute", left: 24, top: y - 3, height: 26, display: "flex", alignItems: "center", gap: 12, color }}>
      <T font="dm" size={20} lh={26} color={color}>←</T><T font="dm" size={15} lh={20} color={color}>back</T>
    </button>
  );
}
export function CloseBtn({ href, onClick, x = 24, y = TOP - 10, bg = "#fefff8" }) {
  const router = useRouter();
  return (
    <button onClick={onClick || (() => router.push(href))} aria-label="Close"
      style={{ position: "absolute", left: x, top: y, width: 40, height: 40, borderRadius: 20, background: bg, display: "grid", placeItems: "center" }}>
      <T font="dm" size={15} weight={500} lh={20} color={C.plum}>✕</T>
    </button>
  );
}
export function Dashes({ step, total = 6, y = TOP + 9 }) {
  return Array.from({ length: total }, (_, i) => (
    <Box key={i} x={244 + i * 26} y={y} w={22} h={4} r={2} bg={i < step ? C.plum : C.stone} style={{ transition: "background .2s" }} />
  ));
}
export function Toggle({ x, y, on, onChange }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => onChange(!on)}
      style={{ position: "absolute", left: x, top: y, width: 44, height: 26, borderRadius: 13, background: on ? C.plum : C.stone, transition: "background .2s" }}>
      <span style={{ position: "absolute", top: 3, left: on ? 21 : 3, width: 20, height: 20, borderRadius: 10, background: "#fff", transition: "left .2s" }} />
    </button>
  );
}
export function Check({ x, y, on = true }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y }}>
      <rect x="3" y="3" width="18" height="18" rx="2.8" fill={on ? "#fff" : "transparent"} />
      <path d="M7.5 12.2l3 3 6-6.4" fill="none" stroke={C.plum} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
// Speech bubble with a bottom-left tail (body height bh, tail drops to total h)
export const bubble = (w, bh, h, r = 26) =>
  `M${r} 0H${w - r}C${w - r * 0.333} 0 ${w} ${r * 0.333} ${w} ${r}V${bh - r}C${w} ${bh - r * 0.333} ${w - r * 0.333} ${bh} ${w - r} ${bh}H${w * 0.481}C${w * 0.261} ${bh} ${w * 0.097} ${bh + (h - bh) * 0.35} ${w * 0.081} ${h}V${bh}H${r}C${r * 0.333} ${bh} 0 ${bh - r * 0.333} 0 ${bh - r}V${r}C0 ${r * 0.333} ${r * 0.333} 0 ${r} 0Z`;
export function Bubble({ x, y, w, bh, h, fill, children, style }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
      <Svg w={w} h={h} d={bubble(w, bh, h)} fill={fill} />
      {children}
    </div>
  );
}
export function Hairline({ y }) { return <Box x={24} y={y} w={372} h={1} bg={C.line} />; }
export function useToggle(init) { const [v, s] = useState(init); return [v, s]; }
export { Link };
