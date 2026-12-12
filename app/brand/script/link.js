// Two-way link between the slides window and the speaker-script window (same browser, same site).
// Sends every message on a BroadcastChannel and, as a fallback, through localStorage's storage event.
const KEY = "memrise-brand-script";
export function scriptLink(onMsg) {
  const seen = new Set();
  const recv = (d) => {
    if (!d || !d.id || seen.has(d.id)) return;
    seen.add(d.id); if (seen.size > 300) seen.clear();
    onMsg(d);
  };
  let ch = null;
  try { ch = new BroadcastChannel(KEY); ch.onmessage = (e) => recv(e.data); } catch {}
  const onStorage = (e) => { if (e.key === KEY && e.newValue) { try { recv(JSON.parse(e.newValue)); } catch {} } };
  window.addEventListener("storage", onStorage);
  const send = (m) => {
    const d = { ...m, id: Date.now().toString(36) + Math.random().toString(36).slice(2) };
    seen.add(d.id);
    try { ch && ch.postMessage(d); } catch {}
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
  };
  return { send, close: () => { window.removeEventListener("storage", onStorage); try { ch && ch.close(); } catch {} } };
}
