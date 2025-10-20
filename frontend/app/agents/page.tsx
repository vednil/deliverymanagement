"use client";
import { useEffect, useState } from 'react';
import { backendBase } from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

type AgentLog = { id: string; agent: string; createdAt: string; input: unknown; output: unknown };

export default function AgentsPage() {
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const load = () => fetch(`${backendBase}/api/agents/logs`).then((r) => r.json()).then((d) => {
      const arr = Array.isArray(d.logs) ? d.logs : [];
      if (active) setLogs(arr);
    }).finally(() => active && setLoading(false));
    load();
    const id = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);
  return (
    <main>
      <Card>
        <CardHeader>
          <CardTitle>Agent Logs</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-gray-600">Loading…</p>
          ) : logs.length === 0 ? (
            <p className="text-sm text-gray-600">No logs yet. Trigger an agent from Sprint, Risks, or Release pages.</p>
          ) : (
            <ul className="space-y-3">
              {logs.map((l) => (
                <li key={l.id} className="rounded border p-3">
                  <div className="text-xs text-gray-500">{new Date(l.createdAt).toLocaleString()} · {l.agent}</div>
                  <pre className="mt-2 text-xs text-gray-800 whitespace-pre-wrap">{JSON.stringify(l.output, null, 2)}</pre>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </main>
  );
}


