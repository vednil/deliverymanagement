"use client";
import { useEffect, useState } from 'react';
import { backendBase } from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import KpiStrip from '../../components/KpiStrip';

export default function PlanningPage() {
  const [capacity, setCapacity] = useState<any>(null);
  const [team, setTeam] = useState<any>(null);
  useEffect(() => {
    fetch(`${backendBase}/api/portal/capacity`).then((r) => r.json()).then(setCapacity);
    fetch(`${backendBase}/api/portal/team`).then((r) => r.json()).then(setTeam);
  }, []);

  useEffect(() => {
    const refetch = () => {
      fetch(`${backendBase}/api/portal/capacity`).then((r) => r.json()).then(setCapacity);
    };
    window.addEventListener('capacity-updated', refetch as EventListener);
    return () => window.removeEventListener('capacity-updated', refetch as EventListener);
  }, []);
  return (
    <main className="space-y-6">
      <KpiStrip items={[{ label: 'Members', value: team?.members?.length || 0 }, { label: 'Sprint Capacity (hrs)', value: capacity?.totalHours || '-' }]} />
      <Card>
        <CardHeader><CardTitle>Capacity by Member</CardTitle></CardHeader>
        <CardContent>
          {!capacity || !team ? <p className="text-sm text-gray-600">Loading…</p> : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-base">
                    <th className="py-2 pr-4">Member</th>
                    <th className="py-2 pr-4">Role</th>
                    <th className="py-2 pr-4">Capacity (hrs)</th>
                  </tr>
                </thead>
                <tbody>
                  {team.members.map((m: any) => (
                    <tr key={m.id} className="border-b border-base">
                      <td className="py-2 pr-4">{m.name}</td>
                      <td className="py-2 pr-4">{m.role}</td>
                      <td className="py-2 pr-4">{capacity.perMember[m.id]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}


