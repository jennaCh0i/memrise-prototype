"use client";
import { useState } from "react";
import { Screen, Box, T, Button } from "@/components/ui";
import { BackBtn, C, TOP } from "@/components/kit";

// Profile / 02 · Edit my life (week 10)
const START = "I’m moving to Seoul in November for a semester at Yonsei. I want to order food on my own, get around on the subway, and actually talk to my roommate. Also — I just got a part-time job at a café.";
const CHANGES = [
  ["+", C.yellow, "Taking orders at work", "new · week 2"],
  ["+", C.yellow, "Small talk with regulars", "new · week 3"],
  ["–", C.warm, "Hotel check-in", "removed — you’re in a dorm"],
  ["↻", C.lilac, "Café order", "moved earlier · day 5"],
];
const O = 24;

export default function EditLife() {
  const [text, setText] = useState(START);
  const [shown, setShown] = useState(true);
  const [saved, setSaved] = useState(false);
  return (
    <Screen bg={C.cream}>
      <BackBtn href="/profile" />
      <T x={24} y={104 + O + 8} font="serif" size={34} color={C.ink2}>Edit my life</T>
      <T x={24} y={152 + O + 8} w={372} font="dm" size={13} color={C.grey2}>Change anything. We’ll re-plan your situations around it.</T>
      <Box x={24} y={212 + O} w={372} h={190} r={20} bg={C.paper} />
      <textarea value={text} onChange={(e) => { setText(e.target.value); setShown(false); setSaved(false); }} aria-label="Your life"
        style={{ position: "absolute", left: 24, top: 212 + O, width: 372, height: 144, padding: "20px 20px 0", background: "transparent", border: 0, resize: "none", fontFamily: "var(--dm), var(--ko)", fontSize: 15, lineHeight: "20px", letterSpacing: "-0.016em", color: C.ink2 }} />
      <button aria-label="Update" onClick={() => setShown(true)} style={{ position: "absolute", left: 346, top: 360 + O, width: 36, height: 36, borderRadius: 18, background: C.plum, display: "grid", placeItems: "center" }}>
        <T font="dm" size={17} weight={500} color={C.paper}>↑</T>
      </button>
      {shown && (
        <div className="fade">
          <T x={24} y={428 + O} font="dm" size={11} weight={600} ls="0.06em" color={C.plum}>AI  ·  WHAT CHANGES</T>
          {CHANGES.map(([mark, bg, title, sub], i) => {
            const y = 452 + O + i * 70;
            return (
              <div key={title}>
                <Box x={24} y={y} w={372} h={60} r={16} bg={C.paper} />
                <Box x={38} y={y + 14} w={32} h={32} r={16} bg={bg} />
                <T x={38} y={y + 20} w={32} align="center" font="dm" size={15} weight={600} color={C.plum}>{mark}</T>
                <T x={84} y={y + 11} font="dm" size={15} weight={500} color={C.ink2}>{title}</T>
                <T x={84} y={y + 32} font="dm" size={12} color={C.grey2}>{sub}</T>
              </div>
            );
          })}
        </div>
      )}
      <Button x={24} y={814} label={saved ? "Plan updated ✓" : "Re-plan my situations"} onClick={() => setSaved(true)} />
    </Screen>
  );
}
