import { Router } from 'express';
import { loadStreams } from '../config/streams';
import { deliveryOrchestrator } from '../services/agents/deliveryOrchestrator';
import { riskAgent } from '../services/agents/riskAgent';
import { addAgentLog } from '../services/logs/agentLogs';
import { fetchJiraJql } from '../services/connectors/jira';

export const router = Router();

router.get('/', (_req, res) => {
  res.json({ streams: loadStreams() });
});

router.post('/:key/summary', async (req, res) => {
  const { key } = req.params;
  const stream = loadStreams().find((s) => s.key === key);
  if (!stream) return res.status(404).json({ error: 'Stream not found' });
  const issues = stream.jira?.jql ? await fetchJiraJql(stream.jira.jql) : [];
  const result = await deliveryOrchestrator({ issues, pullRequests: [] });
  addAgentLog(`summary:${key}`, { stream, sample: true }, result); // minimal log
  res.json(result);
});

router.post('/:key/risks', async (req, res) => {
  const { key } = req.params;
  const stream = loadStreams().find((s) => s.key === key);
  if (!stream) return res.status(404).json({ error: 'Stream not found' });
  const issues = stream.jira?.jql ? await fetchJiraJql(stream.jira.jql) : [];
  const result = await riskAgent({ issues, blockers: [] });
  addAgentLog(`risks:${key}`, { stream, sample: true }, result);
  res.json(result);
});


