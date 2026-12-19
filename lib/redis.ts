import { Redis } from "@upstash/redis";

let client: Redis | null = null;

/** Client Upstash : accepte les variables de l'intégration Vercel (KV_*) ou Upstash (UPSTASH_*). */
export function redis(): Redis {
  if (client) return client;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Redis non configuré : KV_REST_API_URL / KV_REST_API_TOKEN manquants");
  client = new Redis({ url, token });
  return client;
}

export type Profile = { id: string; name: string; created: string };

export const K = {
  profiles: "b2:profiles",
  state: (id: string) => `b2:state:${id}`,
  aiUser: (day: string, id: string) => `b2:ai:${day}:${id}`,
  aiAll: (day: string) => `b2:ai:${day}:all`,
};

export const ID_RE = /^[a-z0-9]{6,24}$/;

export async function getProfile(id: string): Promise<Profile | null> {
  if (!ID_RE.test(id)) return null;
  return (await redis().hget<Profile>(K.profiles, id)) ?? null;
}

export function cleanName(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const n = v.replace(/\s+/g, " ").trim().slice(0, 30);
  return n || null;
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
