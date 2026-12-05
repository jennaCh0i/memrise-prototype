"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Screen, Box, T, Photo, Button } from "@/components/ui";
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
const PROMPT_TAIL = "M115.121 0.0452275C113.831 0.01303 112.527 0 111.211 0C76.3361 0 44.7471 11.3446 4.6084 43L4.6084 3.58428C4.6084 1.19511 3.29012 0 0 0L111.211 0L115.223 0Z";
const REVEAL_CARD = "M32 0H348C369.333 0 380 10.6667 380 32V358C380 379.333 369.333 390 348 390H194C106 390 40 406.1 34 436V390H32C10.6667 390 0 379.333 0 358V32C0 10.6667 10.6667 0 32 0Z";
const DONE_BUBBLE = "M24 0H156C172 0 180 8 180 24V98C180 114 172 122 156 122H78C47.2 122 28 131.8 22 150V122H24C8 122 0 114 0 98V24C0 8 8 0 24 0Z";

function say(text) {
  try { const s = window.speechSynthesis; s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "ko-KR"; u.rate = 0.8;
    const v = s.getVoices().find((x) => x.lang?.startsWith("ko")); if (v) u.voice = v; s.speak(u); } catch (e) {}
}
const Hint = ({ x, y, size = 48, bg = "#e9e8e1", onClick }) => (
  <button aria-label="Hint" onClick={onClick} style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: size / 2, background: bg, display: "grid", placeItems: "center" }}>
    <svg width="19" height="24" viewBox="0 0 19 24"><circle cx="9.5" cy="9" r="8" fill="#ffcf00" /><path d="M5.5 16h8v3.2a1.6 1.6 0 0 1-1.6 1.6H7.1a1.6 1.6 0 0 1-1.6-1.6z" fill="#430b27" /></svg>
  </button>
);
function Counter({ n }) {
  return (
    <div style={{ position: "absolute", left: 0, top: TOP + 3, width: 420, textAlign: "center", fontFamily: "var(--columba)", fontSize: 28, lineHeight: "34px", fontWeight: 500 }}>
      <span style={{ color: C.plum }}>{String(n).padStart(2, "0")}</span><span style={{ color: "#b5b5b5" }}>{` / ${TOTAL}`}</span>
    </div>
  );
}

function Prompt({ card, n, onReveal, onAgain }) {
  const [hint, setHint] = useState(false);
  return (
    <Screen bg="#f7f6f2">
      <Counter n={n} />
      <CloseBtn href="/flashcards" x={354} y={TOP - 6} bg={C.warm} />
      <button onClick={onReveal} aria-label="Reveal" style={{ position: "absolute", left: 24, top: 222, width: 370, height: 509, padding: 0, textAlign: "left" }}>
        <Box x={0} y={0} w={370} h={468} r={20} bg={C.warm} />
        <Svg x={116} y={466} w={117} h={43} d={PROMPT_TAIL} fill={C.warm} />
        <T x={31} y={152} font="dm" size={20} color="#7c7c7c"><span style={{ fontFamily: "var(--ko)" }}>{hint ? card.ko : "··"}</span>  in Korean?</T>
        <div style={{ position: "absolute", left: 25, top: 182, width: 330, fontFamily: "var(--serif)", fontSize: card.en.length > 8 ? 64 : 104, lineHeight: 1, letterSpacing: "-0.02em", color: C.plum }}>{card.en}</div>
        <T x={31} y={420} font="dm" size={13} color="#9a958c">tap the card to reveal</T>
      </button>
      <Hint x={330} y={246} onClick={() => setHint(true)} />
      <Button x={24} y={829} w={178} kind="brand" label="Again" onClick={onAgain} />
      <Button x={218} y={829} w={178} kind="accent" label="Next" onClick={onReveal} />
    </Screen>
  );
}

