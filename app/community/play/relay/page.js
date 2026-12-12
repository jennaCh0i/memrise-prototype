"use client";
// Community / Play · 끝말잇기 word relay — the same game as the iPhone app (WordRelayView.swift).
// Start your word with the last syllable of Mina's. The chain grows as a chat between you and Mina.
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { say } from "@/components/scene";
import { N, dm, serif, ko, Bubble, NativePage, Pill, PLAYERS, PlayerPhoto, Num } from "@/components/native";

const r = (korean, english, points, choices) => ({ word: { korean, english }, points, choices: choices.map(([k, e]) => ({ korean: k, english: e })) });
// Every answer ends in the syllable Mina's next word starts with.
const ROUNDS = [
  r("기차", "train", 2, [["버스", "bus"], ["차표", "ticket"], ["지하철", "subway"]]),
  r("표지판", "sign", 3, [["우유", "milk"], ["택시", "taxi"], ["판다", "panda"]]),
  r("다리", "bridge", 2, [["리본", "ribbon"], ["공항", "airport"], ["커피", "coffee"]]),
  r("본점", "main store", 3, [["사과", "apple"], ["점심", "lunch"], ["시장", "market"]]),
  r("심장", "heart", 2, [["장미", "rose"], ["구름", "cloud"], ["학교", "school"]]),
  r("미소", "smile", 2, [["나무", "tree"], ["가방", "bag"], ["소금", "salt"]]),
];
const lastSyl = (w) => w[w.length - 1];
const fits = (round, c) => c.korean.startsWith(lastSyl(round.word.korean));

