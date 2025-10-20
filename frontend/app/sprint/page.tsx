"use client";
import { useState } from 'react';
import { postJson } from '../../lib/api';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { download, sprintToMarkdown, toCsv } from '../../lib/export';
import { backendBase } from '../../lib/api';
import Skeleton from '../../components/ui/Skeleton';
import KpiStrip from '../../components/KpiStrip';
import SeverityBadge from '../../components/ui/SeverityBadge';

export default function SprintHealthPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [notice, setNotice] = useState('');

  const [stream, setStream] = useState('feature');

  const run = async () => {
    try {
      setLoading(true);
      const endpoint = `${backendBase}/api/streams/${encodeURIComponent(stream)}/summary`;
      const res = await fetch(endpoint, { method: 'POST' });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  const exportMd = () => {
    if (!result) return;
    const md = sprintToMarkdown(result);
    download(`daily-summary-${result.date || 'today'}.md`, md, 'text/markdown;charset=utf-8');
    setNotice('Exported Markdown');
    setTimeout(() => setNotice(''), 1500);
  };

  const exportCsv = () => {
    if (!result) return;
    const rows = Array.isArray(result.risks) ? result.risks : [];
    const csv = toCsv(rows, ['id', 'title', 'severity', 'owner', 'mitigation']);
    download(`risks-${result.date || 'today'}.csv`, csv, 'text/csv;charset=utf-8');
    setNotice('Exported CSV');
    setTimeout(() => setNotice(''), 1500);
  };

  return (
    <main>
      <Card>
        <CardHeader>
          <CardTitle>Sprint Health Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 items-center">
            <select value={stream} onChange={(e) => setStream(e.target.value)} className="text-sm border border-base rounded px-2 py-1 bg-[rgb(var(--card))]">
              <option value="feature">Feature</option>
              <option value="support">Support</option>
              <option value="devops">DevOps</option>
              <option value="release">Release</option>
            </select>
            <Button onClick={run} loading={loading}>Generate Daily Summary</Button>
            <Button variant="secondary" onClick={exportMd} disabled={!result}>Export MD</Button>
            <Button variant="secondary" onClick={exportCsv} disabled={!result}>Export CSV</Button>
          </div>
          {notice && <div className="mt-3 text-xs text-gray-500">{notice}</div>}
          {!result && !loading ? (
            <p className="mt-4 text-sm text-gray-600">No data yet.</p>
          ) : loading ? (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-3">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </div>
              <div className="space-y-3">
                <Skeleton className="h-20" />
                <Skeleton className="h-24" />
              </div>
            </div>
          ) : result.summary ? (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-3">
                <div className="rounded-lg border border-base card-surface p-4">
                  <div className="text-xs text-gray-500">{result.date}</div>
                  <p className="mt-1 text-sm">{result.summary}</p>
                </div>
                <KpiStrip
                  items={[
                    { label: 'Completed', value: result?.velocity?.completed ?? '-' },
                    { label: 'Planned', value: result?.velocity?.planned ?? '-' },
                    { label: 'Risk Count', value: Array.isArray(result?.risks) ? result.risks.length : 0 },
                    { label: 'Actions', value: Array.isArray(result?.actions) ? result.actions.length : 0 }
                  ]}
                />
                <div className="rounded-lg border border-base card-surface p-4">
                  <div className="text-sm font-medium">Actions</div>
                  {Array.isArray(result.actions) && result.actions.length > 0 ? (
                    <ul className="mt-2 space-y-2">
                      {result.actions.map((a: any, idx: number) => (
                        <li key={idx} className="flex items-center justify-between text-sm">
                          <span>{a.title}</span>
                          <span className="text-xs text-gray-500">{a.assignee || '-'} · {a.dueDate || '-'}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs text-gray-500">No actions.</p>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-lg border border-base card-surface p-4">
                  <div className="text-sm font-medium">Velocity</div>
                  <div className="mt-2 flex items-end gap-3">
                    <div className="text-2xl font-semibold">{result?.velocity?.completed ?? '-'}<span className="text-sm font-normal text-gray-500"> / {result?.velocity?.planned ?? '-'}</span></div>
                  </div>
                </div>
                <div className="rounded-lg border border-base card-surface p-4">
                  <div className="text-sm font-medium">Risks</div>
                  {Array.isArray(result.risks) && result.risks.length > 0 ? (
                    <ul className="mt-2 space-y-2">
                      {result.risks.map((r: any) => (
                        <li key={r.id} className="text-sm">
                          <span className="mr-2"><SeverityBadge level={r.severity} /></span>
                          {r.title}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs text-gray-500">No risks.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <pre className="mt-4 whitespace-pre-wrap text-xs text-gray-800">{JSON.stringify(result, null, 2)}</pre>
          )}
        </CardContent>
      </Card>
    </main>
  );
}


