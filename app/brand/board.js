"use client";
// Pieces rebuilt in code from the FA26 "Light 2 – UI Elements" board: buttons, widgets and the icon set.

const PLUM = "#430B27", YEL = "#FFCF00", CREAM = "#F3F4EF", PAPER = "#FEFFF8", KHAKI = "#E1DED1", INK = "#222121", TEXT = "#524D48";
const LILAC = "#E1B3E3", PERI = "#B1C2FA";
const dm = "var(--dm)", serif = "var(--serif)", num = "var(--columba)", ko = "var(--ko)";

export const ICON_SET = ["calendar", "lock", "bell", "flame", "camera", "clock", "note", "profiles", "search", "mail", "chat", "book", "home", "letter"];
export function BrandIcon({ name, size = 56 }) {
  return <img src={`/brand/icons/${name}.svg`} alt={name} style={{ display: "block", height: size, width: "auto", maxWidth: size * 1.1 }} />;
}

const Plus = ({ c }) => <svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 2v18M2 11h18" stroke={c} strokeWidth="2.2" strokeLinecap="round" /></svg>;
const Mic = ({ c, off }) => (
  <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
    <rect x="6" y="1" width="8" height="13" rx="4" fill={c} />
    <path d="M2.5 10.5a7.5 7.5 0 0 0 15 0M10 18v3" stroke={c} strokeWidth="2" strokeLinecap="round" />
    {off && <path d="M3 2l14 18" stroke={c} strokeWidth="2" strokeLinecap="round" />}
  </svg>
);
const Play = ({ c, s = 12 }) => <svg width={s} height={s * 1.15} viewBox="0 0 12 14"><path d="M1 1.2v11.6c0 .8.9 1.3 1.6.8l9-5.8c.6-.4.6-1.2 0-1.6l-9-5.8C1.9-.1 1 .4 1 1.2z" fill={c} /></svg>;

const pill = (bg, fg, extra) => ({ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 999, background: bg, color: fg, fontFamily: dm, fontWeight: 500, letterSpacing: "-0.01em", whiteSpace: "nowrap", ...extra });
const round = (bg, s = 74) => ({ width: s, height: s, borderRadius: "50%", background: bg, display: "grid", placeItems: "center", flex: "none" });

// ---------- buttons (Light 2 · "Buttons") ----------
export function BoardButtons() {
  const big = { height: 66, fontSize: 17, width: "100%" };
  const sm = { height: 48, fontSize: 17, padding: "0 24px" };
  return (
    <div className="bd-buttons">
      <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
        <span style={pill(PLUM, PAPER, big)}>Start lesson</span>
        <span style={pill(YEL, PLUM, big)}>Join live room</span>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span style={pill(INK, PAPER, sm)}>Continue</span>
          <span style={pill(PLUM, PAPER, sm)}>Review</span>
          <span style={pill(KHAKI, PLUM, { ...sm, background: "#E9E6DC" })}>Skip</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 74px)", gap: "22px 18px", alignContent: "start" }}>
        <span style={round(PLUM)}><Plus c={PAPER} /></span>
        <span style={round(YEL)}><Plus c={PLUM} /></span>
        <span style={round("#E9E6DC")}><Plus c={PLUM} /></span>
        <span style={round(YEL)}><Mic c={PLUM} /></span>
        <span style={round("#333232")}><Mic c={PAPER} off /></span>
      </div>
      <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
        <div style={{ ...pill("#ECEBE5", "#a3a09b", { height: 62, justifyContent: "space-between", padding: "0 8px 0 24px", fontWeight: 400, fontSize: 17 }) }}>Type or say your drink<span style={round(PLUM, 46)}><Mic c={PAPER} /></span></div>
        <div style={{ ...pill("#FFF6CC", INK, { height: 62, justifyContent: "space-between", padding: "0 8px 0 24px", fontWeight: 400, fontSize: 17 }) }}>Type or say your drink<span style={round(PLUM, 46)}><Mic c={PAPER} /></span></div>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
          <Seg on={0} />
          <Seg on={1} />
          <span style={{ width: 58, height: 34, borderRadius: 999, background: PLUM, position: "relative", flex: "none" }}><span style={{ position: "absolute", right: 4, top: 4, width: 26, height: 26, borderRadius: "50%", background: PAPER }} /></span>
        </div>
      </div>
    </div>
  );
}
function Seg({ on }) {
  return (
    <span style={pill("#ECEBE5", PLUM, { padding: 4, gap: 0, height: 48 })}>
      {["Talk", "Play"].map((t, i) => <span key={t} style={pill(i === on ? PLUM : "transparent", i === on ? PAPER : PLUM, { height: 40, padding: "0 18px", fontSize: 17 })}>{t}</span>)}
    </span>
  );
}

