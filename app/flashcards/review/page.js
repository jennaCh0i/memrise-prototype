"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Screen, Box, T, Button, bubblePath } from "@/components/ui";
import { Svg } from "@/components/Shapes";
import { CloseBtn, C, TOP } from "@/components/kit";

// Flash cards / 02 Prompt → 03 Reveal → 04 Write → 05 Done (week 10). ?step=N opens a step.
const CARDS = [
  { en: "to go", ko: "포장", ro: "po-jang", kind: "READ" },
  { en: "iced americano", ko: "아아", ro: "a-a", kind: "READ" },
  { en: "for here", ko: "매장", ro: "mae-jang", kind: "READ" },
  { en: "receipt", ko: "영수증", ro: "yeong-su-jeung", kind: "WRITE" },
];
const TOTAL = 12;

function say(text) {
  try { const s = window.speechSynthesis; s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "ko-KR"; u.rate = 0.8;
    const v = s.getVoices().find((x) => x.lang?.startsWith("ko")); if (v) u.voice = v; s.speak(u); } catch (e) {}
}
// Minimal review card: one flat card, centred text, nothing decorative.
// Review card: one coloured speech bubble, centred text, nothing decorative.
const COLORS = [C.yellow, C.lilac, C.peri, "#ef6b4d"];
const Card = ({ children, onClick, label, color }) => (
  <button onClick={onClick} aria-label={label} className="press" style={{ position: "absolute", left: 24, top: 196, width: 372, height: 492, padding: 0 }}>
    <Svg w={372} h={492} d={bubblePath(372, 448, 492, 30)} fill={color} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 372, height: 448, padding: "0 32px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, textAlign: "center" }}>
      {children}
    </div>
  </button>
);
const Eyebrow = ({ children }) => <T font="dm" size={11} weight={600} ls="0.08em" color={C.plum} style={{ opacity: .55 }}>{children}</T>;
function Counter({ n }) {
  return (
    <>
      <T x={24} y={TOP + 6} font="dm" size={13} weight={500} color={C.grey2}>{`${n} of ${TOTAL}`}</T>
      <Box x={24} y={TOP + 34} w={300} h={3} r={1.5} bg={C.soft} />
      <Box x={24} y={TOP + 34} w={Math.max(3, (300 * n) / TOTAL)} h={3} r={1.5} bg={C.plum} />
    </>
  );
}

function Prompt({ card, n, onReveal, onAgain }) {
  const [hint, setHint] = useState(false);
  return (
    <Screen bg={C.cream}>
      <Counter n={n} />
      <CloseBtn href="/flashcards" x={356} y={TOP - 4} bg={C.soft} />
      <Card onClick={onReveal} label="Reveal" color={COLORS[(n - 1) % 4]}>
        <Eyebrow>IN KOREAN?</Eyebrow>
        <T w={308} align="center" font="serif" size={card.en.length > 10 ? 40 : 48} color={C.plum}>{card.en}</T>
      </Card>
      <button onClick={() => setHint(true)} style={{ position: "absolute", left: 0, top: 712, width: 420, height: 32 }}>
        <T w={420} align="center" font={hint ? "ko" : "dm"} size={hint ? 15 : 13} weight={500} color={hint ? C.plum : C.grey2}>{hint ? `starts with ${card.ko[0]}…` : "hint"}</T>
      </button>
      <Button x={24} y={829} w={178} kind="light" label="Again" onClick={onAgain} />
      <Button x={218} y={829} w={178} kind="brand" label="Show" onClick={onReveal} />
    </Screen>
  );
}

function Reveal({ card, n = 1, onGot, onAgain }) {
  useEffect(() => { const t = setTimeout(() => say(card.ko), 350); return () => clearTimeout(t); }, [card]);
  return (
    <Screen bg={C.cream}>
      <CloseBtn href="/flashcards" x={356} y={TOP - 4} bg={C.soft} />
      <div className="fade">
        <Card onClick={() => say(card.ko)} label="Play" color={COLORS[(n - 1) % 4]}>
          <Eyebrow>{card.en.toUpperCase()}</Eyebrow>
          <T font="ko" size={card.ko.length > 2 ? 52 : 52} weight={500} color={C.plum}>{card.ko}</T>
          <T font="dm" size={15} color={C.plum} style={{ opacity: .6 }}>{card.ro}</T>
          <T x={0} y={404} w={372} align="center" font="dm" size={11} color={C.plum} style={{ opacity: .45 }}>tap to hear it again</T>
        </Card>
      </div>
      <Button x={24} y={829} w={178} kind="light" label="Again" onClick={onAgain} />
      <Button x={218} y={829} w={178} kind="brand" label="Got it" onClick={onGot} />
    </Screen>
  );
}

