"use client";
import { useEffect, useState } from 'react';
import { backendBase } from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import KpiStrip from '../../components/KpiStrip';

export default function DashboardPage() {
  const [streams, setStreams] = useState<any[]>([]);
  const [rels, setRels] = useState<{ initiatives: any[]; releases: any[] } | null>(null);
  const [capacity, setCapacity] = useState<any>(null);

  useEffect(() => {
    fetch(`${backendBase}/api/streams`).then((r) => r.json()).then((d) => setStreams(d.streams || []));
    fetch(`${backendBase}/api/portal/releases`).then((r) => r.json()).then(setRels);
    fetch(`${backendBase}/api/portal/capacity`).then((r) => r.json()).then(setCapacity);
  }, []);

  return (
    <main className="space-y-6">
      <KpiStrip
        items={[
          { label: 'Team Members', value: 14 },
          { label: 'Streams', value: streams.length },
          { label: 'Upcoming Releases', value: rels?.releases?.filter((x) => new Date(x.date) > new Date()).length || 0 },
          { label: 'Sprint Capacity (hrs)', value: capacity?.totalHours || '-' }
        ]}
      />

      <Card>
        <CardHeader><CardTitle>Initiatives</CardTitle></CardHeader>
        <CardContent>
          {!rels ? <p className="text-sm text-gray-600">Loading…</p> : (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {rels.initiatives.map((i) => (
                <li key={i.id} className="rounded border border-base card-surface p-3">
                  <div className="text-sm font-medium">{i.title}</div>
                  <div className="text-xs text-gray-500">Epics: {i.epicKeys.join(', ')}</div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Releases</CardTitle></CardHeader>
        <CardContent>
          {!rels ? <p className="text-sm text-gray-600">Loading…</p> : (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {rels.releases.map((r) => (
                <li key={r.id} className="rounded border border-base card-surface p-3">
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-gray-500">{new Date(r.date).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </main>
  );
}


