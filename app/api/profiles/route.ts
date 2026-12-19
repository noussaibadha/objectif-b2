import { redis, K, json, cleanName, type Profile } from "@/lib/redis";

export const dynamic = "force-dynamic";
const MAX_PROFILES = 6;

/** Liste des profils avec leur état (pour l'écran "Qui es-tu ?" et l'onglet Duo). */
export async function GET() {
  const r = redis();
  const all = (await r.hgetall<Record<string, Profile>>(K.profiles)) ?? {};
  const profiles = Object.values(all).sort((a, b) => a.created.localeCompare(b.created));
  const states = profiles.length ? await r.mget<unknown[]>(...profiles.map((p) => K.state(p.id))) : [];
  return json({ profiles: profiles.map((p, i) => ({ ...p, state: states[i] ?? null })) });
}

/** Création d'un profil : juste un prénom. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = cleanName(body?.name);
  if (!name) return json({ error: "Prénom manquant" }, 400);
  const r = redis();
  if ((await r.hlen(K.profiles)) >= MAX_PROFILES) return json({ error: "Trop de profils" }, 409);
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  const profile: Profile = { id, name, created: new Date().toISOString() };
  await r.hset(K.profiles, { [id]: profile });
  return json({ profile }, 201);
}
