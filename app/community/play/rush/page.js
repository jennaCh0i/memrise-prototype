"use client";
import { useEffect, useRef, useState } from "react";
import { Screen, Box, T, Button, Avatar, ME, P2, P3 } from "@/components/ui";
import { BackBtn, C } from "@/components/kit";
import { say } from "@/components/scene";

// Community / Play · 메뉴 러시 menu rush — order the fastest. 30 seconds, you vs. 3 others.
const Q = [
  ["iced americano", "아아"], ["to go, please", "포장이요"], ["for here", "매장이요"], ["latte", "라떼"],
  ["hot americano", "따아"], ["size up", "사이즈 업"], ["sandwich", "샌드위치"], ["one more, please", "하나 더 주세요"],
];
const POOL = Q.map((q) => q[1]);
const optsFor = (i) => {
  const a = Q[i][1], o = [a, POOL[(i + 3) % POOL.length], POOL[(i + 5) % POOL.length], POOL[(i + 6) % POOL.length]];
  const r = i % 4; return [...o.slice(r), ...o.slice(0, r)];
};
const RIVALS = [["Mina", P2, 6], ["Léa", P3, 4], ["Sam", null, 5]];
const SECS = 30;

export default function Rush() {
  const [phase, setPhase] = useState("ready"); // ready | play | done
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(SECS);
  const [flash, setFlash] = useState(null);
  const tick = useRef(null);
  useEffect(() => {
    if (phase !== "play") return;
    tick.current = setInterval(() => setLeft((l) => { if (l <= 1) { clearInterval(tick.current); setPhase("done"); return 0; } return l - 1; }), 1000);
    return () => clearInterval(tick.current);
  }, [phase]);
  const start = () => { setI(0); setScore(0); setLeft(SECS); setFlash(null); setPhase("play"); };
  const answer = (ko) => {
    const ok = ko === Q[i][1];
    setFlash(ok ? "ok" : "no");
    if (ok) { setScore((s) => s + 1); say(ko, 1); }
    setTimeout(() => {
      setFlash(null);
      if (i + 1 >= Q.length) { clearInterval(tick.current); setPhase("done"); } else setI(i + 1);
    }, 350);
  };

  if (phase === "done") {
    const board = [["You", ME, score], ...RIVALS].sort((a, b) => b[2] - a[2]);
    return (
      <Screen bg={C.cream}>
        <BackBtn href="/community/play" />
        <T x={24} y={136} font="ko" size={28} weight={500} color={C.ink2}>메뉴 러시</T>
        <T x={24} y={176} font="serif" size={34} color={C.plum}>{board[0][0] === "You" ? "You ordered fastest!" : "Time’s up"}</T>
        {board.map(([name, av, pts], k) => (
          <div key={name} className="rise" style={{ animationDelay: `${k * 80}ms` }}>
            <Box x={24} y={250 + k * 76} w={372} h={64} r={18} bg={name === "You" ? C.yellow : C.paper} />
            <T x={44} y={270 + k * 76} font="serif" size={20} color={C.plum}>{String(k + 1)}</T>
            {av ? <Avatar x={76} y={262 + k * 76} size={40} src={av} /> : <Box x={76} y={262 + k * 76} w={40} h={40} r={20} bg={C.peri} />}
            <T x={130} y={272 + k * 76} font="dm" size={15} weight={500} color={C.ink2}>{name}</T>
            <T x={300} y={272 + k * 76} w={76} align="right" font="dm" size={15} weight={500} color={C.plum}>{`${pts} / ${Q.length}`}</T>
          </div>
        ))}
        <Button x={24} y={746} kind="light" label="Rematch" onClick={start} />
        <Button x={24} y={818} label="Back to Play" href="/community/play" />
      </Screen>
    );
  }

  if (phase === "ready") {
    return (
      <Screen bg={C.lilac}>
        <BackBtn href="/community/play" />
        <T x={24} y={200} font="ko" size={52} weight={500} color={C.plum}>메뉴 러시</T>
        <T x={24} y={270} font="serif" size={34} color={C.plum}>menu rush</T>
        <T x={24} y={330} w={372} font="dm" size={15} color={C.plum}>{`See the English, tap the Korean. ${SECS} seconds, ${Q.length} orders — Mina, Leo and Sam are in.`}</T>
        {[ME, P3, P2].map((s, k) => <Avatar key={k} x={24 + k * 30} y={410} size={44} src={s} />)}
        <Box x={114} y={410} w={44} h={44} r={22} bg={C.peri} />
        <Button x={24} y={818} label="Start" onClick={start} />
      </Screen>
    );
  }

  return (
    <Screen bg={C.cream}>
      <BackBtn href="/community/play" />
      <T x={300} y={96} w={96} align="right" font="dm" size={13} weight={500} color={C.plum}>{`${score} correct`}</T>
      <Box x={24} y={140} w={372} h={8} r={4} bg={C.soft} />
      <Box x={24} y={140} w={Math.max(8, (372 * left) / SECS)} h={8} r={4} bg={left <= 10 ? "#ef6b4d" : C.plum} style={{ transition: "width 1s linear" }} />
      <T x={24} y={160} font="dm" size={13} color={C.grey2}>{`${left}s · order ${i + 1} of ${Q.length}`}</T>
      <Box x={24} y={210} w={372} h={170} r={28} bg={flash === "ok" ? C.yellow : flash === "no" ? "#f6d3cb" : C.paper} style={{ transition: "background .15s" }} />
      <T x={44} y={232} font="dm" size={12} weight={600} ls="0.06em" color={C.grey2}>THE CUSTOMER WANTS</T>
      <T x={44} y={262} w={332} font="serif" size={34} color={C.ink2}>{Q[i][0]}</T>
      {optsFor(i).map((ko, k) => (
        <button key={ko + k} onClick={() => !flash && answer(ko)} className="press"
          style={{ position: "absolute", left: 24 + (k % 2) * 190, top: 420 + Math.floor(k / 2) * 110, width: 182, height: 96, borderRadius: 20, background: C.plum }}>
          <T w={182} align="center" font="ko" size={20} weight={500} color={C.paper}>{ko}</T>
        </button>
      ))}
    </Screen>
  );
}
