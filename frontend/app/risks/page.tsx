"use client";
import { useState } from 'react';
import { postJson } from '../../lib/api';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { download, toCsv } from '../../lib/export';
import { backendBase } from '../../lib/api';
import Skeleton from '../../components/ui/Skeleton';
import SeverityBadge from '../../components/ui/SeverityBadge';

export default function RisksPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [view, setView] = useState<'cards' | 'table'>('cards');
  const [notice, setNotice] = useState('');
  const [stream, setStream] = useState('support');

  const run = async () => {
    try {
      setLoading(true);
      const endpoint = `${backendBase}/api/streams/${encodeURIComponent(stream)}/risks`;
      const data = await fetch(endpoint, { method: 'POST' }).then((r) => r.json());
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  const exportCsv = () => {
    const rows = result?.risks || [];
    const csv = toCsv(rows, ['id', 'title', 'severity', 'owner', 'mitigation']);
    download('risks.csv', csv, 'text/csv;charset=utf-8');
    setNotice('Exported CSV');
    setTimeout(() => setNotice(''), 1500);
  };

  return (
    <main>
      <Card>
        <CardHeader>
          <CardTitle>Risk & Delay Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 items-center">
            <select value={stream} onChange={(e) => setStream(e.target.value)} className="text-sm border border-base rounded px-2 py-1 bg-[rgb(var(--card))]">
              <option value="support">Support</option>
              <option value="feature">Feature</option>
              <option value="devops">DevOps</option>
              <option value="release">Release</option>
            </select>
            <Button onClick={run} loading={loading}>Analyze Risks</Button>
            <Button variant="secondary" onClick={() => setView(view === 'cards' ? 'table' : 'cards')} disabled={!result}>
              View: {view === 'cards' ? 'Cards' : 'Table'}
            </Button>
            <Button variant="secondary" onClick={exportCsv} disabled={!result}>Export CSV</Button>
          </div>
          {notice && <div className="mt-3 text-xs text-gray-500">{notice}</div>}
          {!result && !loading ? (
            <p className="mt-4 text-sm text-gray-600">No data yet.</p>
          ) : loading ? (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
            </div>
          ) : Array.isArray(result.risks) ? (
            view === 'cards' ? (
              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.risks.map((r: any) => (
                  <li key={r.id} className="rounded-lg border border-base card-surface p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">{r.title}</div>
                      <SeverityBadge level={r.severity} />
                    </div>
                    <div className="mt-2 text-xs text-gray-500">Owner: {r.owner || '-'}</div>
                    {r.mitigation && <div className="mt-2 text-xs">Mitigation: {r.mitigation}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left border-b border-base">
                      <th className="py-2 pr-4">ID</th>
                      <th className="py-2 pr-4">Title</th>
                      <th className="py-2 pr-4">Severity</th>
                      <th className="py-2 pr-4">Owner</th>
                      <th className="py-2 pr-4">Mitigation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.risks.map((r: any) => (
                      <tr key={r.id} className="border-b border-base">
                        <td className="py-2 pr-4 text-xs text-gray-500">{r.id}</td>
                        <td className="py-2 pr-4">{r.title}</td>
                        <td className="py-2 pr-4">{r.severity}</td>
                        <td className="py-2 pr-4">{r.owner || '-'}</td>
                        <td className="py-2 pr-4 max-w-[28rem] truncate" title={r.mitigation || ''}>{r.mitigation || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            <pre className="mt-4 whitespace-pre-wrap text-xs text-gray-800">{JSON.stringify(result, null, 2)}</pre>
          )}
        </CardContent>
      </Card>
    </main>
  );
}


