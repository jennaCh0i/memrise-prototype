"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Screen, Box, T, Photo, Button } from "@/components/ui";
import { Svg, Wordmark } from "@/components/Shapes";
import { BackBtn, Dashes, Toggle, Check, C, TOP } from "@/components/kit";

// Onboarding / 01–08 (week 10). ?step=N opens a step directly.
const WELCOME_SHAPE = "M420 643.4C420 646 420 647.4 419.2 648.2C418.4 649 417 649 414.4 649H5.6C3 649 1.6 649 0.8 648.2C0 647.4 0 646 0 643.4V5.6C0 3 0 1.6 0.8 0.8C1.6 0 3 0 5.6 0H414.4C417 0 418.4 0 419.2 0.8C420 1.6 420 3 420 5.6V298H373.333L373.11 298.098C370.279 298.028 367.419 298 364.532 298C288.026 298 218.728 322.624 130.675 391.333V305.779C130.675 300.594 127.783 298 120.565 298H0Z";
// Only the yellow part of the welcome shape is needed: the top block + speech tail.
const WELCOME_TOP = "M5.6 0H414.4C417.04 0 418.36 0 419.18 0.82C420 1.64 420 2.96 420 5.6V298H373.333L373.11 298.098C370.279 298.028 367.419 298 364.532 298C288.026 298 218.728 322.624 130.675 391.333V305.779C130.675 300.594 127.783 298 120.565 298H0V5.6C0 2.96 0 1.64 0.82 0.82C1.64 0 2.96 0 5.6 0Z";

function Head({ title, sub, lines = 2 }) {
  return (
    <>
      <T x={24} y={TOP + 40} w={380} font="serif" size={34} color={C.ink} style={{ lineHeight: "38px" }}>{title}</T>
      {sub && <T x={24} y={TOP + 40 + (title.includes("\n") ? 84 : 46)} w={367} font="dm" size={15} color={C.grey}>{sub}</T>}
    </>
  );
}

function Welcome({ next }) {
  return (
    <Screen bg="#ffffff" top={C.yellow}>
      <Photo x={-222} y={297} w={865} h={615} src="/images/onb-welcome.jpg" />
      <Svg w={420} h={392} d={WELCOME_TOP} fill={C.yellow} />
      <Wordmark x={24} y={TOP} />
      <T x={24} y={214} font="serif" size={48} color={C.ink}>More than hello!</T>
      <SignIn next={next} />
    </Screen>
  );
}

