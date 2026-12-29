process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(200).send("MAX мост работает");
  const q = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  const r = await fetch("https://platform-api.max.ru/messages"
 + q, {
    method: "POST",
    headers: {
      "Authorization": req.headers.authorization || "",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(req.body)
  });
  const text = await r.text();
  res.status(r.status).send(text);
}
