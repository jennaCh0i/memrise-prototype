"use client";
import { useEffect, useState } from "react";
import { Screen, Box, T, Button, Avatar, P3, ME } from "@/components/ui";
import { BackBtn, C } from "@/components/kit";
import { say } from "@/components/scene";

// Community / Play · 끝말잇기 word relay — start your word with the last syllable of theirs.
// [Mina's word, its meaning, [your options: ko, en, correct?]]
const ROUNDS = [
  ["기차", "train", [["버스", "bus"], ["차표", "ticket", true], ["지하철", "subway"]]],
  ["표지판", "sign", [["우유", "milk"], ["택시", "taxi"], ["판다", "panda", true]]],
  ["다리", "bridge", [["리본", "ribbon", true], ["공항", "airport"], ["커피", "coffee"]]],
];
const last = (w) => w[w.length - 1];

export default function Relay() {
  const [round, setRound] = useState(0);
  const [chain, setChain] = useState([[ROUNDS[0][0], ROUNDS[0][1], "Mina"]]);
  const [wrong, setWrong] = useState(null);
  const [score, setScore] = useState(0);
  const done = round >= ROUNDS.length;
  useEffect(() => { if (!done) { const t = setTimeout(() => say(ROUNDS[round][0], 0.8), 400); return () => clearTimeout(t); } }, [round, done]);
  const pick = ([ko, en, ok]) => {
    say(ko, 0.85);
    if (!ok) { setWrong(ko); setScore((s) => Math.max(0, s - 1)); return; }
    setWrong(null); setScore((s) => s + 3);
    const nextMina = ROUNDS[round + 1];
    setChain((c) => [...c, [ko, en, "You"], ...(nextMina ? [[nextMina[0], nextMina[1], "Mina"]] : [])]);
    setTimeout(() => setRound((r) => r + 1), 700);
  };
  return (
    <Screen bg={C.cream}>
      <BackBtn href="/community/play" />
      <T x={300} y={96} w={96} align="right" font="dm" size={13} weight={500} color={C.plum}>{`${score} pts`}</T>
      <T x={24} y={136} font="ko" size={28} weight={500} color={C.ink2}>끝말잇기</T>
      <T x={24} y={176} w={372} font="dm" size={13} color={C.grey2}>Word relay: start your word with the last syllable of Mina’s.</T>
      <div style={{ position: "absolute", left: 24, top: 220, width: 372, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {chain.map(([ko, en, who], i) => (
          <div key={i} className="rise" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ padding: "8px 14px", borderRadius: 16, background: who === "You" ? C.plum : C.yellow }}>
              <T font="ko" size={20} weight={500} color={who === "You" ? C.paper : C.plum}>{ko}</T>
              <T font="dm" size={11} color={who === "You" ? "#d9c6cf" : C.plum}>{`${who} · ${en}`}</T>
            </div>
            {i < chain.length - 1 && <T font="dm" size={17} color={C.grey2}>→</T>}
          </div>
        ))}
      </div>
      {done ? (
        <div className="fade">
          <Box x={24} y={480} w={372} h={150} r={24} bg={C.yellow} />
          <T x={24} y={500} w={372} align="center" font="serif" size={34} color={C.plum}>{"Chain complete!"}</T>
          <T x={24} y={548} w={372} align="center" font="dm" size={15} color={C.plum}>{`${score} points · Mina had 7`}</T>
          <T x={24} y={576} w={372} align="center" font="dm" size={13} color={C.plum} style={{ opacity: .7 }}>{score >= 7 ? "You win this one 🎉" : "Close — rematch?"}</T>
          <Button x={24} y={746} kind="light" label="Play again" onClick={() => { setRound(0); setChain([[ROUNDS[0][0], ROUNDS[0][1], "Mina"]]); setScore(0); setWrong(null); }} />
          <Button x={24} y={818} label="Back to Play" href="/community/play" />
        </div>
      ) : (
        <>
          <Avatar x={24} y={470} size={32} src={P3} />
          <T x={66} y={476} font="dm" size={13} color={C.grey2}>{`Mina said ${ROUNDS[round][0]} — your word starts with`}</T>
          <T x={24} y={512} font="ko" size={52} weight={500} color={C.plum}>{last(ROUNDS[round][0])}</T>
          <Avatar x={340} y={524} size={40} src={ME} />
          {ROUNDS[round][2].map((o, i) => (
            <button key={o[0]} onClick={() => pick(o)} className={`press${wrong === o[0] ? " shake" : ""}`}
              style={{ position: "absolute", left: 24, top: 600 + i * 72, width: 372, height: 60, borderRadius: 16, background: wrong === o[0] ? "#f6d3cb" : C.paper, padding: "0 20px", display: "flex", alignItems: "center", gap: 12 }}>
              <T font="ko" size={20} weight={500} color={C.ink2}>{o[0]}</T>
              <T font="dm" size={13} color={C.grey2}>{o[1]}</T>
            </button>
          ))}
          {wrong && <T x={24} y={820} w={372} align="center" font="dm" size={13} color="#ef6b4d">{`${wrong} starts with ${wrong[0]} — you need ${last(ROUNDS[round][0])}`}</T>}
        </>
      )}
    </Screen>
  );
}
