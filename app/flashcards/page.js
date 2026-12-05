"use client";
import Link from "next/link";
import { Screen, Box, T, Avatar, ME, DeckBubble } from "@/components/ui";
import { Wordmark } from "@/components/Shapes";
import { useToast } from "@/components/LessonDetail";

// Tab / Flash cards — week 10 (420 × 1146): neutral due bar, 2-column bubbles, locked decks.
const DECKS = [
  { x: 22, y: 339, c: "#ffcf00", t: "coffee\norder", n: "8", href: "/flashcards/coffee-order" },
  { x: 214, y: 339, c: "#e1b3e3", t: "takeout", n: "6", href: "/flashcards/takeout" },
  { x: 22, y: 515, c: "#e1b3e3", t: "t-money", n: "5", href: "/flashcards/t-money" },
  { x: 215, y: 516, c: "#430b27", t: "airport", n: "4", ink: "#deded8", href: "/flashcards/airport" },
  { x: 22, y: 698, c: "#430b27", t: "pharmacy", n: "5", ink: "#deded8", href: "/flashcards/pharmacy" },
  { x: 218, y: 698, c: "#ffffff", locked: "dinner party", day: 10 },
  { x: 22, y: 874, c: "#ffffff", locked: "hair salon", day: 9 },
  { x: 218, y: 874, c: "#ffffff", locked: "phone plan", day: 8 },
];

export default function FlashCards() {
  const [toast, setToast] = useToast();
  return (
    <Screen bg="#f7f6f2" nav="Flash cards" height={1170}
      overlay={toast && <div style={{ position: "absolute", left: 0, top: 0, width: 420, height: 912, pointerEvents: "none" }}><div style={{ position: "absolute", left: 0, top: -24 }}>{toast}</div></div>}>
      <Wordmark />
      <Link href="/profile" aria-label="Profile"><Avatar x={350.5} y={92.5} size={44} src={ME} /></Link>
      <T x={26} y={150} font="serif" size={44} lh="56px" color="#2a2a28">flash cards</T>
      <Link href="/flashcards/review">
        <div style={{ position: "absolute", left: 22, top: 222, width: 376, height: 68, borderRadius: 34, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px 0 26px" }}>
          <T font="serif" size={26} lh="26px" color="#430b27" style={{ position: "static", marginTop: -2 }}>12 due today</T>
          <span style={{ width: 48, height: 48, borderRadius: 24, background: "#430b27", display: "grid", placeItems: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fefff8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </div>
      </Link>
      {DECKS.map((d, i) => (
        <div key={i}>
          <DeckBubble x={d.x} y={d.y} color={d.c} title={d.t} count={d.n} href={d.href} ink={d.ink} locked={!!d.locked} />
          {d.locked && <button aria-label={`${d.locked} deck, locked`} onClick={() => setToast(`The ${d.locked} deck unlocks after the day ${d.day} lesson`)}
            style={{ position: "absolute", left: d.x, top: d.y, width: 184, height: 164 }} />}
        </div>
      ))}
    </Screen>
  );
}
