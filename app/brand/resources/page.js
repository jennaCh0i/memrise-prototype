"use client";
import { Page } from "../kit";

const ROWS = [
  ["Memrise app", "Web app", "https://memrise-prototype.vercel.app/home"],
  ["Design files", "Figma", "https://www.figma.com/design/kkZzS04pclCc4TopOMhVM7/JennaChoi_CD5-VXD"],
  ["FAIRE Octave", "Display typeface", null],
  ["DM Sans", "Google Fonts", "https://fonts.google.com/specimen/DM+Sans"],
  ["Noto Sans KR", "Google Fonts", "https://fonts.google.com/noto/specimen/Noto+Sans+KR"],
  ["Faustina", "Google Fonts · numbers", "https://fonts.google.com/specimen/Faustina"],
];
const Folder = () => <svg width="20" height="16" viewBox="0 0 20 16"><path d="M0 2a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z" fill="#c9c9c9" /></svg>;

export default function Resources() {
  return (
    <Page title="Resources">
      <section id="downloads" className="bg-sec" style={{ borderTop: 0 }}>
        <div className="bg-res-head"><h2 className="bg-h2">Resources</h2></div>
        <div className="bg-scroll-x">
          <table className="bg-res">
            <thead><tr><th>Name</th><th style={{ width: 260 }}>Kind</th><th style={{ width: 40 }} /></tr></thead>
            <tbody>
              {ROWS.map(([n, k, u]) => (
                <tr key={n}>
                  <td><span className="ic"><Folder /></span>{u ? <a href={u} target="_blank" rel="noreferrer">{n}</a> : n}</td>
                  <td>{k}</td>
                  <td style={{ textAlign: "right" }}>{u ? "↗" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ height: 76 }} />
      </section>


    </Page>
  );
}
