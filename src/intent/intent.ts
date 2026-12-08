const CUES: Record<string, string[]> = {
  billing: ["invoice", "charged", "refund", "payment"],
  access: ["login", "password", "locked"],
  outage: ["down", "outage", "timeout", "status page"],
};

export function classify(text: string): string {
  const lowered = (text || "").toLowerCase();
  let best = "other";
  let score = 0;
  for (const [intent, cues] of Object.entries(CUES)) {
    const hits = cues.filter((cue) => lowered.includes(cue)).length;
    if (hits > score) {
      score = hits;
      best = intent;
    }
  }
  return best;
}

export function draft(text: string, intent: string): string {
  const leads: Record<string, string> = {
    billing: "I can look at the charge. I can't move money from this chat.",
    access: "Use the reset link. Don't send a password here.",
    outage: "I wrote this down. I don't have a time for a fix.",
    other: "I don't have a lane for that yet.",
  };
  return `${leads[intent] || leads.other} You said: ${(text || "").trim()}`;
}

export function relay(text: string): { intent: string; reply: string } {
  const intent = classify(text);
  return { intent, reply: draft(text, intent) };
}
