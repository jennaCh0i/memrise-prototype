"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Box, T, Button } from "@/components/ui";
import { BackBtn, Hairline, Toggle, C } from "@/components/kit";

// Profile / Notifications
const O = 24;
const TIMES = ["7:00 am", "8:30 am", "12:30 pm", "8:00 pm"];

export default function Notifications() {
  const router = useRouter();
  const [daily, setDaily] = useState(true);
  const [time, setTime] = useState("8:30 am");
  const [streak, setStreak] = useState(true);
  const [phrase, setPhrase] = useState(true);
  const [community, setCommunity] = useState(false);
  const rows = [
    ["Streak reminder", "If you haven’t practised by 9 pm", streak, setStreak],
    ["Phrase of the day", "One Korean line on your lock screen", phrase, setPhrase],
    ["Community replies", "When someone answers your question", community, setCommunity],
  ];
  return (
    <Screen bg={C.cream}>
      <BackBtn href="/profile" />
      <T x={24} y={104 + O + 8} font="serif" size={34} color={C.ink2}>Notifications</T>
      <Hairline y={190 + O} />
      <T x={24} y={208 + O} font="dm" size={15} weight={500} color={C.ink2}>Daily lesson reminder</T>
      <Toggle x={352} y={205 + O} on={daily} onChange={setDaily} />
      <div style={{ opacity: daily ? 1 : 0.35, transition: "opacity .2s", pointerEvents: daily ? "auto" : "none" }}>
        {TIMES.map((t, i) => {
          const on = t === time;
          return (
            <button key={t} onClick={() => setTime(t)} aria-pressed={on}
              style={{ position: "absolute", left: 24 + i * 95, top: 248 + O, width: 87, height: 44, borderRadius: 22, background: on ? C.plum : C.paper, transition: "background .15s" }}>
              <T w={87} align="center" font="dm" size={13} weight={500} color={on ? C.paper : C.plum}>{t}</T>
            </button>
          );
        })}
      </div>
      {rows.map(([label, sub, v, set], i) => {
        const y = 320 + O + i * 72;
        return (
          <div key={label}>
            <Hairline y={y} />
            <T x={24} y={y + 14} font="dm" size={15} weight={500} color={C.ink2}>{label}</T>
            <T x={24} y={y + 36} w={300} font="dm" size={12} color={C.grey2}>{sub}</T>
            <Toggle x={352} y={y + 22} on={v} onChange={set} />
          </div>
        );
      })}
      <Hairline y={320 + O + 3 * 72} />
      <Box x={24} y={560 + O} w={372} h={80} r={18} bg={C.paper} />
      <T x={40} y={574 + O} font="dm" size={11} weight={600} ls="0.06em" color={C.plum}>PREVIEW</T>
      <T x={40} y={594 + O} w={340} font="dm" size={13} color={C.ink2}>{daily ? `${time} · “Day 13: coffee order is ready. 6 minutes ☕”` : "No daily reminder — we’ll stay quiet."}</T>
      <Button x={24} y={814} label="Save" onClick={() => router.push("/profile")} />
    </Screen>
  );
}
