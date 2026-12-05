"use client";
import { useState } from "react";
import { Screen, Box, T } from "@/components/ui";
import { BackBtn, Bubble, Hairline, C } from "@/components/kit";

// Community / 03 · Question (week 10)
const O = 24;
export default function Question() {
  const [likes, setLikes] = useState(24);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState("");
  const [mine, setMine] = useState([]);
  const [leo, setLeo] = useState(6);
  const [mic, setMic] = useState(false);
  const dictate = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { document.querySelector('input[aria-label="Your answer"]')?.focus(); return; }
    try { const r = new SR(); r.lang = "ko-KR"; r.onresult = (e) => setDraft((d) => (d ? d + " " : "") + e.results[0][0].transcript); r.onend = () => setMic(false); r.onerror = () => setMic(false); setMic(true); r.start(); } catch (e) { setMic(false); }
  };
  const send = () => { if (draft.trim()) { setMine((m) => [...m, draft.trim()]); setDraft(""); } };
  return (
    <Screen bg={C.cream} height={912 + mine.length * 80}
      overlay={
        <form onSubmit={(e) => { e.preventDefault(); send(); }} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: C.cream }}>
          <div style={{ position: "absolute", left: 24, top: 30, width: 300, height: 56, borderRadius: 28, background: C.soft, display: "flex", alignItems: "center", padding: "0 8px 0 20px" }}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add an answer…" aria-label="Your answer"
              style={{ flex: 1, minWidth: 0, fontFamily: "var(--dm), var(--ko)", fontSize: 15, color: C.ink2 }} />
            <button type="button" aria-label="Dictate" onClick={dictate} className={mic ? "pulse" : ""} style={{ width: 40, height: 40, borderRadius: 20, background: C.plum, display: "grid", placeItems: "center" }}>
              <svg width="16" height="20" viewBox="0 0 16 20" fill={C.paper}><rect x="4.5" y="0" width="7" height="12" rx="3.5" /><path d="M1.5 9a6.5 6.5 0 0 0 13 0" stroke={C.paper} strokeWidth="1.8" fill="none" /><rect x="7.1" y="15" width="1.8" height="4" /></svg>
            </button>
          </div>
          <button type="submit" aria-label="Send" style={{ position: "absolute", left: 336, top: 32, width: 52, height: 52, borderRadius: 26, background: C.plum, display: "grid", placeItems: "center" }}>
            <T font="dm" size={17} weight={500} color={C.paper}>↑</T>
          </button>
        </form>
      }>
      <BackBtn href="/community" />
      <Box x={24} y={100 + O + 8} w={32} h={32} r={16} bg="#f0eee8" />
      <T x={24} y={107 + O + 8} w={32} align="center" font="dm" size={12} weight={600} color={C.plum}>MN</T>
      <T x={66} y={108 + O + 8} font="dm" size={13} color={C.grey2}>Mina · Korean, day 30</T>
      <T x={24} y={144 + O + 8} w={372} font="serif" size={28} color={C.ink2}>How do I politely say no to more food at a family dinner?</T>
      {[["Korean", 24, 70], ["Family dinner", 102, 122], ["Polite 해요체", 233, 100]].map(([l, x, w]) => (
        <div key={l}><Box x={x} y={217 + O + 8} w={w} h={28} r={14} bg={C.warm} /><T x={x} y={223 + O + 8} w={w} align="center" font="dm" size={12} weight={500} color={C.plum}>{l}</T></div>
      ))}
      <T x={24} y={282 + O + 8} font="dm" size={13} weight={500} color={C.grey2}>{`${8 + mine.length} answers`}</T>
      <Bubble x={24} y={306 + O + 8} w={372} bh={200} h={236} fill={C.lilac}>
        <Box x={20} y={18} w={120} h={24} r={12} bg={C.plum} />
        <T x={20} y={23} w={120} align="center" font="dm" size={11} weight={600} ls="0.06em" color={C.paper}>NATIVE SPEAKER</T>
        <T x={152} y={22} font="dm" size={12} color={C.plum}>Jisoo · Seoul</T>
        <T x={20} y={54} font="ko" size={17} weight={500} color={C.plum}>배불러요, 정말 맛있었어요.</T>
        <T x={20} y={86} w={332} font="dm" size={13} color={C.plum}>“I’m full, it was really delicious.” Saying it was delicious first makes the no feel warm.</T>
        <button onClick={() => { setLiked(!liked); setLikes((n) => n + (liked ? -1 : 1)); }} style={{ position: "absolute", left: 20, top: 152 }}>
          <T font="dm" size={12} weight={500} color={C.plum}>{`${liked ? "♥" : "♡"} ${likes}`}</T>
        </button>
        <button onClick={() => setSaved(true)} style={{ position: "absolute", left: 76, top: 152 }}>
          <T font="dm" size={12} weight={500} color={C.plum}>{saved ? "·    Saved ✓" : "·    Save to pocket"}</T>
        </button>
      </Bubble>
      <Hairline y={566 + O + 8} />
      <Box x={24} y={582 + O + 8} w={28} h={28} r={14} bg={C.peri} />
      <T x={24} y={588 + O + 8} w={28} align="center" font="dm" size={11} weight={600} color={C.plum}>LO</T>
      <T x={62} y={588 + O + 8} font="dm" size={12} color={C.grey2}>Léa · French, day 12</T>
      <T x={24} y={620 + O + 8} w={372} font="dm" size={13} color={C.ink2}>My host mom laughed when I said 괜찮아요 — apparently it can sound like “it’s fine, I guess.”</T>
      <button onClick={() => setLeo((n) => (n === 6 ? 7 : 6))} style={{ position: "absolute", left: 24, top: 668 + O + 8 }}><T font="dm" size={12} weight={500} color={leo === 7 ? C.plum : C.grey2}>{`${leo === 7 ? "♥" : "♡"} ${leo}`}</T></button>
      <Hairline y={700 + O + 8} />
      {mine.map((m, k) => {
        const y = 716 + O + 8 + k * 80;
        return (
          <div key={k} className="rise">
            <Box x={24} y={y} w={28} h={28} r={14} bg={C.yellow} />
            <T x={24} y={y + 6} w={28} align="center" font="ko" size={12} weight={500} color={C.plum}>나</T>
            <T x={62} y={y + 6} font="dm" size={12} color={C.grey2}>You · Korean, day 13</T>
            <T x={24} y={y + 38} w={372} font="dm" size={13} color={C.ink2}>{m}</T>
          </div>
        );
      })}
    </Screen>
  );
}
