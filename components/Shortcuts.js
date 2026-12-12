"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LESSON_LIST, lessonHref } from "@/lib/content";

// Desktop-only jump list for reviewing the prototype.
const GROUPS = [
  ["Tabs", [
    ["Home", "/home"],
    ["Lessons", "/"],
    ["Flash cards", "/flashcards"],
    ["Community · Talk", "/community"],
    ["Community · Play", "/community/play"],
  ]],
  ["Onboarding", [
    ["1 · Welcome", "/onboarding?step=0"],
    ["2 · Language", "/onboarding?step=1"],
    ["3 · Korean level", "/onboarding?step=2"],
    ["4 · Where it takes you", "/onboarding?step=3"],
    ["5 · Your trip", "/onboarding?step=4"],
    ["6 · When + daily time", "/onboarding?step=5"],
    ["7 · Your plan", "/onboarding?step=6"],
    ["8 · Lock screen widget", "/onboarding?step=7"],
  ]],
  ["Profile", [
    ["Me", "/profile"],
    ["Edit my life", "/profile/life"],
    ["Tone", "/profile/tone"],
    ["Focus", "/profile/focus"],
    ["Notifications", "/profile/notifications"],
    ["Subscription", "/profile/subscription"],
  ]],
  ["Flash card review", [
    ["Prompt", "/flashcards/review?step=0"],
    ["Reveal", "/flashcards/review?step=1"],
    ["Write it", "/flashcards/review?step=2"],
    ["Done", "/flashcards/review?step=3"],
  ]],
  ["Community", [
    ["Question", "/community/question"],
    ["Ask", "/community/ask"],
    ["Play · word relay", "/community/play/relay"],
    ["Play · menu rush", "/community/play/rush"],
  ]],
  ["Lesson · coffee order", [
    ["Make it yours", "/lesson/coffee-order/make-it-yours"],
    ["Situation detail", "/lesson/coffee-order"],
    ["Scene 1 · meet the barista", "/lesson/coffee-order/scene/1"],
    ["Scene 3 · for here or to go", "/lesson/coffee-order/scene/3"],
  ]],
  ["Any scene (subway ride, scene 1)", [
    ["1 · Listen", "/lesson/subway-ride/scene/1?step=0"],
    ["2 · Say it", "/lesson/subway-ride/scene/1?step=1"],
    ["3 · Put it in order", "/lesson/subway-ride/scene/1?step=2"],
    ["4 · Your move", "/lesson/subway-ride/scene/1?step=3"],
    ["5 · Scene done", "/lesson/subway-ride/scene/1?step=4"],
  ]],
  ["All lessons", LESSON_LIST.map((l) => [`day ${l.day} · ${l.name}`, lessonHref(l)])],
  ["Scene 2 · order a drink", [
    ["1 · Listen", "/lesson/coffee-order/scene-2?step=0"],
    ["2 · Speak", "/lesson/coffee-order/scene-2?step=1"],
    ["3 · Put it in order", "/lesson/coffee-order/scene-2?step=2"],
    ["4 · Hear it slowly", "/lesson/coffee-order/scene-2?step=3"],
    ["5 · Curveball", "/lesson/coffee-order/scene-2?step=4"],
    ["6 · Scene done", "/lesson/coffee-order/scene-2?step=5"],
  ]],
  ["More", [
    ["Flash cards · coffee order", "/flashcards/coffee-order"],
    ["Flash cards · takeout", "/flashcards/takeout"],
    ["Flash cards · t-money", "/flashcards/t-money"],
    ["Flash cards · airport", "/flashcards/airport"],
    ["Flash cards · pharmacy", "/flashcards/pharmacy"],
    ["Korean speaking room", "/community/live"],
    ["Day 0 · the big recap", "/lesson/day-0"],
    ["Day 0 · final run-through", "/lesson/day-0/run"],
  ]],
];

const PanelIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></svg>;

// Styled like the /brand sidebar (light rail, Geist, panel button to hide it). Classes live in globals.css.
export default function Shortcuts({ open = true, onToggle = () => {} }) {
  const path = usePathname();
  const [search, setSearch] = useState("");
  useEffect(() => { setSearch(window.location.search); }, [path]);
  const here = path + (/(scene-2|scene\/\d+|onboarding|review)$/.test(path) ? search || "?step=0" : "");

  return (
    <>
      {!open && <button className="sc-reopen" aria-label="Show shortcuts" onClick={() => onToggle(true)}><PanelIcon /></button>}
      <aside className="sc-side" aria-hidden={!open}>
        <div className="sc-head">
          <div>
            <span className="sc-wordmark">memrise</span>
            <small>prototype · shortcuts</small>
          </div>
          <button className="sc-icon-btn" aria-label="Hide shortcuts" onClick={() => onToggle(false)}><PanelIcon /></button>
        </div>
        <nav className="sc-nav">
          {GROUPS.map(([title, items]) => (
            <div key={title} className="sc-group">
              <div className="sc-group-title">{title}</div>
              {items.map(([label, href]) => {
                const cls = `sc-link${href === here ? " on" : ""}`;
                // Scene steps reload the page so the chosen step opens directly.
                return href.includes("?") ? <a key={href} href={href} className={cls}>{label}</a> : <Link key={href} href={href} className={cls}>{label}</Link>;
              })}
            </div>
          ))}
        </nav>
        <div className="sc-foot"><a href="/brand" target="_blank" rel="noreferrer">Brand guidelines ↗</a></div>
      </aside>
    </>
  );
}
