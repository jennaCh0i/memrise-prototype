"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Box, T, Button } from "@/components/ui";
import { CloseBtn } from "@/components/kit";
import { say, PLUM, PAPER, YELLOW } from "@/components/scene";
import { LESSONS } from "@/lib/lessons";

// Day 0 · Final run-through — every situation, one phrase each, out loud.
const COLORS = ["#b1c2fa", "#e1b3e3", "#ffcf00", "#ef6b4d"];

export default function RunThrough() {
  const router = useRouter();
  const [queue, setQueue] = useState(() => LESSONS.map((l, i) => i));
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState(0);
  const total = LESSONS.length;

  if (!queue.length) {
    return (
      <Screen bg={YELLOW}>
        <T x={24} y={250} w={372} align="center" font="serif" size={80} color={PLUM}>✈</T>
        <T x={24} y={360} w={372} align="center" font="serif" size={48} color={PLUM}>{"You’re ready\nfor Seoul."}</T>
        <T x={24} y={490} w={372} align="center" font="dm" size={15} color={PLUM}>{`${total} situations said out loud${again ? ` · ${again} took a second try` : ""}.`}</T>
        <T x={24} y={518} w={372} align="center" font="ko" size={20} weight={500} color={PLUM}>좋은 여행 되세요!</T>
        <T x={24} y={548} w={372} align="center" font="dm" size={13} color={PLUM} style={{ opacity: .7 }}>Have a great trip!</T>
        <Button x={24} y={746} kind="light" label="Run it again" onClick={() => { setQueue(LESSONS.map((l, i) => i)); setDone(0); setAgain(0); }} />
        <Button x={24} y={818} kind="brand" label="Back home" href="/home" />
      </Screen>
    );
  }

  const l = LESSONS[queue[0]];
  const next = (ok) => {
    setShown(false);
    if (ok) { setDone((d) => d + 1); setQueue((q) => q.slice(1)); }
    else { setAgain((a) => a + 1); setQueue((q) => [...q.slice(1), q[0]]); }
  };
  const reveal = () => { setShown(true); say(l.ko, 0.8); };

  return (
    <Screen bg={PLUM}>
      <CloseBtn onClick={() => router.push("/lesson/day-0")} x={356} y={86} bg="rgba(254,255,248,.12)" />
      <T x={24} y={96} font="dm" size={13} weight={500} color="#d9c6cf">{`${done} of ${total}`}</T>
      <Box x={24} y={140} w={372} h={6} r={3} bg="rgba(254,255,248,.15)" />
      <Box x={24} y={140} w={Math.max(6, (372 * done) / total)} h={6} r={3} bg={YELLOW} style={{ transition: "width .3s" }} />

      <div key={queue[0] + "-" + done + "-" + again} className="rise">
        <Box x={24} y={190} w={372} h={420} r={28} bg={PAPER} />
        <Box x={48} y={218} w={6} h={28} r={3} bg={COLORS[queue[0] % 4]} />
        <T x={66} y={222} font="dm" size={12} weight={600} ls="0.06em" color="#8a857e">{`DAY ${l.day} · ${l.title.replace("\n", " ").toUpperCase()}`}</T>
        <T x={48} y={270} w={324} font="dm" size={13} weight={500} color="#8a857e">Say this in Korean:</T>
        <T x={48} y={296} w={324} font="serif" size={34} color="#1f1d1c">{`“${l.en}”`}</T>
        {shown ? (
          <button onClick={() => say(l.ko, 0.8)} className="fade" style={{ position: "absolute", left: 48, top: 470, width: 324, textAlign: "left" }}>
            <T w={324} font="ko" size={28} weight={500} color={PLUM}>{`${l.ko} 🔈`}</T>
          </button>
        ) : (
          <button onClick={reveal} className="press" style={{ position: "absolute", left: 48, top: 520, height: 48, padding: "0 20px", borderRadius: 24, background: "#ecebe4" }}>
            <T font="dm" size={15} weight={500} color={PLUM}>Say it, then check  🔈</T>
          </button>
        )}
      </div>

      <T x={24} y={650} w={372} align="center" font="dm" size={13} color="#d9c6cf">{shown ? "Did you get it?" : "Say it out loud first — then tap to hear it."}</T>
      {shown ? (
        <>
          <Button x={24} y={818} w={178} kind="light" label="Again later" onClick={() => next(false)} />
          <Button x={218} y={818} w={178} kind="accent" label="Got it" onClick={() => next(true)} />
        </>
      ) : (
        <Button x={24} y={818} kind="accent" label="Check" onClick={reveal} />
      )}
    </Screen>
  );
}
