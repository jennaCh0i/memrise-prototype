"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Screen, Box, T, Button } from "@/components/ui";
import { Svg } from "@/components/Shapes";
import { LessonHero, NotFound } from "@/components/scene";
import { sceneHref } from "@/lib/content";

// Lesson / Situation detail — the same layout as the coffee-order frame, for every lesson.
const DETAIL_CURVE = "M420 602.4C420 605.04 420 606.36 419.18 607.18C418.36 608 417.04 608 414.4 608H5.59961C2.96002 608 1.64037 608 0.820312 607.18C0.000249401 606.36 1.75362e-09 605.04 0 602.4V0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 9.49504e-05 364.532 0C367.419 1.116e-05 370.279 0.0277732 373.11 0.0976562L373.333 0H420V602.4Z";
export const LOCK = "M7.2 9.6V7.6C7.2 4.95 9.35 2.8 12 2.8C14.65 2.8 16.8 4.95 16.8 7.6V9.6C18.75 9.75 20 10.9 20 13.6V16.8C20 20.1 18.9 21.2 15.6 21.2H8.4C5.1 21.2 4 20.1 4 16.8V13.6C4 10.9 5.25 9.75 7.2 9.6ZM9.4 9.56H14.6V7.6C14.6 6.16 13.44 5 12 5C10.56 5 9.4 6.16 9.4 7.6V9.56ZM12 13.2C11.12 13.2 10.4 13.92 10.4 14.8C10.4 15.4 10.73 15.92 11.2 16.2V17.4C11.2 17.84 11.56 18.2 12 18.2C12.44 18.2 12.8 17.84 12.8 17.4V16.2C13.27 15.92 13.6 15.4 13.6 14.8C13.6 13.92 12.88 13.2 12 13.2Z";
const COLORS = ["#b1c2fa", "#e1b3e3", "#ffcf00", "#ef6b4d", "#b1c2fa"];

export function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);
  const view = toast && (
    <div className="rise" role="status" style={{ position: "absolute", left: 24, top: 744, width: 372, background: "var(--plum)", color: "var(--paper)", borderRadius: 16, padding: "12px 16px", zIndex: 5 }}>
      <T w={340} font="dm" size={15} weight={500} color="var(--paper)">{toast}</T>
    </div>
  );
  return [view, setToast];
}

// status of scene n in lesson L: done | today | next | preview | locked
export function sceneStatus(L, n) {
  if (L.status === "done") return "done";
  if (L.status === "upcoming") return n === 1 ? "preview" : "locked";
  return n === 1 ? "done" : n === 2 ? "today" : n === 3 ? "next" : "locked";
}

export default function LessonDetail({ lesson: L, back = "/" }) {
  const router = useRouter();
  const [toast, setToast] = useToast();
  if (!L) return <NotFound />;
  const open = (n) => {
    const st = sceneStatus(L, n);
    if (st === "locked") setToast(L.status === "upcoming" ? `Unlocks on day ${L.day} — preview scene 1 now` : "Finish the scene before it first");
    else router.push(sceneHref(L, n));
  };
  const cta = L.status === "done" ? ["Replay scene 1", 1] : L.status === "upcoming" ? ["Preview scene 1", 1] : ["Start scene 2", 2];
  const sub = `${L.scenes.length} scenes · about 6 min each · ${L.status === "done" ? "done ✓" : L.status === "upcoming" ? `day ${L.day}` : "today"}`;
  return (
    <Screen bg="#f3f4ef" top={L.top}>
      <LessonHero lesson={L} h={606} />
      <Svg x={0} y={321} w={420} h={608} d={DETAIL_CURVE} fill="#F3F4EF" />
      <button onClick={() => router.push(back)} style={{ position: "absolute", left: 24, top: 96 }}><T font="dm" size={15} lh={20} color="var(--paper)">←  back</T></button>
      <T x={24} y={L.name.length > 15 ? 150 : 212} w={372} font="serif" size={48} lh={61} ls="-0.01em" color="#ffffff">{L.name.length > 15 ? L.title : L.name}</T>
      <T x={24} y={278} font="dm" size={13} weight={500} lh={17} color="#ffffff">{sub}</T>

      {L.scenes.map((s, i) => {
        const y = 448 + i * 66, st = sceneStatus(L, s.n), locked = st === "locked", hot = st === "today" || st === "preview";
        return (
          <button key={s.n} onClick={() => open(s.n)} style={{ position: "absolute", left: 24, top: y, width: 372, height: 56, padding: 0, textAlign: "left" }}>
            <Box x={0} y={0} w={372} h={56} r={16} bg={hot ? "#fefff8" : "#f3f4ef"} />
            <Box x={14} y={14} w={6} h={28} r={3} bg={COLORS[i]} />
            <T x={34} y={17} font="serif" size={18} lh={22} color="#8a857e">{String(s.n)}</T>
            <T x={58} y={15} w={250} font="dm" size={17} lh={23} color={locked ? "#8a857e" : "#1f1d1c"} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.title}</T>
            {locked ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#8a857e" style={{ position: "absolute", left: 338, top: 19 }} aria-label="locked"><path fillRule="evenodd" d={LOCK} /></svg>
            ) : (
              <T x={292} y={20} w={64} font="dm" size={12} weight={500} lh={16} align="right" color={hot ? "var(--plum)" : "#8a857e"}>{st}</T>
            )}
          </button>
        );
      })}
      <T x={24} y={782} w={372} font="dm" size={12} lh={16} align="center" color="#8a857e">Listen → say it → build it → answer → ready</T>
      {toast}
      <Button x={24} y={814} label={cta[0]} onClick={() => router.push(sceneHref(L, cta[1]))} />
    </Screen>
  );
}
