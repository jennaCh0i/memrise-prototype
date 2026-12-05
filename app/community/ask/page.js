"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Screen, Box, T, Button } from "@/components/ui";
import { Bubble, Hairline, Toggle, C, TOP } from "@/components/kit";

// Community / 04 · Ask (week 10)
const O = 24;
const TAGS = ["Korean", "Café order", "Convenience store", "Subway"];
export default function Ask() {
  const router = useRouter();
  const [q, setQ] = useState("Is 포장 okay at a convenience store, or only cafés?");
  const [tags, setTags] = useState(["Korean", "Café order"]);
  const [native, setNative] = useState(true);
  const [anon, setAnon] = useState(false);
  const [posted, setPosted] = useState(false);
  const toggle = (t) => setTags((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
  return (
    <Screen bg={C.cream}>
      <Link href="/community" style={{ position: "absolute", left: 24, top: TOP }}><T font="dm" size={15} weight={500} color={C.grey2}>Cancel</T></Link>
      <T x={24} y={96 + O + 8} font="serif" size={34} color={C.ink2}>Ask the community</T>
      <Bubble x={24} y={152 + O + 8} w={372} bh={178} h={214} fill={C.paper}>
        <textarea value={q} onChange={(e) => setQ(e.target.value)} autoFocus aria-label="Your question"
          style={{ position: "absolute", left: 0, top: 0, width: 372, height: 170, padding: "20px 20px", background: "transparent", border: 0, resize: "none", fontFamily: "var(--serif), var(--ko)", fontSize: 24, lineHeight: "29px", letterSpacing: "-0.011em", color: C.ink2 }} />
      </Bubble>
      <T x={24} y={392 + O + 8} font="dm" size={13} weight={500} color={C.grey2}>Tag it</T>
      <div style={{ position: "absolute", left: 24, top: 418 + O + 8, width: 372, display: "flex", flexWrap: "wrap", gap: 8 }}>
        {TAGS.map((t) => {
          const on = tags.includes(t);
          return <button key={t} onClick={() => toggle(t)} style={{ height: 28, padding: "0 14px", borderRadius: 14, background: on ? C.plum : C.paper, fontFamily: "var(--dm)", fontSize: 12, fontWeight: 500, color: on ? C.paper : C.plum }}>{on ? t : `+ ${t}`}</button>;
        })}
      </div>
      <Hairline y={476 + O + 8} />
      <T x={24} y={494 + O + 8} font="dm" size={15} weight={500} color={C.ink2}>Native speakers answer first</T>
      <Toggle x={352} y={491 + O + 8} on={native} onChange={setNative} />
      <Hairline y={532 + O + 8} />
      <T x={24} y={550 + O + 8} font="dm" size={15} weight={500} color={C.ink2}>Post anonymously</T>
      <Toggle x={352} y={547 + O + 8} on={anon} onChange={setAnon} />
      <Link href="/community/question">
        <Box x={24} y={600 + O + 8} w={372} h={96} r={18} bg={C.warm} />
        <T x={40} y={614 + O + 8} font="dm" size={11} weight={600} ls="0.06em" color={C.plum}>ALREADY ASKED</T>
        <T x={40} y={636 + O + 8} w={340} font="ko" size={13} weight={500} color={C.plum}>“Do I say 포장 or 테이크아웃?” · 5 answers</T>
      </Link>
      <Button x={24} y={814} label={posted ? "Posted ✓" : "Post question"} disabled={!q.trim()} onClick={() => { setPosted(true); setTimeout(() => router.push("/community"), 700); }} />
    </Screen>
  );
}
