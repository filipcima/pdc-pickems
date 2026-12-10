export const SUPABASE_URL = "https://accssiszdlyjjmebantk.supabase.co";
export const SUPABASE_KEY = "sb_publishable_e24cQbNEsYjEVUvHArX-BQ_lLwxzMGE";

/** První šipka: pátek 11. 12. 2026, 19:00 GMT = 20:00 v Praze. */
export const LOCK_AT = Date.parse("2026-12-11T19:00:00.000Z");

/** SHA-256 hesla stolu, ať není v bundlu čitelně. */
export const DESK_HASH = "7b69759630f869f2723875f873935fed29d2d12b10ef763c1c33b8e0004cb405";

export async function deskCodeOk(code: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code.trim()));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("") === DESK_HASH;
}
