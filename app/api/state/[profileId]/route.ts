import { redis, K, json, getProfile } from "@/lib/redis";

export const dynamic = "force-dynamic";
const MAX_BYTES = 800_000;

type Ctx = { params: Promise<{ profileId: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const { profileId } = await ctx.params;
  const profile = await getProfile(profileId);
  if (!profile) return json({ error: "Profil inconnu" }, 404);
  const state = await redis().get(K.state(profileId));
  return json({ profile, state: state ?? null });
}

export async function PUT(req: Request, ctx: Ctx) {
  const { profileId } = await ctx.params;
  const profile = await getProfile(profileId);
  if (!profile) return json({ error: "Profil inconnu" }, 404);
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return json({ error: "État trop gros" }, 413);
  let state: unknown;
  try {
    state = JSON.parse(raw);
  } catch {
    return json({ error: "JSON invalide" }, 400);
  }
  if (!state || typeof state !== "object" || Array.isArray(state)) return json({ error: "État invalide" }, 400);
  await redis().set(K.state(profileId), state);
  return json({ ok: true });
}
