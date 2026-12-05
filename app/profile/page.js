"use client";
import Link from "next/link";
import { Screen, Box, T, Avatar, ME } from "@/components/ui";
import { BackBtn, Bubble, Hairline, C, TOP } from "@/components/kit";

// Profile / 01 · Me (week 10)
const STATS = [["13", "day streak"], ["86", "words"], ["4 / 7", "situations ready"]];
const ROWS = [
  ["Focus", "Speaking · Hangul", "/profile/focus"],
  ["Tone", "Auntie", "/profile/tone"],
  ["Language + level", "Korean · Some", "/onboarding?step=2"],
  ["Notifications", "8:30 am", "/profile/notifications"],
  ["Lock screen + widget", "On", "/onboarding?step=7"],
  ["Subscription", "Trial · 5 days left", "/profile/subscription"],
];
const O = 24; // everything below the back link moves down 24 to clear the iOS status-bar blur

export default function Profile() {
  return (
    <Screen bg={C.cream} height={912 + O}>
      <BackBtn href="/home" />
      <Avatar x={24} y={104 + O + 8} size={72} src={ME} />
      <T x={112} y={110 + O + 8} font="serif" size={34} color={C.ink2}>Hana</T>
      <T x={113} y={156 + O + 8} font="dm" size={13} color={C.grey2}>Korean  ·  Seoul in 18 days</T>
      {STATS.map(([n, l], i) => (
        <div key={l}>
          <Box x={24 + i * 126} y={200 + O + 8} w={116} h={92} r={18} bg="#fff" />
          <T x={38 + i * 126} y={212 + O + 8} font="serif" size={28} color={C.plum}>{n}</T>
          <T x={38 + i * 126} y={256 + O + 8} font="dm" size={12} weight={500} color={C.plum}>{l}</T>
        </div>
      ))}
      <Bubble x={24} y={312 + O + 8} w={372} bh={141} h={179} fill={C.sand}>
        <T x={20} y={18} font="dm" size={11} weight={600} ls="0.06em" color={C.plum}>YOUR LIFE</T>
        <T x={20} y={38} w={330} font="serif" size={17} italic color={C.ink2}>“Moving to Seoul for a semester at Yonsei. I want to order food, ride the subway and talk to my roommate.”</T>
        <Link href="/profile/life" style={{ position: "absolute", left: 20, top: 102 }}><T font="dm" size={13} weight={500} color={C.plum}>Edit my life  →</T></Link>
      </Bubble>
      {ROWS.map(([label, value, href], i) => {
        const y = 500 + O + 8 + i * 52;
        const row = (
          <>
            <Hairline y={y} />
            <T x={24} y={y + 16} font="dm" size={15} weight={500} color={C.ink2}>{label}</T>
            <T x={170} y={y + 17} w={198} align="right" font="dm" size={13} color={C.grey2}>{value}</T>
            <T x={382} y={y + 11} font="dm" size={22} color={C.grey2}>›</T>
          </>
        );
        return href ? <Link key={label} href={href}>{row}</Link> : <div key={label}>{row}</div>;
      })}
      <Hairline y={500 + O + 8 + 6 * 52} />
      <Link href="/onboarding" style={{ position: "absolute", left: 24, top: 834 + O + 8 }}><T font="dm" size={13} weight={500} color={C.grey2}>Sign out</T></Link>
    </Screen>
  );
}