// Sign-in buttons + terms line, as in the iPhone app (SignInView.swift). Sign-in is pretend: both move on.
// Inside the iPhone app the app draws Apple's own native buttons over the page, so there the page keeps its
// (hidden) "Get started" button for the app to find, and skips its own buttons.
const APPLE = "M11.62 8.5c-.02-1.73 1.41-2.56 1.48-2.6-.81-1.18-2.06-1.34-2.5-1.36-1.06-.11-2.08.63-2.62.63-.54 0-1.37-.61-2.26-.6-1.16.02-2.23.68-2.83 1.71-1.21 2.09-.31 5.19.87 6.89.57.83 1.26 1.76 2.16 1.73.87-.04 1.2-.56 2.25-.56 1.05 0 1.35.56 2.26.54.93-.02 1.53-.85 2.1-1.68.66-.96.93-1.9.95-1.95-.02-.01-1.82-.7-1.86-2.75ZM9.9 3.43c.48-.58.8-1.38.71-2.18-.69.03-1.52.46-2.02 1.04-.44.51-.83 1.33-.73 2.12.77.06 1.56-.39 2.04-.98Z";
function SignIn({ next }) {
  const [shell, setShell] = useState(null);
  useEffect(() => { setShell(/MemriseShell/.test(navigator.userAgent)); }, []);
  if (shell === null) return null;
  if (shell) return <Button x={24} y={818} kind="light" label="Get started" onClick={next} />;
  const pill = { position: "absolute", left: 24, width: 372, height: 44, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 };
  return (
    <>
      {/* a soft shade so the small print stays readable over the photo */}
      <div style={{ position: "absolute", left: 0, top: 674, width: 420, height: 238, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,.6))", pointerEvents: "none" }} />
      <button onClick={next} className="press" style={{ ...pill, top: 722, background: "#ffffff" }}>
        <T font="dm" size={17} weight={500} color="#2b2b2b">Continue with Phone</T>
      </button>
      <button onClick={next} className="press" style={{ ...pill, top: 776, background: "#000000", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.18)", color: "#fff",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif", fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em" }}>
        <svg width="16" height="18" viewBox="0 0 16 16" fill="#fff" aria-hidden="true" style={{ marginTop: -3 }}><path d={APPLE} /></svg>
        Continue with Apple
      </button>
      <p style={{ position: "absolute", left: 24, top: 832, width: 372, textAlign: "center", fontFamily: "var(--dm)", fontSize: 12, lineHeight: "17px", color: "rgba(255,255,255,.85)" }}>
        By pressing on “Continue with…” you agree<br />to our <u>Terms of Service</u> and <u>Privacy Policy</u>
      </p>
    </>
  );
}

const LANGS = [["KO", "Korean", "한국어"], ["FR", "French", "Français"], ["ES", "Spanish", "Español"], ["JA", "Japanese", "日本語"]];
function Language({ next, back, s, set }) {
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} /><Dashes step={1} />
      <Head title={"What do you want to\nlearn?"} sub="You can add another language later." />
      {LANGS.map(([code, name, native], i) => {
        const on = s.lang === code;
        return (
          <button key={code} onClick={() => set({ lang: code })} style={{ position: "absolute", left: 24, top: 262 + i * 76, width: 372, height: 64, padding: 0, textAlign: "left" }}>
            <Box x={0} y={0} w={372} h={64} r={16} bg={on ? C.plum : "#fff"} style={{ transition: "background .15s" }} />
            <Box x={16} y={14} w={36} h={36} r={18} bg={on ? C.yellow : C.stone} />
            <T x={16} y={24} w={36} align="center" font="dm" size={11} weight={600} color={C.plum}>{code}</T>
            <T x={68} y={12} font="dm" size={17} weight={500} color={on ? C.paper : C.ink}>{name}</T>
            <T x={68} y={36} font="dm" size={13} color={on ? "rgba(254,255,248,.7)" : C.grey}>{native}</T>
            {on && <Check x={332} y={20} />}
          </button>
        );
      })}
      <Button x={24} y={818} label="Continue" onClick={next} />
    </Screen>
  );
}

const LEVELS = [["New", "“안녕하세요” is about it."], ["Some", "I can order a coffee, slowly."], ["Conversational", "I can chat, but real life is too fast."]];
function Level({ next, back, s, set }) {
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} /><Dashes step={2} />
      <Head title={"How much Korean do\nyou know already?"} sub="Pick the one that sounds most like you." />
      {LEVELS.map(([name, desc], i) => {
        const on = s.level === name;
        return (
          <button key={name} onClick={() => set({ level: name })} style={{ position: "absolute", left: 24, top: 290 + i * 112, width: 372, height: 96, padding: 0, textAlign: "left" }}>
            <Box x={0} y={0} w={372} h={96} r={18} bg={on ? C.plum : "#fff"} style={{ transition: "background .15s" }} />
            <T x={20} y={18} font="serif" size={24} color={on ? C.paper : C.ink}>{name}</T>
            <T x={20} y={54} w={300} font={i === 0 ? "ko" : "dm"} size={15} color={on ? C.paper : C.grey}>{desc}</T>
            {on && <Check x={328} y={36} />}
          </button>
        );
      })}
      <Button x={24} y={818} label="Continue" onClick={next} />
    </Screen>
  );
}

const REASONS = ["A trip", "Moving there", "Family or partner", "Work", "Shows & music", "Just curious"];
function Reasons({ next, back, s, set }) {
  const toggle = (r) => set({ reasons: s.reasons.includes(r) ? s.reasons.filter((x) => x !== r) : [...s.reasons, r] });
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} /><Dashes step={3} />
      <Head title={"Where is Korean taking\nyou?"} sub="This decides which real situations you practice." />
      {REASONS.map((r, i) => {
        const on = s.reasons.includes(r);
        const x = 24 + (i % 2) * 190, y = 290 + Math.floor(i / 2) * 76;
        return (
          <button key={r} onClick={() => toggle(r)} aria-pressed={on} style={{ position: "absolute", left: x, top: y, width: 182, height: 64, padding: 0, textAlign: "left" }}>
            <Box x={0} y={0} w={182} h={64} r={16} bg={on ? C.plum : "#fff"} style={{ transition: "background .15s" }} />
            <T x={16} y={22} font="dm" size={15} color={on ? C.paper : C.ink}>{r}</T>
            {on && <Check x={142} y={20} />}
          </button>
        );
      })}
      <T x={24} y={530} font="dm" size={13} color={C.grey}>You can pick more than one.</T>
      <Button x={24} y={818} label="Continue" onClick={next} disabled={!s.reasons.length} />
    </Screen>
  );
}

