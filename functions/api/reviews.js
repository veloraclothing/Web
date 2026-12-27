const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

export async function onRequestGet({ env }) {
  if (!env.VELORA_DB) return json({ error: "Reviews are not configured yet." }, 503);
  try {
    const { results } = await env.VELORA_DB.prepare(
      `SELECT r.id, r.name, r.rating, r.review, r.created_at, r.product_name
       FROM reviews r
       WHERE r.status = 'approved' ORDER BY r.created_at DESC LIMIT 60`
    ).all();
    return json({ reviews: results || [] });
  } catch (error) {
    return json({ error: "Unable to load reviews." }, 500);
  }
}
export async function onRequestPost({ request, env }) {
  if (!env.VELORA_DB) return json({ error: "Reviews are not configured yet." }, 503);
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const review = String(body.review || "").trim();
    const productName = String(body.product_name || "").trim().slice(0, 100);
    const rating = Number(body.rating);
    if (name.length < 2 || name.length > 60) return json({ error: "Please enter a name between 2 and 60 characters." }, 400);
    if (review.length < 10 || review.length > 1000) return json({ error: "Your review must be between 10 and 1,000 characters." }, 400);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return json({ error: "Please choose a rating from 1 to 5." }, 400);
    const id = crypto.randomUUID();
    await env.VELORA_DB.prepare(
      `INSERT INTO reviews (id, name, product_name, rating, review, status, created_at)
       VALUES (?, ?, ?, ?, ?, 'pending', datetime('now'))`
    ).bind(id, name, productName || null, rating, review).run();
    return json({ success: true, message: "Your review is awaiting approval." }, 201);
  } catch (error) {
    return json({ error: "We couldn't submit your review. Please try again." }, 400);
  }
}
