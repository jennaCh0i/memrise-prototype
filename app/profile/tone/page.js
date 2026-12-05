"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Box, T, Button } from "@/components/ui";
import { BackBtn, Bubble, C } from "@/components/kit";

// Profile / 03 · Tone (week 10)
const TONES = [
  ["Warm", C.sand, "Encouraging and clear. Explains why.", "Nice — 포장 means “to go.” You’ll say it at every café counter."],
  ["Auntie", C.lilac, "Sarcastic, but on your side.", "포장. Again? Honey, this is the fourth time. Say it like you mean it."],
];
const O = 24;

export default function Tone() {
  const router = useRouter();
  const [tone, setTone] = useState("Auntie");
  return (
    <Screen bg={C.cream}>
      <BackBtn href="/profile" />
      <T x={24} y={104 + O + 8} w={372} font="serif" size={34} color={C.ink2}>{"How should we talk to\nyou?"}</T>
      <T x={24} y={188 + O + 8} w={372} font="dm" size={13} color={C.grey2}>Same lessons, different voice. Change it any time.</T>
      {TONES.map(([name, fill, desc, sample], i) => {
        const on = tone === name;
        return (
          <button key={name} onClick={() => setTone(name)} aria-pressed={on}
            style={{ position: "absolute", left: 24, top: 226 + O + 8 + i * 250, width: 372, height: 214, padding: 0, textAlign: "left" }}>
            <Bubble x={0} y={0} w={372} bh={178} h={214} fill={fill}>
              <T x={20} y={20} font="serif" size={28} color={C.plum}>{name}</T>
              <T x={20} y={62} font="dm" size={13} color={C.plum}>{desc}</T>
              <Box x={20} y={92} w={332} h={74} r={14} bg={C.paper} />
              <T x={34} y={104} w={304} font="ko" size={13} weight={500} color={C.ink2}>{sample}</T>
              <Box x={322} y={22} w={30} h={30} r={15} bg={on ? C.plum : C.paper} />
              {on && <T x={322} y={27} w={30} align="center" font="dm" size={15} weight={600} color={C.paper}>✓</T>}
            </Bubble>
          </button>
        );
      })}
      <Button x={24} y={814} label="Save" onClick={() => router.push("/profile")} />
    </Screen>
  );
}
