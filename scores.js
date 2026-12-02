// The whole "database": one KV key holding the top 10 scores as JSON.
// Needs a KV namespace bound to this project with the variable name SCORES.

const KEY = "leaderboard";
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });

async function load(env) {
  return (await env.SCORES.get(KEY, "json")) || [];
}

export async function onRequestGet({ env }) {
  if (!env.SCORES) return json({ error: "KV namespace SCORES is not bound." }, 500);
  return json(await load(env));
}

export async function onRequestPost({ request, env }) {
  if (!env.SCORES) return json({ error: "KV namespace SCORES is not bound." }, 500);

  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").replace(/[^A-Za-z0-9_ ]/g, "").trim().slice(0, 12);
  const score = Math.floor(Number(body.score));
  if (!name || !Number.isFinite(score) || score < 1 || score > 10000) {
    return json({ error: "Invalid name or score." }, 400);
  }

  const list = await load(env);
  const existing = list.find(e => e.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    if (score > existing.score) existing.score = score;
  } else {
    list.push({ name, score });
  }
  list.sort((a, b) => b.score - a.score);
  const top = list.slice(0, 10);

  await env.SCORES.put(KEY, JSON.stringify(top));
  return json(top);
}
