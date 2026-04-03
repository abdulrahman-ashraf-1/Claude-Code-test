export default async function handler(req, res) {
  const { chatInput } = req.query;
  if (!chatInput) return res.status(400).json({ error: 'missing chatInput' });

  const url = `${process.env.N8N_WEBHOOK_URL}?chatInput=${encodeURIComponent(chatInput)}`;
  const upstream = await fetch(url, { method: 'GET' });
  const data = await upstream.json();
  res.status(200).json(data);
}
