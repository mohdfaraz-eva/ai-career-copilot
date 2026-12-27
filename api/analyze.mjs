import { analyze } from '../lib/copilot.mjs';
export default async function handler(req,res) {
  if (req.method !== 'POST') return res.status(405).json({error:'Use POST.'});
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    return res.status(200).json(await analyze(body));
  } catch (error) {
    return res.status(400).json({error:error.name === 'TimeoutError' ? 'The request timed out. Please retry.' : error.message});
  }
}
