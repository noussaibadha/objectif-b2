import { redis, K, json, cleanName, getProfile } from "@/lib/redis";

export const dynamic = "force-dynamic";

/** Renommer un profil (champ "Ton prénom" de l'onglet Plan). */
export async function PATCH(req: Request, ctx: { params: Promise<{ profileId: string }> }) {
  const { profileId } = await ctx.params;
  const profile = await getProfile(profileId);
  if (!profile) return json({ error: "Profil inconnu" }, 404);
  const body = await req.json().catch(() => null);
  const name = cleanName(body?.name);
  if (!name) return json({ error: "Prénom manquant" }, 400);
  const next = { ...profile, name };
  await redis().hset(K.profiles, { [profileId]: next });
  return json({ profile: next });
}
