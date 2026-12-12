"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { type } from "@/lib/type";
import { Screen, T, Avatar, ME, WordStack, MenuRow, Button } from "@/components/ui";
import { Wordmark } from "@/components/Shapes";
import { NotFound, say } from "@/components/scene";
import { DECKS, lessonBySlug, lessonHref } from "@/lib/content";
import { LESSON_WORDS } from "@/lib/lessonWords";
import FlashLesson from "@/components/FlashLesson";

// Flash cards / deck — same layout as the coffee-order deck, for every unlocked deck.
export default function DeckPage() {
  const { slug } = useParams();
  // Lessons with a full word list open the flash card page from the iPhone app (stacked cards, swipe, list view).
  if (LESSON_WORDS[slug]) return <FlashLesson slug={slug} />;
  return <Deck slug={slug} />;
}

function Deck({ slug }) {
  const d = DECKS[slug];
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  if (!d) return <NotFound />;
  const L = lessonBySlug(d.lesson);
  const due = d.cards.filter((c) => c.due).length;
  const listY = 513 + (d.cards.length - 1) * 72;
  return (
    <Screen bg="#f7f6f2" nav="Flash cards" height={Math.max(1049, listY + 340)}>
      <Wordmark />
      <Link href="/profile" aria-label="Profile"><Avatar x={350.5} y={92.5} size={44} src={ME} /></Link>
      <Link href="/flashcards" style={{ position: "absolute", left: 26, top: 122 }}><T font="dm" size={13} weight={500} color="#6f6a64">←  all decks</T></Link>
      <T x={26} y={150} font="serif" size={44} lh={44}>{d.title}</T>
      <div style={{ position: "absolute", left: 26, top: 199, lineHeight: "30px", whiteSpace: "pre", color: "var(--plum)", fontFamily: "var(--serif)" }}>
        <span style={{ ...type("columba", 28) }}>{due}</span><span style={{ ...type("serif", 20) }}> </span><span style={{ ...type("serif", 20) }}>due today</span>
      </div>
      <WordStack x={24} y={244} color={d.color} ink={d.ink || "var(--plum)"} card={d.cards[i]} flipped={flipped} onFlip={() => { if (!flipped) say(d.cards[i].ko); setFlipped((f) => !f); }} />
      <T x={24} y={484} font="dm" size={13} lh={17} color="var(--ash)">{`In this deck · ${d.cards.length - 1} more words`}</T>
      {d.cards.slice(1).map((c, k) => (
        <MenuRow key={c.ko} x={24} y={513 + k * 72} word={c.ko} meaning={c.meaning} full={c.full} due={c.due}
          on={i === k + 1} onClick={() => { setI(i === k + 1 ? 0 : k + 1); setFlipped(false); }} />
      ))}
      <Button x={24} y={listY + 88} kind="brand" label={`Review ${due} due words`} href="/flashcards/review" />
      {L && <Button x={24} y={listY + 160} kind="light" label={`Open the ${L.name} lesson`} href={lessonHref(L)} />}
    </Screen>
  );
}
