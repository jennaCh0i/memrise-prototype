// Memrise logo reveal, rebuilt as vectors from the 30 fps reference video (Memrise_Logo_Reveal_7_2.mp4).
// Every table below is one value per video frame, measured in the 420 × 912 canvas.
// The animation runs off a time in seconds, so it plays smoothly at any frame rate and stays sharp at any size.

export const W = 420, H = 912, CX = 210, CY = 455.5, FPS = 30;
export const DURATION = 59 / FPS; // ≈ 1.97 s, the same length as the video
export const COLORS = { plum: "#3d092d", orange: "#ea4c34", yellow: "#efc418", cream: "#f6f4f0" };

// Bubble reveal: the top edge of a wipe that uncovers the bubble from its tail upwards (frames 1–10).
const REVEAL = [469, 462, 444, 434, 426, 420, 414, 410, 406, 404];
// Plum square side (frames 18–37); before 18 it is larger than the screen.
const PLUM = [960, 903, 839, 782, 723, 662, 601, 541, 482, 425, 368, 316, 268, 224, 184, 148, 123, 102, 85, 79];
// Orange square side (frames 27–44); it then hides behind the plum icon.
const ORANGE = [1000, 865, 743, 587, 457, 358, 290, 240, 200, 170, 147, 128, 112, 101, 92, 86, 81, 79];

function sample(table, start, f) {
  const i = f - start;
  if (i <= 0) return table[0];
  if (i >= table.length - 1) return table[table.length - 1];
  const a = Math.floor(i);
  return table[a] + (table[a + 1] - table[a]) * (i - a);
}

// Returns the shapes for time t (seconds).
export function frameAt(t) {
  const f = Math.max(1, Math.min(59, 1 + t * FPS)); // frame number, fractional
  const plum = f < 18 ? 2000 : sample(PLUM, 18, f);
  const orange = f < 27 ? 2000 : f >= 44 ? 0 : sample(ORANGE, 27, f);
  return {
    reveal: sample(REVEAL, 1, f),
    plum,
    orange,
    radius: (s) => Math.min(s * 0.11, 200),
  };
}

// The speech-bubble mark: a 92 × 51 block with its tail dropping below the centre line.
export const BUBBLE_PATH =
  "M164 404H256V455.5H228C212 456.5 203 464 198 469V455.5H164Z";