// ---------- widgets (Light 2 · "Widget") ----------
const W = { borderRadius: 34, overflow: "hidden", position: "relative", boxSizing: "border-box" };
const C = { borderRadius: 20, overflow: "hidden", position: "relative", boxSizing: "border-box", padding: 20, display: "flex", flexDirection: "column" };
const small = (c, w = 600) => ({ fontFamily: dm, fontSize: 15, fontWeight: w, color: c, lineHeight: 1.25 });

function LockWidget() {
  const r = 33, L = 2 * Math.PI * r;
  return (
    <div style={{ ...W, borderRadius: 30, background: PLUM, color: CREAM, display: "flex", alignItems: "center", gap: 14, padding: 22 }}>
      <svg width="78" height="78" viewBox="0 0 78 78" style={{ flex: "none" }}>
        <circle cx="39" cy="39" r={r} fill="none" stroke={CREAM} strokeOpacity=".25" strokeWidth="6" />
        <circle cx="39" cy="39" r={r} fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${L * 0.68} ${L}`} transform="rotate(-90 39 39)" />
        <text x="39" y="46" textAnchor="middle" fontFamily="Faustina, serif" fontSize="20" fontWeight="600" fill={CREAM}>68%</text>
      </svg>
      <div style={{ background: "rgba(243,244,239,.14)", borderRadius: 18, padding: "12px 16px", minWidth: 0, flex: "1 1 0" }}>
        <div style={{ fontFamily: ko, fontSize: 24, lineHeight: 1.1 }}>주세요</div>
        <div style={{ ...small(CREAM, 500), opacity: .8, marginTop: 4 }}>ju-se-yo · please</div>
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0 }}>
        <div style={{ ...small(CREAM), opacity: .7 }}>Lock screen</div>
        <div style={{ fontFamily: dm, fontSize: 18, fontWeight: 600, margin: "2px 0" }}>Seoul in 42 days</div>
        <div style={{ ...small(CREAM, 400), opacity: .7 }}>Day 9 · Hair salon</div>
      </div>
    </div>
  );
}
function WordWidget() {
  return (
    <div style={{ ...W, background: PLUM, color: CREAM, padding: 20, aspectRatio: "1", display: "flex", flexDirection: "column" }}>
      <div style={{ ...small(CREAM), opacity: .75 }}>Word of the day</div>
      <div style={{ fontFamily: ko, fontSize: 42, lineHeight: 1.15, marginTop: 8 }}>주세요</div>
      <div style={{ fontFamily: dm, fontSize: 18, fontWeight: 500, color: YEL }}>ju-se-yo</div>
      <div style={{ marginTop: "auto", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ fontFamily: dm, fontSize: 19, fontWeight: 500, lineHeight: 1.15 }}>please,<br />give me</div>
        <span style={round(YEL, 50)}><Play c={PLUM} s={14} /></span>
      </div>
    </div>
  );
}
function CountWidget() {
  return (
    <div style={{ ...W, background: YEL, color: PLUM, padding: 22, aspectRatio: "1", display: "flex", flexDirection: "column" }}>
      <div style={{ fontFamily: serif, fontSize: 26, lineHeight: 1 }}>Seoul in</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}><span style={{ fontFamily: num, fontSize: 92, lineHeight: .9 }}>42</span><span style={{ fontFamily: serif, fontSize: 28 }}>days</span></div>
      <div style={{ marginTop: "auto", ...small(PLUM) }}>68% ready</div>
      <div style={{ height: 12, borderRadius: 6, background: "rgba(67,11,39,.2)", marginTop: 8 }}><div style={{ width: "68%", height: "100%", borderRadius: 6, background: PLUM }} /></div>
    </div>
  );
}
function LessonWidget() {
  return (
    <div style={{ ...W, background: PLUM, aspectRatio: "510 / 238" }}>
      <img src="/images/hero-hair-salon.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", left: 18, top: 18, width: "52%", background: PAPER, borderRadius: 18, padding: "16px 18px 18px" }}>
        <div style={small(TEXT)}>Today · Day 9</div>
        <div style={{ fontFamily: serif, fontSize: 34, lineHeight: 1.05, color: PLUM, margin: "6px 0 6px" }}>Hair salon</div>
        <div style={{ fontFamily: dm, fontSize: 15, color: TEXT }}>Ask for the cut you want</div>
        <svg width="34" height="18" viewBox="0 0 34 18" style={{ position: "absolute", left: 26, top: "100%" }}><path d="M0 0H34C22 0 10 6 0 18Z" fill={PAPER} /></svg>
      </div>
      <span style={pill(YEL, PLUM, { position: "absolute", right: 16, bottom: 16, height: 44, padding: "0 20px", fontSize: 17, fontWeight: 600 })}><Play c={PLUM} s={10} />Start</span>
    </div>
  );
}
function RoomCard() {
  return (
    <div style={{ ...C, background: PLUM, color: CREAM }}>
      <span style={pill(YEL, PLUM, { alignSelf: "flex-start", height: 28, padding: "0 12px", fontSize: 13, fontWeight: 600, gap: 6 })}><i style={{ width: 8, height: 8, borderRadius: "50%", background: "#EC4E32" }} />Live now</span>
      <div style={{ fontFamily: serif, fontSize: 32, lineHeight: 1.05, marginTop: 14 }}>Korean speaking room</div>
      <div style={{ fontFamily: dm, fontSize: 15, opacity: .8, marginTop: 8 }}>Ordering at a café · 12 learners</div>
      <div style={{ marginTop: "auto", display: "flex", alignItems: "center" }}>
        {[["M", LILAC], ["J", PERI], ["S", YEL], ["D", KHAKI]].map(([l, c], i) => <span key={l} style={{ ...round(c, 40), marginLeft: i ? -10 : 0, border: `2px solid ${PLUM}`, fontFamily: dm, fontWeight: 600, fontSize: 15, color: INK }}>{l}</span>)}
        <span style={{ ...small(CREAM), marginLeft: 8 }}>+8</span>
        <span style={pill(YEL, PLUM, { marginLeft: "auto", height: 44, padding: "0 22px", fontSize: 17, fontWeight: 600 })}>Join</span>
      </div>
    </div>
  );
}
function RelayCard() {
  return (
    <div style={{ ...C, background: KHAKI, color: PLUM }}>
      <div style={small(TEXT)}>Games · your turn</div>
      <div style={{ fontFamily: serif, fontSize: 32, lineHeight: 1.05, marginTop: 6 }}>Word relay</div>
      <div style={{ fontFamily: dm, fontSize: 15, color: TEXT, marginTop: 6 }}>Minji challenged you · 2h left</div>
      <div style={{ marginTop: "auto", background: PAPER, borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ ...round(LILAC, 40), fontFamily: dm, fontWeight: 600, color: INK }}>M</span><b style={{ fontFamily: num, fontWeight: 400, fontSize: 38 }}>18</b></span>
        <span style={small(TEXT, 500)}>vs</span>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}><b style={{ fontFamily: num, fontWeight: 400, fontSize: 38 }}>14</b><span style={{ ...round(PERI, 40), fontFamily: dm, fontWeight: 600, fontSize: 13, color: INK }}>You</span></span>
      </div>
      <span style={pill(PLUM, CREAM, { height: 44, fontSize: 17, fontWeight: 600, marginTop: 12 })}><Play c={CREAM} s={10} />Play your turn</span>
    </div>
  );
}
function NudgeCard() {
  return (
    <div style={{ ...C, background: PERI, color: INK }}>
      <div style={small(INK)}>Good morning</div>
      <div style={{ fontFamily: serif, fontSize: 27, lineHeight: 1.12, marginTop: 8 }}>Seoul is 42 days out. Five minutes today keeps you on track.</div>
      <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <span style={pill(PAPER, INK, { height: 44, fontSize: 17, fontWeight: 600 })}>Later</span>
        <span style={pill(PLUM, CREAM, { height: 44, fontSize: 17, fontWeight: 600 })}>Start</span>
      </div>
    </div>
  );
}
function ProCard() {
  return (
    <div style={{ ...C, background: PAPER, padding: 12 }}>
      <div style={{ background: YEL, borderRadius: 16, padding: "14px 16px 18px", color: PLUM }}>
        <span style={pill(PLUM, CREAM, { height: 26, padding: "0 12px", fontSize: 13, fontWeight: 600 })}>Pro</span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}><span style={{ fontFamily: num, fontSize: 48, lineHeight: 1 }}>$12.99</span><span style={{ fontFamily: dm, fontSize: 16, fontWeight: 500 }}>/ month</span></div>
      </div>
      <div style={{ padding: "14px 12px 0", display: "grid", gap: 6 }}>
        {["Unlimited speaking rooms", "Offline lessons", "No ads"].map((t) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: dm, fontSize: 16, color: INK }}><i style={{ width: 8, height: 8, borderRadius: "50%", background: PLUM }} />{t}</div>)}
      </div>
      <span style={pill(PLUM, CREAM, { height: 44, fontSize: 17, fontWeight: 600, marginTop: "auto" })}>Go Pro</span>
    </div>
  );
}

// Board layout: lock-screen strip, small widgets and the medium lesson widget on the left; four cards on the right.
export function BoardWidgets() {
  return (
    <div className="bd-widgets">
      <div className="bd-w-left">
        <LockWidget />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}><WordWidget /><CountWidget /></div>
        <LessonWidget />
      </div>
      <div className="bd-w-right">
        <RoomCard /><RelayCard /><NudgeCard /><ProCard />
      </div>
    </div>
  );
}
