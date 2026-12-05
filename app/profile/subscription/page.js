"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Screen, Box, T, Button } from "@/components/ui";
import { BackBtn, Bubble, C } from "@/components/kit";

// Profile / Subscription — prototype only, nothing is charged.
const O = 24;
const PLANS = [
  ["Yearly", "$79.99 / year", "$6.67 a month · save 49%", C.yellow],
  ["Monthly", "$12.99 / month", "Cancel any time", C.lilac],
];
const PERKS = ["Every situation for your trip", "Speaking scenes with real-speed audio", "Unlimited flash-card reviews", "The speaking room, any time"];

export default function Subscription() {
  const router = useRouter();
  const [plan, setPlan] = useState("Yearly");
  const [chosen, setChosen] = useState(false);
  return (
    <Screen bg={C.cream}>
      <BackBtn href="/profile" />
      <T x={24} y={104 + O + 8} font="serif" size={34} color={C.ink2}>Memrise Pro</T>
      <T x={24} y={152 + O + 8} w={372} font="dm" size={13} color={C.grey2}>You’re on the free trial · 5 days left</T>
      {PERKS.map((p, i) => (
        <div key={p}>
          <Box x={24} y={210 + O + i * 30} w={18} h={18} r={9} bg={C.plum} />
          <T x={24} y={210 + O + i * 30} w={18} align="center" font="dm" size={11} weight={600} color={C.paper}>✓</T>
          <T x={52} y={209 + O + i * 30} font="dm" size={15} color={C.ink2}>{p}</T>
        </div>
      ))}
      {PLANS.map(([name, price, sub, fill], i) => {
        const on = plan === name;
        return (
          <button key={name} onClick={() => { setPlan(name); setChosen(false); }} aria-pressed={on}
            style={{ position: "absolute", left: 24, top: 360 + O + i * 150, width: 372, height: 138, padding: 0, textAlign: "left" }}>
            <Bubble x={0} y={0} w={372} bh={112} h={138} fill={on ? fill : C.paper}>
              <T x={20} y={18} font="serif" size={28} color={C.plum}>{name}</T>
              <T x={20} y={58} font="dm" size={15} weight={500} color={C.plum}>{price}</T>
              <T x={20} y={80} font="dm" size={12} color={C.plum} style={{ opacity: .75 }}>{sub}</T>
              <Box x={322} y={22} w={30} h={30} r={15} bg={on ? C.plum : C.soft} />
              {on && <T x={322} y={27} w={30} align="center" font="dm" size={15} weight={600} color={C.paper}>✓</T>}
            </Bubble>
          </button>
        );
      })}
      {chosen && <T x={24} y={708} w={372} align="center" font="dm" size={13} color={C.plum} className="fade">{`${plan} selected ✓ — prototype, nothing is charged`}</T>}
      <Button x={24} y={742} kind="light" label="Keep my free trial" onClick={() => router.push("/profile")} />
      <Button x={24} y={814} label={chosen ? "Done" : `Choose ${plan.toLowerCase()}`} onClick={() => (chosen ? router.push("/profile") : setChosen(true))} />
    </Screen>
  );
}
