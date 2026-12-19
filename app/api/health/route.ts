import { redis, json } from "@/lib/redis";

export const dynamic = "force-dynamic";

/** Vérifie la config sans jamais renvoyer de secret. */
export async function GET() {
  const gemini = Boolean(process.env.GEMINI_API_KEY);
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  let redisOk = false;
  try {
    redisOk = (await redis().ping()) === "PONG";
  } catch {
    redisOk = false;
  }
  const ok = gemini && redisOk;
  return json({ ok, gemini, model, redis: redisOk }, ok ? 200 : 503);
}