export default function WordRelay() {
  const router = useRouter();
  const [round, setRound] = useState(0);
  const [chain, setChain] = useState([]);
  const [mine, setMine] = useState(0);
  const [minas, setMinas] = useState(0);
  const [wrong, setWrong] = useState(null);
  const [right, setRight] = useState(null);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [shakes, setShakes] = useState(0);
  const [game, setGame] = useState(0);
  const gameRef = useRef(0);
  const scroller = useRef(null);

  const minaSays = (rd) => {
    setChain((c) => [...c, { key: `${rd.word.korean}-m-${c.length}`, ...rd.word, mine: false }]);
    setMinas((m) => m + rd.points); setTyping(false);
    say(rd.word.korean);
  };
  useEffect(() => { // Mina opens each game
    gameRef.current = game;
    const t = setTimeout(() => minaSays(ROUNDS[0]), 350);
    return () => clearTimeout(t);
  }, [game]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the newest word in view.
  useEffect(() => {
    const el = scroller.current; if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    const t = setTimeout(() => el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }), 450);
    return () => clearTimeout(t);
  }, [chain.length, typing, done]);

  const tap = (choice) => {
    if (right || typing || done || !chain.length) return;
    const rd = ROUNDS[round];
    if (!fits(rd, choice)) { setWrong(choice); setMine((m) => Math.max(0, m - 1)); setShakes((s) => s + 1); return; }
    say(choice.korean);
    setWrong(null); setRight(choice); setMine((m) => m + 3);
    setChain((c) => [...c, { key: `${choice.korean}-y-${c.length}`, ...choice, mine: true }]);
    const g = gameRef.current;
    setTimeout(() => {
      if (g !== gameRef.current) return;
      if (round + 1 >= ROUNDS.length) { setDone(true); return; }
      setTyping(true);
      setTimeout(() => {
        if (g !== gameRef.current) return;
        setRound(round + 1); setRight(null);
        minaSays(ROUNDS[round + 1]);
      }, 1100);
    }, 800);
  };

  const again = () => { setRound(0); setChain([]); setMine(0); setMinas(0); setWrong(null); setRight(null); setTyping(false); setDone(false); setGame((g) => g + 1); };

  const rd = ROUNDS[round];
  const syl = lastSyl(rd.word.korean);
  const sheet = { background: N.paper, borderRadius: "32px 32px 0 0", padding: "20px 22px 12px", marginBottom: -30, paddingBottom: 42, flex: "none" };
  return (
    <NativePage title="word relay" back="/community/play">
      {/* score */}
      <div style={{ margin: "14px 22px 0", minHeight: 56, borderRadius: 999, background: N.paper, display: "flex", alignItems: "center", gap: 10, padding: "0 10px", color: N.plum, flex: "none" }}>
        <PlayerPhoto p={PLAYERS.mina} size={36} />
        <span style={dm(15, 500)}>mina</span><Num n={minas} size={28} style={{ marginTop: -3 }} />
        <span style={{ flex: 1 }} />
        <span aria-label={`Round ${round + 1} of ${ROUNDS.length}`} style={{ display: "flex", gap: 5 }}>
          {ROUNDS.map((_, i) => {
            const now = i === round && !done;
            return <span key={i} style={{ height: 6, width: now ? 16 : 6, borderRadius: 3, background: i < round || done ? N.plum : now ? N.yellow : N.khaki, transition: "width .4s cubic-bezier(.34,1.28,.64,1), background .3s ease" }} />;
          })}
        </span>
        <span style={{ flex: 1 }} />
        <Num n={mine} size={28} style={{ marginTop: -3 }} /><span style={dm(15, 500)}>you</span>
        <PlayerPhoto p={PLAYERS.you} size={36} />
      </div>

      {/* the chain — older words fade out under the score */}
      <div ref={scroller} style={{ flex: 1, minHeight: 0, overflowY: "auto", scrollbarWidth: "none", padding: "24px 22px 12px", display: "flex", flexDirection: "column", gap: 10,
        maskImage: "linear-gradient(180deg, transparent, #000 28px)", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 28px)" }}>
        <span style={{ flex: 1 }} />
        {chain.map((l, i) => <ChainBubble key={l.key} link={l} first={i === 0} />)}
        {typing && (
          <Bubble aria-label="Mina is thinking" fill={N.yellow} corner={20} tail={14} className="n-pop" style={{ alignSelf: "flex-start", minWidth: 96, padding: "16px 22px 30px", transformOrigin: "0 100%" }}>
            <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
              {[0, 1, 2].map((i) => <span key={i} className="n-dot" style={{ width: 7, height: 7, borderRadius: 4, background: N.plum, animationDelay: `${i * 130}ms` }} />)}
            </div>
          </Bubble>
        )}
      </div>

      {done ? (
        <div className="n-sheet" style={sheet}>
          <Bubble fill={N.yellow} style={{ marginBottom: 6 }}>
            <div style={{ padding: "22px 0 56px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, color: N.plum }}>
              <div style={{ ...serif(38), whiteSpace: "nowrap" }}>{mine > minas ? "you win this one" : mine === minas ? "it’s a tie" : "so close"}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={dm(15)}>you</span><Num n={mine} size={44} />
                <span style={{ ...dm(15), marginLeft: 12 }}>mina</span><Num n={minas} size={44} />
              </div>
              <div style={dm(15)}>{chain.length} words in one chain</div>
            </div>
          </Bubble>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
            <Pill label="play again" onClick={again} />
            <Pill label="back to play" kind="secondary" onClick={() => router.push("/community/play")} />
          </div>
        </div>
      ) : (
        <div style={{ ...sheet, pointerEvents: right ? "none" : undefined }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <span key={round} className="n-pop" style={{ width: 72, height: 72, borderRadius: 22, background: N.lilac, color: N.plum, display: "grid", placeItems: "center", flex: "none", ...ko(40, 500) }}>{syl}</span>
            <div>
              <div style={{ ...dm(17, 500), color: N.plum }}>{wrong ? "not quite" : "your word starts with"}</div>
              <div style={{ ...dm(14), color: N.ash }}>{wrong ? `${wrong.korean} starts with ${wrong.korean[0]}, you need ${syl}` : `the last syllable of ${rd.word.korean}`}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {rd.choices.map((c) => {
              const isWrong = wrong?.korean === c.korean, isRight = right?.korean === c.korean;
              return (
                <button key={`${round}-${c.korean}-${isWrong ? shakes : 0}`} onClick={() => tap(c)} className={`press${isWrong ? " n-shake" : ""}`}
                  style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 60, padding: "0 20px", borderRadius: 22,
                    background: isRight ? N.yellow : isWrong ? N.tomatoDeep : N.pageBG, color: isWrong ? "#fff" : N.plum,
                    opacity: right && !isRight ? 0.4 : 1, transition: "background .15s ease, opacity .2s ease" }}>
                  <span style={ko(22, 500)}>{c.korean}</span>
                  <span style={{ flex: 1 }} />
                  <span style={{ ...dm(16), color: isRight ? N.plum : isWrong ? "#fff" : N.ash }}>{c.english}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </NativePage>
  );
}

// One word in the chain. The syllables that link to the words before and after are marked.
function ChainBubble({ link, first }) {
  const syl = [...link.korean];
  return (
    <Bubble aria-label={`${link.mine ? "You" : "Mina"}: ${link.korean}, ${link.english}`} fill={link.mine ? N.plum : N.yellow} corner={20} tail={14} flip={link.mine} className="n-pop"
      style={{ alignSelf: link.mine ? "flex-end" : "flex-start", minWidth: 116, padding: "10px 16px 24px", color: link.mine ? N.paper : N.plum, transformOrigin: link.mine ? "100% 100%" : "0 100%" }}>
      <div style={{ display: "flex", gap: 2 }}>
        {syl.map((s, i) => {
          const joins = (i === 0 && !first) || i === syl.length - 1;
          return <span key={i} style={{ ...ko(24, 500), padding: joins ? "0 5px" : 0, borderRadius: 9, background: joins ? (link.mine ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.6)") : undefined }}>{s}</span>;
        })}
      </div>
      <div style={{ ...dm(14), opacity: link.mine ? 0.85 : 1, marginTop: 3 }}>{link.english}</div>
    </Bubble>
  );
}
