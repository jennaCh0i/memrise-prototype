"use client";
import { type } from "@/lib/type";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Screen, Box, T, Photo, Button } from "@/components/ui";
import { Svg } from "@/components/Shapes";
import { LESSON_LIST, DECKS, lessonHref, sceneHref } from "@/lib/content";

// Shared pieces for every lesson scene (same visual language as Scene 2 · Order a drink).
export const PLUM = "#430b27", PAPER = "#fefff8", YELLOW = "#ffcf00";
export const curve = (h) =>
  `M420 ${h - 5.6}C420 ${h - 2.96} 420 ${h - 1.64} 419.18 ${h - 0.82}C418.36 ${h} 417.04 ${h} 414.4 ${h}H5.6C2.96 ${h} 1.64 ${h} 0.82 ${h - 0.82}C0 ${h - 1.64} 0 ${h - 2.96} 0 ${h - 5.6}V0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 0 364.532 0C367.419 0 370.279 0.0278 373.11 0.0977L373.333 0H420Z`;
const WAVE = [10, 18, 30, 22, 40, 28, 14, 34, 46, 30, 20, 38, 24, 12, 28, 42, 26, 16, 32, 22, 12, 8, 14, 10, 6];

// Korean voice (the phone's built-in speech)
export function say(text, rate = 0.8) {
  try {
    const s = window.speechSynthesis; if (!s || !text) return;
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR"; u.rate = rate;
    const v = s.getVoices().find((x) => x.lang && x.lang.startsWith("ko")); if (v) u.voice = v;
    s.speak(u);
  } catch (e) {}
}

