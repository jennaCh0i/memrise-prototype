"use client";
// Community / Play · 메뉴 러시 menu rush — the same game as the iPhone app (MenuRushView.swift).
// See the English order, tap the Korean. 30 seconds, 8 orders, against three others.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { say } from "@/components/scene";
import { N, SPRING, dm, serif, ko, num, Bubble, NativePage, Pill, PLAYERS, PlayerPhoto, Num } from "@/components/native";

const ORDERS = [
  ["iced americano", "아아"], ["to go, please", "포장이요"], ["for here", "매장이요"], ["latte", "라떼"],
  ["hot americano", "따아"], ["size up", "사이즈 업"], ["sandwich", "샌드위치"], ["one more, please", "하나 더 주세요"],
].map(([english, korean]) => ({ english, korean }));
const LENGTH = 30;
// How many orders each of the others gets through in 30 seconds.
const RIVALS = [[PLAYERS.mina, 6], [PLAYERS.lea, 4], [PLAYERS.sam, 5]];
const options = (i) => {
  const w = ORDERS.map((o) => o.korean), n = w.length;
  const four = [w[i], w[(i + 3) % n], w[(i + 5) % n], w[(i + 6) % n]], t = i % 4;
  return [...four.slice(t), ...four.slice(0, t)];
};

export default function MenuRush() {
  const [stage, setStage] = useState("ready"); // ready | countdown | play | done
  const [count, setCount] = useState(3);
  const [seconds, setSeconds] = useState(LENGTH);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState([]);
  const [picked, setPicked] = useState(null);
  const [shakes, setShakes] = useState(0);

  // The clock. Changing stage (or leaving the page) cancels it.
  useEffect(() => {
    let live = true; const timers = [];
    const later = (ms, f) => timers.push(setTimeout(() => live && f(), ms));
    if (stage === "countdown") {
      later(800, () => setCount(2)); later(1600, () => setCount(1)); later(2400, () => setStage("play"));
    } else if (stage === "play") {
      const id = setInterval(() => setSeconds((s) => { if (s <= 1) { clearInterval(id); setStage("done"); return 0; } return s - 1; }), 1000);
      timers.push(id);
    }
    return () => { live = false; timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); };
  }, [stage]);

  const start = () => { setCount(3); setSeconds(LENGTH); setIndex(0); setCorrect(0); setMissed([]); setPicked(null); setStage("countdown"); };

  const tap = (word) => {
    if (stage !== "play" || picked) return;
    const order = ORDERS[index], right = word === order.korean;
    setPicked(word);
    if (right) { setCorrect((c) => c + 1); say(word, 1); } else { setMissed((m) => [...m, order]); setShakes((s) => s + 1); }
    // A miss stays a beat longer so you can read the answer.
    setTimeout(() => {
      setPicked(null);
      if (index + 1 < ORDERS.length) setIndex(index + 1); else setStage("done");
    }, right ? 450 : 1100);
  };

  const intro = stage === "ready" || stage === "countdown";
  return (
    <NativePage bg={intro ? N.lilac : N.pageBG} title={intro ? "" : "menu rush"} back="/community/play">
      <div key={stage} className="n-in" style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        {stage === "ready" && <Ready start={start} />}
        {stage === "countdown" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: 60, color: N.plum }}>
            <div key={count} className="n-count" style={{ ...num(180) }}>{count}</div>
            <div style={dm(17)}>get ready</div>
          </div>
        )}
        {stage === "play" && <Play {...{ seconds, index, correct, picked, shakes, tap }} />}
        {stage === "done" && <Results {...{ correct, missed, seconds, start }} />}
      </div>
    </NativePage>
  );
}

