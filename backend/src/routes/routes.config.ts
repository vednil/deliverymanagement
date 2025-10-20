import { Router } from 'express';

export const router = Router();

router.get('/', (_req, res) => {
  res.json({
    jira: Boolean(process.env.JIRA_BASE_URL && process.env.JIRA_API_TOKEN),
    github: Boolean(process.env.GITHUB_TOKEN),
    confluence: Boolean(process.env.CONFLUENCE_BASE_URL && process.env.CONFLUENCE_API_TOKEN),
    slack: Boolean(process.env.SLACK_BOT_TOKEN),
    vectorDb: process.env.VECTOR_DB_PROVIDER || 'memory',
  });
});



