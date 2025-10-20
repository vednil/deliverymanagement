import { getPrisma } from '../db/prismaClient';

type AgentLog = {
  id: string;
  agent: string;
  input: unknown;
  output: unknown;
  createdAt: string;
};

const logs: AgentLog[] = [];

export async function addAgentLog(agent: string, input: unknown, output: unknown) {
  const createdAt = new Date().toISOString();
  const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  logs.unshift({ id, agent, input, output, createdAt });
  if (logs.length > 200) logs.pop();
  const prisma = getPrisma();
  if (prisma) {
    try {
      await prisma.agentLog.create({ data: { id, agent, input: input as any, output: output as any, createdAt: new Date(createdAt) } });
    } catch {
      // ignore persistence errors; in-memory log remains
    }
  }
}

export async function getAgentLogs(limit = 50): Promise<AgentLog[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.agentLog.findMany({ orderBy: { createdAt: 'desc' }, take: limit });
      return rows.map((r: any) => ({ id: r.id, agent: r.agent, input: r.input, output: r.output, createdAt: r.createdAt.toISOString() }));
    } catch {
      // fall back to memory
    }
  }
  return logs.slice(0, limit);
}


