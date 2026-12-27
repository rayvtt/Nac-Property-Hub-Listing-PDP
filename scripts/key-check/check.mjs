/* One tiny call: is the repo's Claude API key still accepted? Records only the outcome. */
import { writeFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const out = { at: new Date().toISOString(), keySet: !!process.env.ANTHROPIC_API_KEY };
if (out.keySet) {
  try {
    const msg = await new Anthropic({ maxRetries: 1 }).messages.create({
      model: "claude-opus-5-6",
      max_tokens: 1024,
      output_config: { effort: "low" },
      messages: [{ role: "user", content: "Reply with the single word: ok" }],
    });
    out.ok = true;
    out.stop = msg.stop_reason;
  } catch (e) {
    out.ok = false;
    out.status = e.status ?? null;
    out.type = e.error?.error?.type ?? e.name;
    out.lowCredit = /credit balance/i.test(String(e.message));
  }
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 2) + "\n");
