"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui";

// "Pair up" → asks Mina → she accepts → join the room together.
export default function PairUp() {
  const [st, setSt] = useState("idle"); // idle | asking | ready
  useEffect(() => { if (st !== "asking") return; const t = setTimeout(() => setSt("ready"), 1600); return () => clearTimeout(t); }, [st]);
  if (st === "ready") return <Button x={268} y={757} small kind="accent" label="Mina’s in →" href="/community/live" />;
  return <Button x={295} y={757} small kind="brand" label={st === "asking" ? "Asking…" : "Pair up"} onClick={() => setSt("asking")} style={st === "asking" ? { opacity: .7 } : undefined} />;
}
