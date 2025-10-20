import { Router } from 'express';

export const router = Router();

router.post('/webhook', async (req, res) => {
  // Basic echo stub, to be replaced with Slack SDK verification
  const { text } = req.body || {};
  res.json({ ok: true, echo: text || 'no text' });
});



