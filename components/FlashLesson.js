"use client";
// Flash card lesson — the same page as the iPhone app's native LessonView.swift.
// - Flashcards: the card sits in the middle with a stack of tilted cards behind it.
//   Tap (or space) to flip. Swipe right (→) = I know it. Swipe left (←) = repeat: it goes to the back of the deck.
// - List: every word in the lesson.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { LESSON_WORDS } from "@/lib/lessonWords";
import { NotFound } from "@/components/scene";
import { N, SPRING, SETTLE, dm, serif, ko, Bubble, NativePage, ArrowIcon, FlashcardsIcon, ListIcon, Num } from "@/components/native";

const SWIPE = 100;
const STACK = [ // depth → shift, tilt, scale (DeckCard in the Swift code)
  { x: 0, y: 0, r: 0, s: 1 }, { x: -6, y: 8, r: -4, s: 0.97 }, { x: 8, y: 14, r: 5, s: 0.94 }, { x: 8, y: 14, r: 5, s: 0.94 },
];

export default function FlashLesson({ slug }) {
  const L = LESSON_WORDS[slug];
  const words = useMemo(() => (L ? L.words.map((w, id) => ({ ...w, note: w.note || "", id })) : []), [L]);
  const [mode, setMode] = useState("cards");
  const [deck, setDeck] = useState([]);
  const [known, setKnown] = useState(() => new Set());
  const [repeats, setRepeats] = useState(0);
  const restart = () => { setDeck([...words.filter((w) => w.due), ...words.filter((w) => !w.due)].map((w) => w.id)); setKnown(new Set()); setRepeats(0); };
  useEffect(restart, [words]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!L) return <NotFound />;
  const due = words.filter((w) => w.due && !known.has(w.id)).length;

  return (
    <NativePage title="memrise" titleColor={N.charcoal} back="/flashcards">
      <div style={{ padding: "0 22px", flex: "none" }}>
        <h1 style={{ ...serif(44), color: N.charcoal, marginTop: 20, whiteSpace: "nowrap" }}>{L.title}</h1>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, color: N.plum, marginTop: 4 }}>
          <Num n={due} size={28} /><span style={serif(22)}>due today</span>
          <span style={{ ...dm(15), color: N.ash }}>· {words.length} words</span>
        </div>
        <Toggle mode={mode} setMode={setMode} />
      </div>
      <div key={mode} className="n-in" style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        {mode === "cards"
          ? <Deck words={words} deck={deck} setDeck={setDeck} known={known} setKnown={setKnown} repeats={repeats} setRepeats={setRepeats} restart={restart} />
          : <WordList words={words} known={known} />}
      </div>
    </NativePage>
  );
}

function Toggle({ mode, setMode }) {
  const refs = { cards: useRef(null), list: useRef(null) };
  const [pill, setPill] = useState(null);
  useLayoutEffect(() => {
    const el = refs[mode].current;
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const btn = (value, label, icon) => {
    const on = mode === value;
    return (
      <button ref={refs[value]} onClick={() => setMode(value)} aria-pressed={on}
        style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: 8, padding: "0 18px", minHeight: 40, borderRadius: 999, color: on ? "#fff" : N.ashDark, transition: "color .3s ease", ...dm(15, 500) }}>
        {icon}{label}
      </button>
    );
  };
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
      <div style={{ position: "relative", display: "flex", padding: 4, borderRadius: 999, background: N.khakiLight }}>
        {pill && <span aria-hidden="true" style={{ position: "absolute", top: 4, bottom: 4, left: pill.left, width: pill.width, borderRadius: 999, background: N.plum, transition: `left .36s ${SPRING}, width .36s ${SPRING}` }} />}
        {btn("cards", "Flashcards", <FlashcardsIcon />)}
        {btn("list", "List", <ListIcon />)}
      </div>
    </div>
  );
}

