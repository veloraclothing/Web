const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
function authorized(request, env) {
  const token = request.headers.get("authorization") || "";
  return Boolean(env.REVIEW_ADMIN_TOKEN && token === `Bearer ${env.REVIEW_ADMIN_TOKEN}`);
}
export async function onRequestGet({ request, env }) {
  if (!authorized(request, env)) return json({ error: "Unauthorised." }, 401);
  if (!env.VELORA_DB) return json({ error: "Database is not configured." }, 503);
  const { results } = await env.VELORA_DB.prepare(
    `SELECT r.id, r.name, r.rating, r.review, r.created_at, r.product_name
     FROM reviews r
     WHERE r.status = 'pending' ORDER BY r.created_at ASC LIMIT 100`
  ).all();
  return json({ reviews: results || [] });
}
export async function onRequestPost({ request, env }) {
  if (!authorized(request, env)) return json({ error: "Unauthorised." }, 401);
  if (!env.VELORA_DB) return json({ error: "Database is not configured." }, 503);
  const body = await request.json();
  const id = String(body.id || "");
  const action = String(body.action || "");
  if (!id || !["approve", "reject"].includes(action)) return json({ error: "Invalid moderation request." }, 400);
  const status = action === "approve" ? "approved" : "rejected";
  await env.VELORA_DB.prepare("UPDATE reviews SET status = ? WHERE id = ?").bind(status, id).run();
  return json({ success: true });
}