export function Back({ onClick, color = "#444444" }) {
  return (
    <button onClick={onClick} style={{ position: "absolute", left: 24, top: 96, height: 26, display: "flex", alignItems: "center", gap: 12, color }}>
      <T font="dm" size={20} lh={26} color={color}>←</T><T font="dm" size={15} lh={20} color={color}>back</T>
    </button>
  );
}
export function LessonHero({ lesson, h = 720 }) {
  return lesson.src ? (
    <>
      <Photo x={-41} y={-123} w={516} h={774} src={lesson.src} />
      <Box x={0} y={0} w={420} h={h} style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.8) 100%)" }} />
    </>
  ) : (
    <Box x={0} y={0} w={420} h={h} style={{ background: `linear-gradient(180deg, ${lesson.grad[0]} 0%, ${lesson.grad[1]} 100%)` }} />
  );
}
const ListenIcon = ({ c = PLUM, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill={c}><path d="M9 1.5C4.9 1.5 1.5 4.7 1.5 8.8V10h2.2V8.8C3.7 5.9 6 3.6 9 3.6s5.3 2.3 5.3 5.2V10h2.2V8.8C16.5 4.7 13.1 1.5 9 1.5z" /><rect x="1.5" y="9.5" width="5.5" height="7.5" rx="2" /><rect x="11" y="9.5" width="5.5" height="7.5" rx="2" /></svg>
);
const SpeakIcon = ({ c = "#151515", size = 18 }) => (
  <svg width={size} height={size * 17 / 18} viewBox="0 0 18 17" fill={c}><rect x="0" y="0" width="18" height="13" rx="3" /><path d="M3 12h8l-6 5z" /></svg>
);
export function ModePill({ kind }) {
  const listen = kind === "listen";
  return (
    <div style={{ position: "absolute", left: 24, top: 136, height: 32, width: listen ? 112 : 104, borderRadius: 16, background: listen ? "#b1c2fa" : YELLOW, display: "flex", alignItems: "center", gap: 4, paddingLeft: 12 }}>
      {listen ? <ListenIcon /> : <SpeakIcon />}
      <T font="dm" size={11} weight={600} ls="0.08em" lh={14} color={PLUM}>{listen ? "LISTEN" : "SPEAK"}</T>
    </div>
  );
}
function Wave({ x, y, played, color = PLUM, rest = "#cacaca", step = 14, w = 6 }) {
  return WAVE.map((h, i) => (
    <div key={i} style={{ position: "absolute", left: x + i * step, top: y - h / 2, width: w, height: h, borderRadius: 3, background: i < played ? color : rest, transition: "background .12s" }} />
  ));
}
const words = (ko) => ko.split(" ");
const koSize = (ko) => (ko.length > 14 ? 28 : 40);

/* 1 · Listen — hear the line you're about to say */
function Listen({ L, s, next, back }) {
  const [played, setPlayed] = useState(0);
  const [rate, setRate] = useState(0.75);
  const timer = useRef(null);
  const play = () => {
    say(s.ko, rate);
    clearInterval(timer.current); setPlayed(0);
    let i = 0; timer.current = setInterval(() => { i += 1; setPlayed(i); if (i >= WAVE.length) clearInterval(timer.current); }, (40 + s.ko.length * 4) / rate);
  };
  useEffect(() => { const t = setTimeout(play, 500); return () => { clearTimeout(t); clearInterval(timer.current); }; }, []); // eslint-disable-line
  const ws = words(s.ko);
  const lit = Math.ceil((played / WAVE.length) * ws.length);
  return (
    <Screen bg={PAPER} top={L.top}>
      <LessonHero lesson={L} />
      <Svg x={0} y={291} w={420} h={474} d={curve(474)} fill={PAPER} />
      <Box x={0} y={760} w={420} h={152} bg={PAPER} />
      <Back onClick={back} color={L.src ? "#ffffff" : "#444444"} />
      <ModePill kind="listen" />
      <T x={24} y={190} w={372} font="dm" size={13} weight={500} color={L.src ? "#ffffff" : PLUM}>{`SCENE ${s.n} · ${s.title.toUpperCase()}`}</T>
      <div style={{ position: "absolute", left: 24, top: 228, height: 40, padding: "0 16px 0 14px", borderRadius: 20, background: PAPER, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 12, height: 12, borderRadius: 6, background: "#b1c2fa" }} />
        <T font="dm" size={13} weight={500} lh={17} color={PLUM}>{`how you'll say it to ${s.who}`}</T>
      </div>
      <Wave x={40} y={455} played={played} />
      <div style={{ position: "absolute", left: 24, top: 500, width: 372, fontFamily: "var(--ko)", ...type("ko", koSize(s.ko)) }}>
        {ws.map((w, i) => <span key={i} style={{ color: i < lit ? "#2a2a28" : "#cacaca", transition: "color .2s" }}>{w}{i < ws.length - 1 ? " " : ""}</span>)}
      </div>
      <T x={24} y={koSize(s.ko) === 40 ? 562 : 580} w={372} font="dm" size={17} color="#838383">{s.ro}</T>
      <T x={24} y={koSize(s.ko) === 40 ? 588 : 606} w={372} font="dm" size={17} color="#838383">{s.en}</T>
      <button aria-label="Replay" onClick={play} className="press" style={{ position: "absolute", left: 24, top: 676, width: 44, height: 44, borderRadius: 22, background: "#e4e4de", display: "grid", placeItems: "center", color: PLUM }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4.5h4.5" /></svg>
      </button>
      <button onClick={() => setRate((r) => (r === 0.75 ? 0.5 : r === 0.5 ? 1 : 0.75))} className="press" style={{ position: "absolute", left: 80, top: 676, width: 72, height: 44, borderRadius: 22, background: "#e4e4de", display: "grid", placeItems: "center" }}>
        <T font="dm" size={14} weight={500} lh={18} color="#2a2a28">{`${rate}×`}</T>
      </button>
      <Button x={24} y={818} kind="brand" label="Continue" onClick={next} />
    </Screen>
  );
}

/* 2 · Your turn — say it back (real speech recognition where the phone supports it) */
function Speak({ L, s, next, back }) {
  const ws = words(s.ko);
  const [lit, setLit] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const timers = useRef([]);
  const rec = useRef(null);
  const simulate = () => {
    timers.current = ws.map((_, n) => setTimeout(() => setLit(n + 1), 450 + (n + 1) * 500));
    timers.current.push(setTimeout(() => setListening(false), 600 + ws.length * 500));
  };
  const start = () => {
    if (listening) return;
    setListening(true); setLit(0); setHeard("");
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) return simulate();
    try {
      const r = new SR(); rec.current = r;
      r.lang = "ko-KR"; r.interimResults = true; r.maxAlternatives = 1;
      let got = false;
      r.onresult = (e) => {
        got = true;
        const t = Array.from(e.results).map((x) => x[0].transcript).join(" ");
        setHeard(t);
        setLit(Math.min(ws.length, Math.max(1, t.trim().split(/\s+/).length)));
      };
      r.onerror = () => { if (!got) simulate(); };
      r.onend = () => { if (got) { setLit(ws.length); setListening(false); } };
      r.start();
      timers.current.push(setTimeout(() => { try { r.stop(); } catch (e) {} }, 6000));
    } catch (e) { simulate(); }
  };
  useEffect(() => () => { timers.current.forEach(clearTimeout); try { rec.current && rec.current.abort(); } catch (e) {} }, []);
  const done = lit >= ws.length && !listening;
  return (
    <Screen bg={PAPER} top={L.top}>
      <LessonHero lesson={L} />
      <Svg x={0} y={291} w={420} h={474} d={curve(474)} fill={PLUM} />
      <Box x={0} y={600} w={420} h={312} bg={PLUM} />
      <Back onClick={back} color={L.src ? "#ffffff" : "#444444"} />
      <ModePill kind="speak" />
      <div style={{ position: "absolute", left: 24, top: 228, height: 40, padding: "0 16px 0 14px", borderRadius: 20, background: "rgba(67,11,39,.9)", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 12, height: 12, borderRadius: 6, background: YELLOW }} />
        <T font="dm" size={13} weight={500} lh={17} color={PAPER}>{done ? `${s.who}: 네!` : `${s.who} is waiting…`}</T>
      </div>
      <div style={{ position: "absolute", left: 24, top: 470, width: 372, fontFamily: "var(--ko)", ...type("ko", koSize(s.ko)) }}>
        {ws.map((w, i) => (
          <span key={i} style={{ color: i < lit ? YELLOW : PAPER, fontWeight: i < lit ? 700 : 400, opacity: i < Math.max(lit, 1) ? 1 : 0.5, transition: "all .2s" }}>{w}{i < ws.length - 1 ? " " : ""}</span>
        ))}
      </div>
      <T x={24} y={koSize(s.ko) === 40 ? 530 : 548} w={372} font="dm" size={15} color="rgba(254,255,248,.55)">{s.ro}</T>
      <T x={24} y={koSize(s.ko) === 40 ? 556 : 574} w={372} font="dm" size={17} color="rgba(254,255,248,.7)">{s.en}</T>
      {heard && <T x={24} y={612} w={372} font="ko" size={13} color={YELLOW}>{`heard: ${heard}`}</T>}
      <Wave x={24} y={660} played={listening ? Math.round((lit / ws.length) * WAVE.length) : WAVE.length} color={YELLOW} rest="rgba(255,207,0,.35)" step={12} w={5} />
      <div className={listening ? "pulse" : ""} style={{ position: "absolute", left: 158, top: 708, width: 104, height: 104, borderRadius: 52, background: "rgba(255,207,0,.18)" }} />
      <button aria-label="Speak" onClick={start} style={{ position: "absolute", left: 170, top: 720, width: 80, height: 80, borderRadius: 40, background: YELLOW, display: "grid", placeItems: "center" }}>
        <SpeakIcon size={36} />
      </button>
      <T x={0} y={820} w={420} align="center" font="dm" size={13} color="rgba(254,255,248,.6)">{listening ? "listening…" : done ? "nice — that's it" : "tap and say it"}</T>
      {done ? <Button x={24} y={846} w={372} kind="accent" label="Continue" onClick={next} />
        : <button onClick={next} style={{ position: "absolute", left: 0, top: 852, width: 420, height: 30 }}><T w={420} align="center" font="dm" size={13} weight={500} color="rgba(254,255,248,.8)">can’t talk right now? skip</T></button>}
    </Screen>
  );
}

/* 3 · Build the line — tap the words in order */
function Build({ L, s, next, back }) {
  const answer = words(s.ko);
  const bank = useMemo(() => {
    const b = answer.map((w, i) => ({ w, i }));
    for (let k = b.length - 1; k > 0; k--) { const j = (k * 7 + 3) % (k + 1); [b[k], b[j]] = [b[j], b[k]]; }
    if (b.every((x, k) => x.i === k) && b.length > 1) b.reverse();
    return b;
  }, [s.ko]); // eslint-disable-line
  const [placed, setPlaced] = useState([]);
  const [wrong, setWrong] = useState(false);
  const put = (t) => { if (!placed.includes(t.i)) { setPlaced([...placed, t.i]); setWrong(false); } };
  const take = (k) => { setPlaced(placed.filter((_, j) => j !== k)); setWrong(false); };
  const check = () => {
    if (placed.map((i) => answer[i]).join(" ") === s.ko) { say(s.ko, 0.8); setTimeout(next, 900); } else setWrong(true);
  };
  return (
    <Screen bg={PAPER} top={L.top}>
      <LessonHero lesson={L} />
      <Svg x={0} y={202} w={420} h={570} d={curve(570)} fill={PAPER} />
      <Box x={0} y={760} w={420} h={152} bg={PAPER} />
      <Back onClick={back} color={L.src ? "#ffffff" : "#444444"} />
      <T x={24} y={340} font="serif" size={36} lh={44} color="#1f1d1c">Put it in order</T>
      <T x={24} y={395} w={372} font="serif" size={17} color="#8a857e" italic>{`“${s.en}”`}</T>
      <div className={wrong ? "shake" : ""} style={{ position: "absolute", left: 24, top: 440, width: 372, minHeight: 104, borderRadius: 16, background: "#f3f4ef", padding: 10, display: "flex", flexWrap: "wrap", gap: 8, alignContent: "flex-start" }}>
        {placed.map((i, k) => (
          <button key={k} onClick={() => take(k)} className="press" style={{ height: 40, padding: "0 14px", borderRadius: 12, background: PLUM }}>
            <T font="ko" size={17} weight={500} color={PAPER}>{answer[i]}</T>
          </button>
        ))}
      </div>
      <T x={32} y={556} font="dm" size={12} weight={500} color={wrong ? "#ef6b4d" : "#8a857e"}>{wrong ? "Not quite — tap a word to take it back" : `${placed.length} of ${answer.length}`}</T>
      <div style={{ position: "absolute", left: 24, top: 590, width: 372, display: "flex", flexWrap: "wrap", gap: 10 }}>
        {bank.map((t) => {
          const gone = placed.includes(t.i);
          return (
            <button key={t.i} onClick={() => put(t)} disabled={gone} className="press"
              style={{ height: 48, padding: "0 16px", borderRadius: 12, background: gone ? "#f3f4ef" : YELLOW, transition: "background .15s" }}>
              <T font="ko" size={20} weight={500} color={gone ? "#cacaca" : "#1f1d1c"}>{t.w}</T>
            </button>
          );
        })}
      </div>
      <Button x={24} y={818} kind="brand" label="Check" onClick={check} disabled={placed.length < answer.length} />
    </Screen>
  );
}

/* 4 · Respond — they say their line, you pick your answer */
function Respond({ L, s, next, back }) {
  const opts = useMemo(() => {
    const others = LESSON_LIST.flatMap((l) => l.scenes).filter((x) => x.ko && x.ko !== s.ko);
    const a = others[(s.ko.length * 3) % others.length], b = others[(s.ko.length * 7 + 5) % others.length];
    const list = [s, a, b === a ? others[(s.ko.length + 1) % others.length] : b];
    const r = s.ko.length % 3; return [...list.slice(r), ...list.slice(0, r)];
  }, [s]); // eslint-disable-line
  const [sel, setSel] = useState(null);
  const [wrong, setWrong] = useState(false);
  useEffect(() => { const t = setTimeout(() => say(s.them, 0.8), 500); return () => clearTimeout(t); }, [s.them]);
  return (
    <Screen bg={PAPER} top={L.top}>
      <LessonHero lesson={L} />
      <Svg x={0} y={200} w={420} h={550} d={curve(550)} fill={PAPER} />
      <Box x={0} y={740} w={420} h={172} bg={PAPER} />
      <Back onClick={back} color={L.src ? "#ffffff" : "#444444"} />
      <T x={21} y={217} font="dm" size={15} lh={20} color="#393939">your move</T>
      <T x={24} y={340} font="serif" size={36} lh={44} color="#1f1d1c">What do you answer?</T>
      <button onClick={() => say(s.them, 0.8)} style={{ position: "absolute", left: 24, top: 404, width: 372, textAlign: "left" }}>
        <T w={372} font="ko" size={28} color="#1f1d1c">{`${s.them} 🔈`}</T>
      </button>
      <T x={26} y={448} font="dm" size={15} lh={20} color="#8a857e">{`${s.who} says`}</T>
      {opts.map((o, i) => {
        const on = i === sel;
        return (
          <button key={o.ko} onClick={() => { setSel(i); setWrong(false); say(o.ko, 0.85); }}
            style={{ position: "absolute", left: 24, top: 500 + i * 76, width: 372, height: 64, padding: 0, textAlign: "left" }}>
            <Box x={0} y={0} w={372} h={64} r={16} bg={on ? PLUM : "#ffffff"} style={{ transition: "background .15s" }} />
            <T x={20} y={10} w={340} font="ko" size={17} weight={500} lh={20} color={on ? PAPER : "#1f1d1c"} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{o.ko}</T>
            <T x={20} y={36} w={340} font="serif" size={14} lh={14} color={on ? "#d9c6cf" : "#8a857e"} italic>{o.en}</T>
          </button>
        );
      })}
      {wrong && <T x={24} y={736} w={372} align="center" font="dm" size={13} lh={18} color="#ef6b4d">{`Hmm — that wouldn't fit here. Try “${s.en}”`}</T>}
      <Button x={24} y={818} kind="brand" label="Answer out loud" disabled={sel === null}
        onClick={() => { if (opts[sel] === s) { say(s.ko, 0.85); setTimeout(next, 900); } else setWrong(true); }} />
    </Screen>
  );
}

/* 5 · Scene done */
function Done({ L, s }) {
  const nextScene = L.scenes.find((x) => x.n === s.n + 1);
  const deck = Object.entries(DECKS).find(([, d]) => d.lesson === L.slug);
  const deckHref = L.slug === "coffee-order" ? "/flashcards/coffee-order" : deck ? `/flashcards/${deck[0]}` : "/flashcards/review";
  return (
    <Screen bg={YELLOW}>
      <Link href={lessonHref(L)}><T x={359} y={96} font="dm" size={14} weight={500} lh={18} color={PLUM}>Close</T></Link>
      <svg className="rise" width="34" height="40" viewBox="0 0 34 40" style={{ position: "absolute", left: 193, top: 252 }}>
        <path d="M17 0C22.4255 8 34 14.5455 34 26.1818C34 34.1818 26.4043 40 17 40C7.59575 40 0 34.1818 0 26.1818C0 18.9091 5.06383 14.9091 7.95745 10.9091C9.40426 16 11.9362 18.1818 14.1064 18.9091C13.383 12 14.1064 5.45455 17 0Z" fill="#EC4E32" />
        <path d="M17 40C11.9362 40 8.68085 36.3636 8.68085 32C8.68085 26.9091 13.0213 24.3636 15.5532 20.3636C17.3617 24.7273 25.3191 26.9091 25.3191 32C25.3191 36.3636 22.0638 40 17 40Z" fill="#F3F4EF" />
      </svg>
      <T x={29} y={314} w={362} align="center" font="dm" size={12} weight={600} ls="0.06em" color={PLUM}>{`SCENE ${s.n} OF ${L.scenes.length} · ${L.name.toUpperCase()}`}</T>
      <T x={29} y={344} w={362} align="center" font="serif" size={41} lh="92%" color={PLUM}>{"Nice.\nYou can say it."}</T>
      <button onClick={() => say(s.ko, 0.8)} style={{ position: "absolute", left: 24, top: 470, width: 372, textAlign: "center" }}>
        <T w={372} align="center" font="ko" size={24} weight={500} color={PLUM}>{`${s.ko} 🔈`}</T>
        <T w={372} align="center" font="dm" size={15} color={PLUM} style={{ opacity: .7, marginTop: 6 }}>{s.en}</T>
      </button>
      <Button x={24} y={746} kind="light" label="Practice in flash cards" href={deckHref} />
      <Button x={24} y={818} kind="brand" label={nextScene ? `Next scene: ${nextScene.title.replace(/[“”]/g, "")}` : "Back to the lesson"}
        href={nextScene ? sceneHref(L, nextScene.n) : lessonHref(L)} />
    </Screen>
  );
}

export function ScenePlayer({ lesson: L, n }) {
  const router = useRouter();
  const s = L && L.scenes.find((x) => x.n === n);
  const [step, setStep] = useState(0);
  useEffect(() => { const q = parseInt(new URLSearchParams(window.location.search).get("step"), 10); if (q >= 0 && q <= 4) setStep(q); }, []);
  if (!s) return <NotFound />;
  const next = () => setStep((x) => x + 1);
  const back = () => (step === 0 ? router.push(lessonHref(L)) : setStep((x) => x - 1));
  const Steps = [Listen, Speak, Build, Respond, Done];
  const Step = Steps[step];
  return <div key={`${n}-${step}`} className="fade"><Step L={L} s={s} next={next} back={back} /></div>;
}

export function NotFound() {
  return (
    <Screen bg="#f3f4ef">
      <T x={24} y={300} w={372} align="center" font="serif" size={34} color={PLUM}>Can’t find that one</T>
      <Button x={24} y={818} kind="brand" label="Back to lessons" href="/" />
    </Screen>
  );
}
