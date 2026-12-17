// Pure helpers: validation and message building.
const oneLine = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
const b64 = (s) => {
  let bin = "";
  for (const byte of new TextEncoder().encode(s)) bin += String.fromCharCode(byte);
  return btoa(bin);
};
// RFC 2047 encoded words, split on characters so each stays under 75 chars.
const header = (s) => {
  const out = [];
  let chunk = "";
  for (const ch of s) {
    if (new TextEncoder().encode(chunk + ch).length > 42) { out.push(chunk); chunk = ""; }
    chunk += ch;
  }
  out.push(chunk);
  return out.map((c) => `=?UTF-8?B?${b64(c)}?=`).join("\r\n ");
};

const TOPICS = { pilot: "Pilot", monthly: "Monthly films", notes: "Notes on a film", question: "Question", other: "Other" };

export function readForm(form) {
  const data = {
    name: oneLine(form.get("name"), 100),
    email: oneLine(form.get("email"), 200),
    brand: oneLine(form.get("brand"), 120),
    topic: Object.hasOwn(TOPICS, form.get("topic")) ? TOPICS[form.get("topic")] : "",
    about: oneLine(form.get("about"), 60),
    message: String(form.get("message") ?? "").trim().slice(0, 5000),
  };
  if (!data.name) return { error: "Please add your name." };
  if (!/^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\]+$/.test(data.email)) return { error: "Please check your email address." };
  if (!data.message) return { error: "Please add a message." };
  return { data };
}

export function buildMime({ from, to, name, email, brand, topic, about, message }) {
  const text = [`Name: ${name}`, `Email: ${email}`, ...(brand ? [`Brand: ${brand}`] : []), ...(topic ? [`Topic: ${topic}`] : []), ...(about ? [`From page: /${about}`] : []), "", message].join("\r\n");
  return [
    `From: "Dazmo contact form" <${from}>`,
    `To: <${to}>`,
    `Reply-To: ${header(name)} <${email}>`,
    `Subject: ${header(`Dazmo: ${brand || name}${topic ? ` (${topic})` : ""}`)}`,
    `Message-ID: <${crypto.randomUUID()}@dazmo.space>`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(text).replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");
}