function Ready({ start }) {
  const fact = (n, label) => (
    <div style={{ flex: 1 }}><div style={num(44)}>{n}</div><div style={dm(14)}>{label}</div></div>
  );
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 24px 12px", color: N.plum }}>
      <div style={{ ...ko(20, 500), marginTop: 20 }}>메뉴 러시</div>
      <h1 style={{ ...serif(64), whiteSpace: "nowrap" }}>menu rush</h1>
      <p style={{ ...dm(17), lineHeight: 1.45, marginTop: 8 }}>see the english, tap the korean. serve every order before the others do.</p>
      <span style={{ flex: 1, minHeight: 16 }} />
      {/* One order and its answer, so the rules explain themselves. */}
      <div aria-label="Example: the customer wants water, tap 물." style={{ position: "relative", height: 156 }}>
        <Bubble fill={N.paper} corner={26} tail={26} style={{ position: "absolute", left: 0, top: 0, width: 220, height: 138, transform: "rotate(-3deg)" }}>
          <div style={{ padding: "0 24px 26px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={dm(13)}>the customer wants</div>
            <div style={serif(34)}>water</div>
          </div>
        </Bubble>
        <div style={{ position: "absolute", left: 196, top: 84, height: 64, padding: "0 34px", borderRadius: 22, background: N.yellow, display: "grid", placeItems: "center", transform: "rotate(4deg)", ...ko(24) }}>물</div>
      </div>
      <span style={{ flex: 1, minHeight: 16 }} />
      <div style={{ display: "flex" }}>{fact(LENGTH, "seconds")}{fact(ORDERS.length, "orders")}{fact(RIVALS.length + 1, "players")}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 20 }}>
        <div style={{ display: "flex" }}>
          {RIVALS.map(([p], i) => <span key={p.name} style={{ marginLeft: i ? -10 : 0 }}><PlayerPhoto p={p} size={36} ring={`0 0 0 2.5px ${N.lilac}`} /></span>)}
        </div>
        <span style={dm(15)}>mina, léa and sam are in</span>
      </div>
      <Pill label="start" onClick={start} style={{ marginTop: 24 }} />
    </div>
  );
}

function Play({ seconds, index, correct, picked, shakes, tap }) {
  const order = ORDERS[index];
  const gotIt = picked === order.korean, wrong = picked && !gotIt;
  const low = seconds <= 10;
  const scores = [[PLAYERS.you, correct], ...RIVALS.map(([p, final]) => [p, Math.floor((final * (LENGTH - seconds)) / LENGTH)])];
  const best = Math.max(...scores.map((s) => s[1]));
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 22px 12px", minHeight: 0 }}>
      {/* clock */}
      <div aria-label={`${seconds} seconds left, order ${index + 1} of ${ORDERS.length}`} style={{ marginTop: 14, color: N.plum }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <Num n={seconds} size={40} /><span style={{ ...dm(15), color: N.ash }}>seconds left</span>
          <span style={{ flex: 1 }} />
          <span style={{ ...dm(15), color: N.ash }}>order</span><Num n={index + 1} size={22} />
          <span style={{ ...dm(15), color: N.ash }}>of</span><span style={num(22)}>{ORDERS.length}</span>
        </div>
        <div style={{ height: 8, borderRadius: 4, background: N.khaki, marginTop: 8, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `max(8px, ${(seconds / LENGTH) * 100}%)`, borderRadius: 4, background: low ? N.tomato : N.plum, transition: "width 1s linear, background .3s ease" }} />
        </div>
      </div>
      {/* everyone's live score; whoever is ahead gets the yellow ring */}
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        {scores.map(([p, s]) => (
          <div key={p.name} aria-label={`${p.name}, ${s} correct`} style={{ flex: 1, minHeight: 48, borderRadius: 999, background: N.paper, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: N.plum }}>
            <PlayerPhoto p={p} size={32} ring={best > 0 && s === best ? `0 0 0 2.5px ${N.paper}, 0 0 0 5px ${N.yellow}` : undefined} />
            <Num n={s} size={22} style={{ marginTop: -2 }} />
          </div>
        ))}
      </div>
      <span style={{ flex: 1, minHeight: 12 }} />
      {/* the order, with the next ones waiting behind like the flash cards */}
      <div style={{ position: "relative", height: 230, flex: "none" }}>
        {index + 2 < ORDERS.length && <Bubble fill={N.khakiLight} style={{ position: "absolute", inset: 0, transform: "translate(8px,12px) rotate(5deg) scale(.94)" }} />}
        {index + 1 < ORDERS.length && <Bubble fill={N.khaki} style={{ position: "absolute", inset: 0, transform: "translate(-6px,8px) rotate(-4deg) scale(.97)" }} />}
        <div key={index} className="n-pop" style={{ position: "absolute", inset: 0 }}>
          <Bubble key={shakes} className={wrong ? "n-shake" : undefined} fill={gotIt ? N.yellow : N.plum} shadow="drop-shadow(0 8px 14px rgba(0,0,0,.12))" style={{ height: "100%" }}>
            <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, padding: "0 24px 30px", textAlign: "center", color: gotIt ? N.plum : N.paper, transition: "color .15s ease" }}>
              <div style={{ ...dm(15), opacity: 0.75 }}>{wrong ? "it was" : "the customer wants"}</div>
              <div style={serif(40)}>{order.english}</div>
              <div style={{ ...ko(22), opacity: picked ? 1 : 0, transition: "opacity .15s ease" }}>{order.korean}</div>
            </div>
          </Bubble>
        </div>
      </div>
      <span style={{ flex: 1, minHeight: 12 }} />
      <div key={index} className="n-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, pointerEvents: picked ? "none" : undefined }}>
        {options(index).map((w) => {
          const isAnswer = w === order.korean, isPicked = picked === w;
          return (
            <button key={w} onClick={() => tap(w)} className="press"
              style={{ minHeight: 88, padding: "0 10px", borderRadius: 24, display: "grid", placeItems: "center", textAlign: "center", ...ko(22), whiteSpace: "nowrap",
                background: picked && isAnswer ? N.yellow : isPicked ? N.tomato : N.paper, color: isPicked && !isAnswer ? "#fff" : N.plum,
                opacity: picked && !isAnswer && !isPicked ? 0.4 : 1, transition: "background .15s ease, opacity .15s ease" }}>{w}</button>
          );
        })}
      </div>
    </div>
  );
}

