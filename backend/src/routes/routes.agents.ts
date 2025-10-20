import { Router } from 'express';
import { deliveryOrchestrator } from '../services/agents/deliveryOrchestrator';
import { releaseAgent } from '../services/agents/releaseAgent';
import { riskAgent } from '../services/agents/riskAgent';
import { addAgentLog, getAgentLogs } from '../services/logs/agentLogs';

export const router = Router();

router.post('/summarize', async (req, res) => {
  const result = await deliveryOrchestrator(req.body);
  addAgentLog('delivery-orchestrator', req.body, result);
  res.json(result);
});

router.post('/release-notes', async (req, res) => {
  const result = await releaseAgent(req.body);
  addAgentLog('release-agent', req.body, result);
  res.json(result);
});

router.post('/risks', async (req, res) => {
  const result = await riskAgent(req.body);
  addAgentLog('risk-agent', req.body, result);
  res.json(result);
});

router.get('/logs', async (_req, res) => {
  const logs = await getAgentLogs(50);
  res.json({ logs });
});



