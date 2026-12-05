import Link from "next/link";
import { Screen, Box, T, Avatar, ME, P2, P3, Button, Segmented } from "@/components/ui";
import { Svg, LIVE_BUBBLE, Wordmark } from "@/components/Shapes";
import Icon from "@/components/Icons";

// Tab / Community (Talk)
const QS = [
  { y: 480, av: P2, who: "Mina · Korean, day 30", q: "How do I politely say no to more food at a family dinner?", meta: "8 answers · native speaker answered" },
  { y: 630, av: P3, who: "Léa · French, day 12", q: "Is “tu” okay with a café barista, or too casual?", meta: "3 answers" },
];

export default function Community() {
  return (
    <Screen bg="#f7f6f2" nav="Community">
      <Wordmark />
      <Link href="/profile" aria-label="Profile"><Avatar x={350.5} y={92.5} size={44} src={ME} /></Link>
      <T x={24} y={150} font="serif" size={40} lh={40} color="#1f1d1c">Community</T>
      <Segmented x={264} y={152} value="Talk" />

      <Svg x={22} y={226} w={376} h={198} d={LIVE_BUBBLE} fill="#430b27" />
      <Box x={44} y={251} w={8} h={8} r={4} bg="var(--yellow)" />
      <T x={58} y={245} font="dm" size={13} weight={500} lh={16} color="var(--yellow)">Live now</T>
      <T x={44} y={268} font="serif" size={26} lh={26} color="var(--paper)">Korean speaking room</T>
      {[ME, P2, P3].map((s, i) => <Avatar key={i} x={44 + i * 22} y={326} size={34} src={s} ring="0 0 0 2px #430b27" />)}
      <T x={134} y={334} font="dm" size={14} lh={17} color="#c9b3bf">13 learners</T>
      <Button x={306} y={323} small kind="accent" label="Join" href="/community/live" />

      <T x={24} y={450} font="dm" size={13} weight={500} lh={16} color="#6f6a64">Questions</T>
      {QS.map((q) => (
        <Link key={q.y} href="/community/question" style={{ display: "block" }}>
          <Avatar x={24} y={q.y} size={32} src={q.av} />
          <T x={66} y={q.y + 8} font="dm" size={13} lh={16} color="#6f6a64">{q.who}</T>
          <T x={24} y={q.y + 46} w={372} font="dm" size={17} weight={500} lh="135%" color="#1f1d1c">{q.q}</T>
          <T x={24} y={q.y + 104} font="dm" size={13} lh={16} color="#6f6a64">{q.meta}</T>
          <Box x={24} y={q.y + 136} w={372} h={1} bg="#e8e5de" />
        </Link>
      ))}
      <Link href="/community/ask" aria-label="Ask a question" className="press"
        style={{ position: "absolute", left: 336, top: 748, width: 60, height: 60, borderRadius: 30, background: "var(--plum)", color: "var(--paper)", display: "grid", placeItems: "center" }}>
        <Icon name="plus" size={26} />
      </Link>
    </Screen>
  );
}
