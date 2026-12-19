import { ApiError, GoogleGenAI } from "@google/genai";
import { redis, K, json, getProfile } from "@/lib/redis";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/* Flash stable de l'offre gratuite (doc Gemini, décembre 2026). Modifiable via GEMINI_MODEL. */
const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const PER_PROFILE_PER_DAY = 30;
const TOTAL_PER_DAY = 80;

let gemini: GoogleGenAI | null = null;
const client = () => (gemini ??= new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }));

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/* Mêmes prompts que dans Objectif-B2.html */
function oralPrompt(topic: string, txt: string) {
  return `You are an English teacher for a French-speaking learner (level A2/B1, goal B2). She answered this speaking topic out loud (transcribed by speech-to-text, so ignore punctuation and capitalization issues):
TOPIC: ${topic}
HER ANSWER: """${txt}"""
Return JSON only, with this shape:
{"corrected":"her answer rewritten with grammar and vocabulary errors fixed, keeping her ideas and her simple style",
"errors":[{"wrong":"exact wrong phrase","right":"correction","why":"short explanation in French"}],
"level":"estimated CEFR level of this answer, like A2+, B1, B1+",
"tips":["2 or 3 short tips in French to sound more B2 (useful connectors, expressions)"],
"model":"a natural B2-level answer to the same topic, about 120 words, in American English"}
List at most 8 errors, the most important first. Focus on verb tenses.`;
}

function genPrompt(tense: string, ex: string) {
  return `Create 10 new fill-in-the-blank English exercises on: ${tense}. Level B1 to B2, everyday American contexts (city life, studies, work, travel). Each sentence has exactly one blank "___" followed by the verb in parentheses, with "not" or the subject inside the parentheses when needed, like these examples:\n${ex}\nReturn JSON only: [{"s":"sentence with ___ (verb)","a":"full correct answer (several valid answers separated by |)","why":"one short explanation in French"}]. Answers must not use contractions unless needed.`;
}

/** Extrait le JSON de la réponse texte (tolère les blocs ```json). */
function parseJSON(text: string): unknown {
  const t = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  try {
    return JSON.parse(t);
  } catch {
    const starts = [t.indexOf("{"), t.indexOf("[")].filter((i) => i >= 0);
    if (!starts.length) throw new Error("no json");
    const s = Math.min(...starts);
    const e = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]"));
    return JSON.parse(t.slice(s, e + 1));
  }
}

/** Compteurs Redis : 30 appels / profil / jour et 80 au total / jour. */
async function takeQuota(profileId: string): Promise<"ok" | "profile" | "total"> {
  const r = redis();
  const day = new Date().toISOString().slice(0, 10);
  const ku = K.aiUser(day, profileId);
  const ka = K.aiAll(day);
  const u = await r.incr(ku);
  if (u === 1) await r.expire(ku, 172800);
  if (u > PER_PROFILE_PER_DAY) {
    await r.decr(ku);
    return "profile";
  }
  const a = await r.incr(ka);
  if (a === 1) await r.expire(ka, 172800);
  if (a > TOTAL_PER_DAY) {
    await r.decr(ka);
    await r.decr(ku);
    return "total";
  }
  return "ok";
}

/** Rend l'appel au quota quand l'API a échoué (clé invalide, panne…). */
async function refundQuota(profileId: string) {
  const r = redis();
  const day = new Date().toISOString().slice(0, 10);
  await Promise.all([r.decr(K.aiUser(day, profileId)), r.decr(K.aiAll(day))]).catch(() => {});
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const profileId = str(body?.profileId, 40);
  const kind = body?.kind;
  if (!(await getProfile(profileId))) return json({ code: "not_granted", error: "Profil inconnu" }, 403);

  let prompt: string;
  if (kind === "oral") {
    const topic = str(body.topic, 400);
    const text = str(body.text, 6000);
    if (!topic || text.split(/\s+/).length < 8) return json({ error: "Texte trop court" }, 400);
    prompt = oralPrompt(topic, text);
  } else if (kind === "gen") {
    const tense = str(body.tense, 80);
    const examples = str(body.examples, 1500);
    if (!tense) return json({ error: "Temps manquant" }, 400);
    prompt = genPrompt(tense, examples);
  } else {
    return json({ error: "Type de demande inconnu" }, 400);
  }

  const quota = await takeQuota(profileId);
  if (quota !== "ok") return json({ code: "daily_limit", scope: quota }, 429);

  if (!process.env.GEMINI_API_KEY) {
    await refundQuota(profileId);
    console.error("GEMINI_API_KEY manquante");
    return json({ code: "server_error" }, 500);
  }

  try {
    const response = await client().models.generateContent({
      model: MODEL,
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });
    if (response.promptFeedback?.blockReason) return json({ code: "refused" }, 502);
    const text = (response.text ?? "").trim();
    let result: unknown;
    try {
      result = parseJSON(text);
    } catch {
      return json({ code: "bad_json" }, 502);
    }
    return json({ result });
  } catch (error) {
    await refundQuota(profileId);
    if (error instanceof ApiError) {
      if (error.status === 429) {
        return json({ code: "rate_limited", error: "Limite gratuite atteinte, réessaie dans une minute" }, 429);
      }
      if (error.status === 400 || error.status === 401 || error.status === 403) {
        console.error(`Gemini ${error.status} (clé GEMINI_API_KEY ou modèle ${MODEL} à vérifier):`, error.message);
        return json({ code: "server_error" }, 500);
      }
      console.error(`Gemini API error ${error.status}:`, error.message);
      return json({ code: "server_error" }, 502);
    }
    console.error(error);
    return json({ code: "server_error" }, 500);
  }
}
