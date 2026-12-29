process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

export default async function handler(req, res) {
  const q = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  if (req.method === "DELETE") {
    const r = await fetch("https://max.ru" + q, {
      method: "DELETE",
      headers: { "Authorization": req.headers.authorization || "" }
    });
    return res.status(r.status).send(await r.text());
  }
  if (req.method !== "POST") return res.status(200).send("MAX мост работает");
  const r = await fetch("https://max.ru" + q, {
    method: "POST",
    headers: {
      "Authorization": req.headers.authorization || "",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(req.body)
  });
  res.status(r.status).send(await r.text());
}
