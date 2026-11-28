import { processAiRequest } from "../server/aiHandler";

export default async function handler(req: any, res: any) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const result = await processAiRequest(req.body || {});
  return res.status(result.status).json(result.body);
}