const SUGGEST = ["+ ordering food", "+ the subway", "+ family dinner", "+ taxi rides", "+ the pharmacy"];
function Life({ next, back, s, set }) {
  const add = (t) => set({ life: (s.life.trim() ? s.life.trim() + " " : "") + t.replace("+ ", "I want help with ") + "." });
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} /><Dashes step={4} />
      <Head title="Tell us about your trip" sub="Write it the way you’d say it. We’ll turn it into situations." />
      <Box x={24} y={284} w={372} h={220} r={18} bg="#fff" />
      <textarea value={s.life} onChange={(e) => set({ life: e.target.value })} aria-label="About your trip"
        placeholder="Two weeks in Seoul… what do you want to be able to do?"
        style={{ position: "absolute", left: 24, top: 284, width: 372, height: 180, padding: "18px 20px", background: "transparent", border: 0, resize: "none", fontFamily: "var(--dm), var(--ko)", fontSize: 17, lineHeight: "22px", letterSpacing: "-0.026em", color: C.ink }} />
      <T x={44} y={471} font="dm" size={12} color="#a7a7a7">Your words are only used to build your plan.</T>
      <div style={{ position: "absolute", left: 24, top: 526, width: 372, display: "flex", flexWrap: "wrap", gap: 8 }}>
        {SUGGEST.map((t) => (
          <button key={t} onClick={() => add(t)} style={{ height: 32, padding: "0 14px", borderRadius: 16, background: C.yellow, fontFamily: "var(--dm)", fontSize: 13, fontWeight: 500, color: C.plum }}>{t}</button>
        ))}
      </div>
      <Button x={24} y={818} label="Continue" onClick={next} />
    </Screen>
  );
}

const PACE = [5, 10, 15, 20];
function When({ next, back, s, set }) {
  const leave = new Date(2026, 10, 18);
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} /><Dashes step={5} />
      <Head title="When do you leave?" sub="We’ll pace your plan to land before you do." />
      <Box x={24} y={262} w={372} h={68} r={16} bg="#fff" />
      <input type="date" value={s.date} onChange={(e) => set({ date: e.target.value })} aria-label="Departure date"
        style={{ position: "absolute", left: 24, top: 262, width: 372, height: 68, opacity: 0, zIndex: 2 }} />
      <T x={44} y={281} font="serif" size={24} color={C.ink}>{new Date(s.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</T>
      <Box x={292} y={281} w={88} h={30} r={15} bg={C.yellow} />
      <T x={292} y={287} w={88} align="center" font="dm" size={13} weight={500} color={C.plum}>
        {`${Math.max(0, Math.round((new Date(s.date + "T12:00") - new Date(2026, 9, 31, 12)) / 864e5))} days`}
      </T>
      <T x={24} y={368} font="serif" size={24} color={C.ink}>How much time a day?</T>
      {PACE.map((m, i) => {
        const on = s.pace === m;
        return (
          <button key={m} onClick={() => set({ pace: m })} style={{ position: "absolute", left: 24 + i * 96, top: 410, width: 84, height: 76, padding: 0 }}>
            <Box x={0} y={0} w={84} h={76} r={18} bg={on ? C.plum : "#fff"} style={{ transition: "background .15s" }} />
            <T x={0} y={12} w={84} align="center" font="serif" size={28} color={on ? C.paper : C.ink}>{String(m)}</T>
            <T x={0} y={48} w={84} align="center" font="dm" size={12} color={on ? C.paper : C.grey}>min</T>
          </button>
        );
      })}
      <T x={24} y={500} font="dm" size={13} color={C.grey}>{`${s.pace} min a day covers all 10 situations in time.`}</T>
      <Box x={24} y={548} w={372} h={64} r={16} bg="#fff" />
      <T x={44} y={569} font="dm" size={16} weight={500} color={C.ink}>Remind me at 8:30 am</T>
      <Toggle x={336} y={567} on={s.remind} onChange={(v) => set({ remind: v })} />
      <Button x={24} y={818} label="Continue" onClick={next} />
    </Screen>
  );
}

