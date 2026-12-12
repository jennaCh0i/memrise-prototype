"use client";
import { Page, Sec, Tile } from "../kit";
import { BoardButtons } from "../board";
import { Button, Chip, TextField, Pill, DeckBubble, NavNew } from "@/components/ui";

export default function Layout() {
  return (
    <Page title="Layout" lede="Soft, round and built from a few pieces. Every screen uses the same corners and the same components, so a lesson, a deck and a speaking room all feel like one app.">
      <Sec id="corners" title="Corners" intro="iOS continuous corners, 100% smoothing, on every card, button and photo. Pills for actions, 20px for cards, 30px and up for big surfaces like sheets.">
        <div className="bg-grid g3">
          {[["Pill · actions", 999, 64], ["Card · 20px", 20, 140], ["Sheet · 30px+", 30, 140]].map(([l, r, h]) => (
            <Tile key={l} cap={l}><div style={{ width: "80%", height: h, borderRadius: r, background: "var(--yellow)" }} /></Tile>
          ))}
        </div>
      </Sec>

      <Sec id="buttons" title="Buttons" intro="Soft pills for every action: plum for the main step, yellow for live moments, neutrals for the rest. Round buttons add, speak and mute; the input always has the mic one tap away.">
        <div className="bg-tile pad" style={{ background: "#f3f4ef", padding: "48px 4%" }}><BoardButtons /></div>
      </Sec>

      <Sec id="components" title="Components" intro="The pieces every screen is built from, the same components the app is built from: pill buttons, chips and a pill input; bubble-shaped deck cards; a floating glass tab bar.">
        <div className="bg-grid g3">
          <Tile cap="Buttons · primary, accent, quiet" bg="#f3f4ef" inStyle={{ display: "grid", gap: 12, alignContent: "center", placeItems: "stretch", padding: "0 8%" }}>
            <Button label="Start learning" w="100%" />
            <Button label="Practice the scene" kind="accent" w="100%" />
            <Button label="Not now" kind="light" w="100%" />
          </Tile>
          <Tile cap="Chips, word pills and the input" bg="#f3f4ef" inStyle={{ display: "grid", gap: 16, alignContent: "center", placeItems: "stretch", padding: "0 6%" }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><Chip label="Day 13" /><Chip label="Seoul" kind="brand" /><Chip label="Listen" kind="tag" /></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><Pill ko="아이스" en="iced" on /><Pill ko="따뜻한" en="hot" /></div>
            <TextField w="100%" value="" onChange={() => {}} placeholder="Say it, or type it" />
          </Tile>
          <Tile cap="Deck cards · the bubble tail as a card" bg="#f3f4ef">
            <div style={{ position: "relative", width: 376, height: 164, zoom: .8 }}>
              <DeckBubble x={0} y={0} color="var(--yellow)" title="coffee order" count="8" />
              <DeckBubble x={192} y={0} color="var(--plum)" ink="var(--paper)" title="t-money" count="5" />
            </div>
          </Tile>
          <Tile className="span-all" cap="Tab bar · Home, Lessons, Flash cards, Community" bg="linear-gradient(180deg, #e9e3d6, #d9d0c0)">
            <div style={{ position: "relative", width: 420, height: 118, pointerEvents: "none" }}><NavNew active="Home" /></div>
          </Tile>
        </div>
      </Sec>
    </Page>
  );
}