function Write({ card, onDone }) {
  const cv = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const c = cv.current; const ctx = c.getContext("2d"); const dpr = window.devicePixelRatio || 1;
    c.width = 372 * dpr; c.height = 452 * dpr; ctx.scale(dpr, dpr);
    ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#111";
    let drawing = false;
    const pos = (e) => { const r = c.getBoundingClientRect(); const p = e.touches ? e.touches[0] : e; return [(p.clientX - r.left) * 372 / r.width, (p.clientY - r.top) * 452 / r.height]; };
    const down = (e) => { e.preventDefault(); drawing = true; const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); };
    const move = (e) => { if (!drawing) return; e.preventDefault(); const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); setDrawn(true); };
    const up = () => { drawing = false; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    return () => { c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, []);
  const clear = () => { const c = cv.current; c.getContext("2d").clearRect(0, 0, c.width, c.height); setDrawn(false); };
  return (
    <Screen bg={C.cream}>
      <CloseBtn href="/flashcards" x={356} y={TOP - 4} bg={C.soft} />
      <T x={24} y={TOP + 60} font="dm" size={11} weight={600} ls="0.08em" color="#a3a3a3">WRITE IT</T>
      <T x={24} y={TOP + 82} font="serif" size={40} color={C.plum}>{card.en}</T>
      <T x={26} y={TOP + 134} font="dm" size={15} color={C.grey2}>{card.ro}</T>
      <Box x={24} y={338} w={372} h={436} r={28} bg={C.paper} />
      <T x={44} y={358} font="dm" size={12} color="#a3a3a3">trace the light strokes</T>
      <button onClick={clear} style={{ position: "absolute", left: 338, top: 356 }}><T font="dm" size={13} weight={500} color={C.plum}>Clear</T></button>
      <div style={{ position: "absolute", left: 40, top: 420, width: 340, textAlign: "center", fontFamily: "var(--ko)", fontSize: card.ko.length > 2 ? 104 : 150, lineHeight: 1, color: shown ? "#d6d2c6" : "#ebe8df", transition: "color .2s" }}>{card.ko}</div>
      <Box x={54} y={625} w={312} h={2} r={1} bg={C.line} />
      <canvas ref={cv} style={{ position: "absolute", left: 24, top: 338, width: 372, height: 436, touchAction: "none" }} />
      <Button x={24} y={829} kind="brand" label={drawn ? "Check" : "Show answer"} onClick={() => (drawn ? onDone() : setShown(true))} />
    </Screen>
  );
}

function Done({ again }) {
  return (
    <Screen bg={C.cream}>
      <CloseBtn href="/flashcards" x={356} y={TOP - 4} bg={C.soft} />
      <T x={24} y={200} font="dm" size={11} weight={600} ls="0.08em" color="#a3a3a3">COFFEE ORDER · 6 MIN</T>
      <T x={24} y={224} font="serif" size={48} color={C.plum}>{"12 cards,\ndone."}</T>
      {[[24, C.yellow, TOTAL - again, "got it", C.plum], [216, C.plum, again, "needed again", C.paper]].map(([x, bg, n, l, fg], i) => (
        <div key={l} className="rise" style={{ position: "absolute", left: x, top: 380, width: 180, height: 150, animationDelay: `${i * 80}ms` }}>
          <Svg w={180} h={150} d={bubblePath(180, 122, 150, 24)} fill={bg} />
          <T x={20} y={18} font="serif" size={48} color={i ? C.yellow : fg}>{String(n)}</T>
          <T x={22} y={80} font="dm" size={13} weight={500} color={fg}>{l}</T>
        </div>
      ))}
      <Button x={24} y={829} kind="brand" label="Back to flash cards" href="/flashcards" />
    </Screen>
  );
}

export default function Review() {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("prompt"); // prompt | reveal | write | done
  const [again, setAgain] = useState(0);
  useEffect(() => {
    const n = parseInt(new URLSearchParams(window.location.search).get("step"), 10);
    if (n === 1) setPhase("reveal"); if (n === 2) { setI(3); setPhase("write"); } if (n === 3) { setAgain(2); setPhase("done"); }
  }, []);
  const card = CARDS[i % CARDS.length];
  const nextCard = () => {
    if (i + 1 >= CARDS.length) { setPhase("done"); return; }
    const nx = i + 1; setI(nx); setPhase(CARDS[nx].kind === "WRITE" ? "write" : "prompt");
  };
  const view =
    phase === "prompt" ? <Prompt card={card} n={i + 1} onReveal={() => setPhase("reveal")} onAgain={() => { setAgain((a) => a + 1); setPhase("reveal"); }} /> :
    phase === "reveal" ? <Reveal card={card} n={i + 1} onGot={nextCard} onAgain={() => { setAgain((a) => a + 1); nextCard(); }} /> :
    phase === "write" ? <Write card={card} onDone={nextCard} /> :
    <Done again={Math.max(again, 0)} />;
  return <div key={phase + i} className="fade">{view}</div>;
}
