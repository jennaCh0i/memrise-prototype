"use client";
// The IA map, built in HTML so every label can be selected and copied.
// Item: [title, subtitle?, ai?, children?]
const COLS = [
  { t: "Onboarding", s: "First run only", items: [["Welcome"], ["Choose language"], ["Tell us your life", "Free-text answer"], ["Picked for you", "Focus toggles + reasons", true], ["Plan built", "Situations on a timeline", true]] },
  { t: "Plan", s: "Home tab", items: [
    ["Countdown + readiness", "“Lyon in 42 days”"],
    ["Situations timeline", "Upcoming · Ready"],
    ["Situation detail", "Scenes 1–5", false, [["Watch locals", "Native speaker clips"], ["Rehearse with a local", "Your turn · hint · slow"], ["Ready + pocket card"]]],
    ["Next up"],
  ] },
  { t: "Pocket", s: "Tab", items: [["Cards by situation"], ["Card view", "Play · slow audio"], ["Add to lock screen"]] },
  { t: "Explore", s: "Tab", items: [["Situation library"], ["Browse by category", "Home · work · city · social"], ["Add to my plan", "Re-plans timeline", true]] },
  { t: "Me", s: "Tab", items: [["Edit my life", "Re-plans everything", true], ["Focus toggles"], ["Tone", "Warm · Auntie"], ["Language + level"], ["Notifications"], ["Lock screen + widget"], ["Subscription"]] },
  { t: "Outside the app", s: "System surfaces", out: true, items: [["Lock screen phrase", "For the next situation"], ["Readiness widget", "Days left · situations ready"], ["Tap to open", "→ Rehearse or pocket card"]] },
];
const LEGEND = [["main", "Main section"], ["out", "Outside the app"], ["screen", "Screen"], ["sub", "Sub-screen"], ["ai", "AI sets up / customizes"]];

function List({ items, sub }) {
  return (
    <ul className={`ia-list${sub ? " sub" : ""}`}>
      {items.map(([t, s, ai, kids]) => (
        <li key={t}>
          <div className={`ia-box${sub ? " sub" : ""}`}>
            <span><b>{t}</b>{s && <small>{s}</small>}</span>
            {ai && <em className="ia-ai">AI</em>}
          </div>
          {kids && <List items={kids} sub />}
        </li>
      ))}
    </ul>
  );
}

export function IAMap() {
  return (
    <figure className="bg-fig">
      <div className="ia-scroll">
        <div className="ia">
          <i className="ia-c tl" /><i className="ia-c tr" /><i className="ia-c bl" /><i className="ia-c br" />
          <div className="ia-head">
            <div>
              <h3>IA map</h3>
              <p>Memrise rebrand · “More than hello” · 4 tabs + first-run onboarding + system surfaces</p>
            </div>
            <ul className="ia-legend">
              {LEGEND.map(([k, l]) => <li key={k}><i className={`ia-key ${k}`}>{k === "ai" ? "AI" : ""}</i>{l}</li>)}
            </ul>
          </div>
          <div className="ia-root"><div><b>Memrise</b><small>App open</small></div></div>
          <div className="ia-cols">
            {COLS.map((c) => (
              <div key={c.t} className="ia-col">
                <div className={`ia-sec${c.out ? " out" : ""}`}><b>{c.t}</b><small>{c.s}</small></div>
                <List items={c.items} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="bg-cap">IA map: onboarding, plan, pocket, explore, me, and outside the app</figcaption>
    </figure>
  );
}