function Reveal({ card, onGot, onAgain }) {
  useEffect(() => { const t = setTimeout(() => say(card.ko), 350); return () => clearTimeout(t); }, [card]);
  return (
    <Screen bg={C.cream} top="#8b7d72">
      <Photo x={-493} y={0} w={1368} h={912} src="/images/fc-reveal.jpg" />
      <Box x={0} y={0} w={420} h={912} bg="rgba(0,0,0,.3)" />
      <CloseBtn href="/flashcards" y={TOP - 6} />
      <div className="rise" style={{ position: "absolute", left: 20, top: 372, width: 380, height: 436 }}>
        <Svg w={380} h={436} d={REVEAL_CARD} fill={C.cream} />
        <Box x={28} y={28} w={68} h={30} r={15} bg={C.lilac} />
        <T x={28} y={35} w={68} align="center" font="dm" size={12} weight={600} ls="0.06em" color={C.plum}>{card.kind}</T>
        <Hint x={312} y={20} />
        <button aria-label="Play" onClick={() => say(card.ko)} style={{ position: "absolute", left: 29, top: 108, width: 37, height: 37, borderRadius: 19, background: C.plum, display: "grid", placeItems: "center" }}>
          <svg width="9" height="11" viewBox="0 0 9 11"><path d="M0 0l9 5.5L0 11z" fill={C.paper} /></svg>
        </button>
        <T x={85} y={110} font="serif" size={28} italic color={C.plum}>{card.en}</T>
        <T x={85 + card.en.length * 12 + 18} y={118} font="dm" size={15} color={C.grey2}>{card.ro}</T>
        <div style={{ position: "absolute", left: 24, top: 156, fontFamily: "var(--ko)", fontSize: card.ko.length > 2 ? 80 : 112, lineHeight: 1.15, color: C.plum }}>{card.ko}</div>
      </div>
      <Button x={24} y={829} w={178} kind="brand" label="Again" onClick={onAgain} />
      <Button x={218} y={829} w={178} kind="accent" label="Got it" onClick={onGot} />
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
      <CloseBtn href="/flashcards" y={TOP - 6} />
      <Box x={24} y={TOP + 56} w={77} h={30} r={15} bg="#ef6b4d" />
      <T x={24} y={TOP + 63} w={77} align="center" font="dm" size={12} weight={600} ls="0.06em" color={C.plum}>WRITE</T>
      <Hint x={348} y={TOP + 48} onClick={() => setShown(true)} />
      <T x={24} y={TOP + 92} font="serif" size={40} color={C.plum}>Now write it</T>
      <T x={26} y={TOP + 144} font="ko" size={15} weight={500} color={C.grey2}>{`${card.ko}  ·  ${card.en}`}</T>
      <Box x={24} y={338} w={372} h={436} r={28} bg={C.paper} />
      <T x={44} y={358} font="dm" size={12} color={C.grey2}>trace the light strokes</T>
      <button onClick={clear} style={{ position: "absolute", left: 338, top: 356 }}><T font="dm" size={13} weight={500} color={C.plum}>Clear</T></button>
      <div style={{ position: "absolute", left: 40, top: 420, width: 340, textAlign: "center", fontFamily: "var(--ko)", fontSize: card.ko.length > 2 ? 104 : 150, lineHeight: 1, color: shown ? "#d6d2c6" : "#ebe8df", transition: "color .2s" }}>{card.ko}</div>
      <Box x={54} y={625} w={312} h={2} r={1} bg={C.line} />
      <canvas ref={cv} style={{ position: "absolute", left: 24, top: 338, width: 372, height: 436, touchAction: "none" }} />
      <Button x={24} y={829} kind="accent" label={drawn ? "Check" : "Show answer"} onClick={() => (drawn ? onDone() : setShown(true))} />
    </Screen>
  );
}

function Done({ again }) {
  return (
    <Screen bg={C.yellow}>
      <CloseBtn href="/flashcards" y={TOP - 6} bg="#ffffff" />
      <T x={24} y={160} font="serif" size={64} color={C.plum} style={{ lineHeight: "64px" }}>{"12 cards,\ndone."}</T>
      <T x={26} y={306} w={370} font="dm" size={15} color={C.plum}>Café order deck  ·  6 min  ·  2 cards came back once</T>
      {[[24, C.paper, String(TOTAL - again), "got it", C.plum, C.plum], [216, C.plum, String(again), "needed again", C.yellow, C.paper]].map(([x, bg, n, l, nc, lc]) => (
        <div key={l} className="rise" style={{ position: "absolute", left: x, top: 402, width: 180, height: 150 }}>
          <Svg w={180} h={150} d={DONE_BUBBLE} fill={bg} />
          <T x={16} y={18} font="serif" size={48} color={nc}>{n}</T>
          <T x={22} y={76} font="dm" size={13} weight={500} color={lc}>{l}</T>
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
    phase === "reveal" ? <Reveal card={card} onGot={nextCard} onAgain={() => { setAgain((a) => a + 1); nextCard(); }} /> :
    phase === "write" ? <Write card={card} onDone={nextCard} /> :
    <Done again={Math.max(again, 0)} />;
  return <div key={phase + i} className="fade">{view}</div>;
}