function Results({ correct, missed, seconds, start }) {
  const router = useRouter();
  const table = [[PLAYERS.you, correct], ...RIVALS].map((r, i) => [...r, i]).sort((a, b) => (b[1] - a[1]) || (a[2] - b[2]));
  const won = table[0][0] === PLAYERS.you;
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 22px 12px", minHeight: 0 }}>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", scrollbarWidth: "none", padding: "20px 0" }}>
        <h1 style={{ ...serif(48), color: N.plum, whiteSpace: "pre-line" }}>{won ? "you ordered\nfastest" : seconds === 0 ? "time’s up" : "orders up"}</h1>
        <p style={{ ...dm(16), color: N.ash, marginTop: 6 }}>{won ? "first place. mina wants a rematch." : `${table[0][0].name} took this one. go again?`}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 24 }}>
          {table.map(([p, s], place) => (
            <div key={p.name} className="n-in" style={{ animationDelay: `${place * 70}ms`, display: "flex", alignItems: "center", gap: 14, minHeight: 68, padding: "0 18px", borderRadius: 24, background: p === PLAYERS.you ? N.yellow : N.paper, color: N.plum }}>
              <span style={{ ...num(24), width: 20, marginTop: -2 }}>{place + 1}</span>
              <PlayerPhoto p={p} size={40} />
              <span style={dm(17, 500)}>{p.name}</span>
              <span style={{ flex: 1 }} />
              <span style={{ display: "flex", alignItems: "baseline", gap: 5 }}><span style={num(28)}>{s}</span><span style={dm(14)}>of</span><span style={num(18)}>{ORDERS.length}</span></span>
            </div>
          ))}
        </div>
        {missed.length > 0 && <>
          <div style={{ ...dm(15), color: N.ash, marginTop: 24, marginBottom: 4 }}>worth another look</div>
          {missed.map((o) => (
            <div key={o.korean} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${N.khaki}` }}>
              <span style={{ ...ko(20), color: N.charcoal }}>{o.korean}</span><span style={{ ...dm(16), color: N.ash }}>{o.english}</span>
            </div>
          ))}
        </>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 8 }}>
        <Pill label="rematch" onClick={start} />
        <Pill label="back to play" kind="secondary" onClick={() => router.push("/community/play")} />
      </div>
    </div>
  );
}
