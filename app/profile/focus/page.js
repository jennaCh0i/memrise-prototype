"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Box, T, Button } from "@/components/ui";
import { BackBtn, C } from "@/components/kit";

// Profile / Focus — what the lessons lean on.
const O = 24;
const AREAS = [
  ["Speaking", "Say it out loud in every scene"],
  ["Listening", "Real-speed audio from locals"],
  ["Hangul", "Read signs and menus"],
  ["Writing", "Trace and type the letters"],
  ["Vocabulary", "More words in your flash cards"],
];

export default function Focus() {
  const router = useRouter();
  const [on, setOn] = useState(["Speaking", "Hangul"]);
  const toggle = (a) => setOn((x) => (x.includes(a) ? x.filter((y) => y !== a) : [...x, a]));
  return (
    <Screen bg={C.cream}>
      <BackBtn href="/profile" />
      <T x={24} y={104 + O + 8} font="serif" size={34} color={C.ink2}>Your focus</T>
      <T x={24} y={152 + O + 8} w={372} font="dm" size={13} color={C.grey2}>Pick what matters most. Lessons lean toward it.</T>
      {AREAS.map(([name, sub], i) => {
        const sel = on.includes(name);
        return (
          <button key={name} onClick={() => toggle(name)} aria-pressed={sel}
            style={{ position: "absolute", left: 24, top: 220 + O + i * 76, width: 372, height: 64, padding: 0, textAlign: "left" }}>
            <Box x={0} y={0} w={372} h={64} r={18} bg={sel ? C.plum : C.paper} style={{ transition: "background .15s" }} />
            <T x={20} y={12} font="dm" size={15} weight={500} color={sel ? C.paper : C.ink2}>{name}</T>
            <T x={20} y={34} font="dm" size={12} color={sel ? "#d9c6cf" : C.grey2}>{sub}</T>
            <Box x={324} y={18} w={28} h={28} r={14} bg={sel ? C.yellow : C.soft} />
            {sel && <T x={324} y={22} w={28} align="center" font="dm" size={15} weight={600} color={C.plum}>✓</T>}
          </button>
        );
      })}
      <Button x={24} y={814} label={on.length ? "Save" : "Pick at least one"} disabled={!on.length} onClick={() => router.push("/profile")} />
    </Screen>
  );
}
