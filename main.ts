// Two Hours Late, One Perfect Excuse
// One flustered text to the boss: the dream did the whole morning,
// so the sleeper never did. Deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final polish: the coffee bribe is the panic tell — apology, ETA,
// and a small peace offering, the way a real flustered text ends.
const message =
  "Boss, sorry — dreamed I'd showered, commuted and answered your email, so I slept in. Woke two hours late. ETA 25, coffee on me.";

// Gate self-check: 1..180 UTF-8 characters, and the brief's 25-word cap.
const words = message.trim().split(/\s+/).length;
if (message.length < 1 || message.length > 180) {
  throw new Error(`message length ${message.length} outside 1..180`);
}
if (words > 25) {
  throw new Error(`message has ${words} words, over the 25-word cap`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, message + "\n", "utf8");
console.log(message);
console.log(`chars=${message.length} words=${message.split(/\s+/).length}`);