// ---------- the deck ----------
function Deck({ words, deck, setDeck, known, setKnown, repeats, setRepeats, restart }) {
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [flipped, setFlipped] = useState(false);
  const [flying, setFlying] = useState([]);
  const start = useRef(null);
  const total = words.length;

  const swipe = (right, vx = 0) => {
    const id = deck[0]; if (id === undefined) return;
    const fly = { key: `${id}-${Date.now()}`, id, x: drag.x, y: drag.y * 0.25, flipped, gone: false };
    setFlying((f) => [...f, fly]);
    setDrag({ x: 0, y: 0, active: false }); setFlipped(false);
    setDeck((d) => (right ? d.slice(1) : [...d.slice(1), d[0]]));
    if (right) setKnown((k) => new Set(k).add(id)); else setRepeats((r) => r + 1);
    const endX = (right ? 1 : -1) * Math.max(520, Math.abs(vx));
    requestAnimationFrame(() => requestAnimationFrame(() =>
      setFlying((f) => f.map((c) => (c.key === fly.key ? { ...c, x: endX, y: c.y + 30, gone: true } : c)))));
    setTimeout(() => setFlying((f) => f.filter((c) => c.key !== fly.key)), 600);
  };

  // Keyboard on desktop: ← repeat, → know it, space flips.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") swipe(true);
      else if (e.key === "ArrowLeft") swipe(false);
      else if (e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onDown = (e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false, last: [] }; };
  const onMove = (e) => {
    const s = start.current; if (!s) return;
    const el = e.currentTarget.parentElement, z = el.getBoundingClientRect().width / el.offsetWidth || 1; // the phone is zoomed to fit
    const dx = (e.clientX - s.x) / z, dy = (e.clientY - s.y) / z;
    if (!s.moved && Math.hypot(dx, dy) < 6) return;
    s.moved = true; s.last.push({ x: dx, t: performance.now() }); if (s.last.length > 5) s.last.shift();
    setDrag({ x: dx, y: dy, active: true });
  };
  const onUp = () => {
    const s = start.current; start.current = null; if (!s) return;
    if (!s.moved) { setFlipped((f) => !f); return; }
    const a = s.last[0], b = s.last[s.last.length - 1];
    const v = a && b && b.t > a.t ? ((b.x - a.x) / (b.t - a.t)) * 1000 : 0; // px per second
    const projected = drag.x + v * 0.25;
    if (drag.x > SWIPE || projected > SWIPE * 2.2) swipe(true, v);
    else if (drag.x < -SWIPE || projected < -SWIPE * 2.2) swipe(false, v);
    else setDrag({ x: 0, y: 0, active: false });
  };

  const progress = Math.max(-1, Math.min(1, drag.x / SWIPE));
  const empty = deck.length === 0 && flying.length === 0;
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 22px", minHeight: 0 }}>
      <span style={{ flex: 1, minHeight: 16 }} />
      <div style={{ position: "relative", height: 370, margin: "0 6px", flex: "none", perspective: 1100 }}>
        {empty && (
          <Bubble fill={N.plum} className="n-pop" style={{ position: "absolute", inset: 0 }}>
            <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: "0 28px 34px", textAlign: "center" }}>
              <div style={{ ...serif(44), color: "#fff" }}>all done</div>
              <div style={{ ...dm(16), color: "rgba(255,255,255,.8)" }}>{`You knew all ${total} words${repeats ? ` after ${repeats} repeats` : ""}.`}</div>
              <button className="press" onClick={restart} style={{ marginTop: 12, padding: "0 26px", minHeight: 48, borderRadius: 999, background: N.yellow, color: N.plum, ...dm(16, 600) }}>go again</button>
            </div>
          </Bubble>
        )}
        {deck.slice(0, 4).map((id, depth) => ({ id, depth })).reverse().map(({ id, depth }) => {
          const top = depth === 0;
          const st = STACK[depth];
          const t = top && drag.active
            ? `translate(${drag.x}px, ${drag.y * 0.25}px) rotate(${drag.x / 20}deg)`
            : `translate(${st.x}px, ${st.y}px) rotate(${st.r}deg) scale(${st.s})`;
          return (
            <div key={id} role={top ? "button" : undefined} tabIndex={top ? 0 : -1} aria-hidden={!top}
              aria-label={top ? (flipped ? `${words[id].english}. ${words[id].note}` : `${words[id].korean}, ${words[id].romanized}. Tap to flip.`) : undefined}
              onPointerDown={top ? onDown : undefined} onPointerMove={top ? onMove : undefined} onPointerUp={top ? onUp : undefined} onPointerCancel={top ? onUp : undefined}
              style={{ position: "absolute", inset: 0, zIndex: 10 - depth, transformOrigin: "50% 100%", transform: t, opacity: depth >= 3 ? 0 : 1,
                transition: top && drag.active ? "none" : `transform .5s ${SPRING}, opacity .3s ease`, touchAction: "none", cursor: top ? "grab" : "default", userSelect: "none" }}>
              <Card word={words[id]} depth={depth} flipped={top && flipped} />
              {top && <>
                <Stamp text="know it" bg={N.yellow} color={N.plum} style={{ left: 22, transform: "rotate(-8deg)", opacity: Math.max(progress, 0) }} />
                <Stamp text="repeat" bg={N.tomato} color="#fff" style={{ right: 22, transform: "rotate(8deg)", opacity: Math.max(-progress, 0) }} />
              </>}
            </div>
          );
        })}
        {flying.map((f) => (
          <div key={f.key} aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 20, pointerEvents: "none", transformOrigin: "50% 100%",
            transform: `translate(${f.x}px, ${f.y}px) rotate(${f.x / 20}deg)`, opacity: f.gone ? 0 : 1, transition: f.gone ? `transform .5s ${SETTLE}, opacity .5s ease .1s` : "none" }}>
            <Card word={words[f.id]} depth={0} flipped={f.flipped} />
          </div>
        ))}
      </div>
      <span style={{ flex: 1, minHeight: 16 }} />
      <div style={{ opacity: deck.length ? 1 : 0, transition: "opacity .2s ease", flex: "none" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="press" onClick={() => swipe(false)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 22px", minHeight: 48, borderRadius: 999, boxShadow: `inset 0 0 0 1.5px ${N.plum}40`, color: N.plum, ...dm(16, 500) }}>
            <ArrowIcon left />repeat
          </button>
          <span aria-label={`${known.size} of ${total} known`} style={{ ...dm(17, 500), color: N.ash, fontVariantNumeric: "tabular-nums" }}>{known.size} / {total}</span>
          <button className="press" onClick={() => swipe(true)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 22px", minHeight: 48, borderRadius: 999, background: N.plum, color: "#fff", ...dm(16, 500) }}>
            know it<ArrowIcon />
          </button>
        </div>
        <div style={{ ...dm(13), color: N.ash, textAlign: "center", marginTop: 14 }}>Swipe right if you know it, left to repeat</div>
      </div>
      <span style={{ flex: "0 1 12px" }} />
    </div>
  );
}

function Stamp({ text, bg, color, style }) {
  return <span style={{ position: "absolute", top: 22, padding: "8px 14px", borderRadius: 999, background: bg, color, whiteSpace: "nowrap", pointerEvents: "none", ...dm(19, 700), ...style }}>{text}</span>;
}

// One card. depth 0 = plum top card; 1–2 = the khaki layers behind it. The whole card turns to flip.
function Card({ word, depth, flipped }) {
  const top = depth === 0;
  const fill = top ? N.plum : depth === 1 ? N.khaki : N.khakiLight;
  const face = (hint, children, back) => (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", padding: "0 28px 34px", textAlign: "center",
      backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: back ? "rotateY(180deg)" : undefined, opacity: top ? 1 : 0, transition: "opacity .25s ease" }}>
      <span style={{ flex: 1 }} />{children}<span style={{ flex: 1 }} />
      <span style={{ ...dm(14), color: "rgba(255,255,255,.5)", paddingBottom: 24 }}>{hint}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${flipped ? 180 : 0}deg)`, transition: `transform .55s ${SPRING}` }}>
      <Bubble fill={fill} stroke={top ? undefined : "rgba(255,255,255,.7)"} shadow={top ? "drop-shadow(0 10px 16px rgba(0,0,0,.14))" : "drop-shadow(0 3px 6px rgba(0,0,0,.05))"} style={{ position: "absolute", inset: 0 }} />
      {face("tap to flip", <>
        <div style={{ ...ko(50), color: "#fff", overflowWrap: "anywhere" }}>{word.korean}</div>
        <div style={{ ...dm(17), color: "rgba(255,255,255,.65)", marginTop: 6 }}>{word.romanized}</div>
      </>)}
      {face("tap to flip back", <>
        <div style={{ ...serif(40), color: "#fff" }}>{word.english}</div>
        {word.note && <div style={{ ...dm(16), color: "rgba(255,255,255,.8)", marginTop: 10 }}>{word.note}</div>}
      </>, true)}
    </div>
  );
}

function WordList({ words, known }) {
  return (
    <div className="hscroll" style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "0 22px 40px", scrollbarWidth: "none" }}>
      <div style={{ ...dm(15), color: N.ash, padding: "22px 0 6px" }}>All {words.length} words</div>
      {words.map((w) => (
        <div key={w.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0", borderBottom: `1px solid ${N.khaki}` }}>
          <div style={{ width: 140, flex: "none" }}>
            <div style={{ ...ko(20), color: N.charcoal }}>{w.korean}</div>
            <div style={{ ...dm(13), color: N.ash }}>{w.romanized}</div>
          </div>
          <div style={{ ...dm(18), color: N.ash, flex: 1 }}>{w.english}</div>
          {known.has(w.id)
            ? <span style={{ ...dm(12, 500), color: N.plum, padding: "0 8px", height: 22, lineHeight: "22px", borderRadius: 999, background: "rgba(255,207,0,.6)" }}>known</span>
            : w.due && <span aria-label="due" style={{ width: 8, height: 8, borderRadius: 4, background: N.plum, flex: "none" }} />}
        </div>
      ))}
    </div>
  );
}