const PLAN = ["airport check-in", "coffee order", "T-money top-up", "taxi to the hotel", "pharmacy visit", "dinner with family"];
function Plan({ next, back, s }) {
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} /><Dashes step={6} />
      <T x={24} y={TOP + 46} font="serif" size={34} color={C.ink}>Your plan for Seoul</T>
      {[["18", "days"], ["10", "situations"], [String(s.pace), "min a day"]].map(([n, l], i) => (
        <div key={l}>
          <T x={24 + i * 124} y={184} font="serif" size={34} color={C.plum}>{n}</T>
          <T x={24 + i * 124} y={226} font="dm" size={13} color={C.grey}>{l}</T>
        </div>
      ))}
      <Box x={24} y={262} w={372} h={452} r={20} bg="#fff" />
      {PLAN.map((p, i) => {
        const y = 288 + i * 64;
        return (
          <div key={p}>
            <Box x={44} y={y} w={32} h={32} r={16} bg={i === 0 ? C.yellow : C.stone} />
            <T x={44} y={y + 7} w={32} align="center" font="dm" size={13} weight={500} color={C.plum}>{String(i + 1)}</T>
            <T x={92} y={y - 2} font="serif" size={20} color={C.ink}>{p}</T>
            <T x={92} y={y + 26} font="dm" size={12} color={C.grey}>{`day ${i + 1}`}</T>
            {i < PLAN.length - 1 && <Box x={92} y={y + 50} w={284} h={1} bg={C.stone} />}
          </div>
        );
      })}
      <T x={44} y={672} font="dm" size={14} weight={500} color={C.plum}>+ 4 more situations</T>
      <Button x={24} y={818} label="Start day 1" onClick={next} />
    </Screen>
  );
}

function Widget({ back }) {
  const router = useRouter();
  const [revealed, setRevealed] = useState(false);
  return (
    <Screen bg={C.cream}>
      <BackBtn onClick={back} />
      <Head title={"A word a day, on\nyour lock screen"} sub="Picked from tomorrow’s situation." />
      <Photo x={24} y={268} w={372} h={420} r={28} src="/images/lockscreen.jpg" />
      <T x={24} y={290} w={372} align="center" font="dm" size={15} weight={500} color="rgba(254,255,248,.8)">Thursday, November 5</T>
      <T x={24} y={318} w={372} align="center" font="serif" size={80} color={C.paper}>9:41</T>
      <button onClick={() => setRevealed((r) => !r)} style={{ position: "absolute", left: 56, top: 470, width: 150, height: 150, padding: 0, textAlign: "left" }}>
        <Box x={0} y={0} w={150} h={150} r={24} bg={C.yellow} />
        <T x={16} y={16} font="dm" size={11} weight={600} ls="0.06em" color={C.plum}>DAILY WORD</T>
        <T x={14} y={38} font="ko" size={40} weight={700} color={C.ink}>포장</T>
        <T x={16} y={120} font="dm" size={11} weight={500} color={C.ink}>{revealed ? "to go · po-jang" : "Tap to reveal"}</T>
      </button>
      <Box x={214} y={470} w={150} h={150} r={24} bg="rgba(254,255,248,.14)" style={{ backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }} />
      <T x={230} y={488} font="serif" size={48} color={C.yellow}>18</T>
      <T x={230} y={556} font="serif" size={16} color={C.paper}>days to Seoul</T>
      <T x={230} y={586} font="dm" size={12} color="rgba(254,255,248,.7)">4 of 10 ready</T>
      <button onClick={() => router.push("/home")} style={{ position: "absolute", left: 24, top: 776, width: 372, height: 26 }}>
        <T w={372} align="center" font="dm" size={15} weight={500} color={C.grey}>Not now</T>
      </button>
      <Button x={24} y={818} label="Add the widget" href="/home" />
    </Screen>
  );
}

const STEPS = [Welcome, Language, Level, Reasons, Life, When, Plan, Widget];
export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [s, setS] = useState({
    lang: "KO", level: "Some", reasons: ["A trip"], pace: 10, remind: true, date: "2026-11-18",
    life: "Two weeks in Seoul in November. I want to order food on my own, get around on the subway, and actually talk to my partner’s grandma.",
  });
  useEffect(() => { const n = parseInt(new URLSearchParams(window.location.search).get("step"), 10); if (n >= 0 && n < STEPS.length) setStep(n); }, []);
  const set = (p) => setS((o) => ({ ...o, ...p }));
  const next = () => setStep((i) => Math.min(i + 1, STEPS.length - 1));
  const back = () => (step === 0 ? router.push("/home") : setStep((i) => i - 1));
  const Step = STEPS[step];
  return <div key={step} className="fade"><Step next={next} back={back} s={s} set={set} /></div>;
}
