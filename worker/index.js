// Contact form endpoint. Everything else falls through to the static site.
import { EmailMessage } from "cloudflare:email";
import { buildMime, readForm } from "./contact.js";

const FROM = "hello@dazmo.space";
const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

class BadSecret extends Error {}

async function isHuman(token, secret, ip, hostname) {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ secret, response: token, remoteip: ip }),
  });
  const data = await res.json();
  const codes = data["error-codes"] || [];
  if (!data.success) console.warn("turnstile rejected:", codes.join(", "));
  // Our key is wrong, not the visitor: say so instead of asking them to try again.
  if (codes.some((c) => c.endsWith("-input-secret"))) throw new BadSecret(codes.join(", "));
  return data.success === true && data.hostname === hostname;
}

async function contact(request, env) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed." });
  const url = new URL(request.url);
  if (request.headers.get("origin") !== url.origin) return json(403, { error: "Please send this from the contact page." });
  if (!env.CONTACT_TO || !env.TURNSTILE_SECRET) return json(503, { error: "The form isn't switched on yet." });
  if (Number(request.headers.get("content-length") || 0) > 20000) return json(413, { error: "That message is too long." });

  let form;
  try { form = await request.formData(); } catch { return json(400, { error: "That didn't come through. Please try again." }); }
  if (form.get("website")) return json(200, { ok: true }); // honeypot: bots fill it, people never see it

  const { data, error } = readForm(form);
  if (error) return json(400, { error });

  try {
    const token = String(form.get("cf-turnstile-response") || "");
    if (!token || !(await isHuman(token, env.TURNSTILE_SECRET.trim(), request.headers.get("cf-connecting-ip"), url.hostname)))
      return json(400, { error: "The spam check didn't pass. Please try again." });
    await env.EMAIL.send(new EmailMessage(FROM, env.CONTACT_TO, buildMime({ from: FROM, to: env.CONTACT_TO, ...data })));
  } catch (err) {
    console.error("contact form failed:", err?.message);
    if (err instanceof BadSecret) return json(503, { error: "The form has a setup problem on our side. Please email hello@dazmo.space instead." });
    return json(502, { error: "Your message didn't send. Please try again in a minute." });
  }
  return json(200, { ok: true });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === "/api/contact") return contact(request, env);
    return env.ASSETS.fetch(request);
  },
};
