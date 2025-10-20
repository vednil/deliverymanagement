"use client";

import { useState, useEffect } from 'react';
import TriPaneLayout from '../../components/TriPaneLayout';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { backendBase } from '../../lib/api';

// Mock data for streams and boards
const streams = [
  { id: 'feature', name: 'Feature Development', color: 'bg-blue-500' },
  { id: 'support', name: 'Support & Maintenance', color: 'bg-green-500' },
  { id: 'devops', name: 'DevOps & Infrastructure', color: 'bg-purple-500' },
  { id: 'release', name: 'Release Management', color: 'bg-orange-500' },
];

const boards = [
  { id: 'feature-board', name: 'Feature Board', stream: 'feature', issues: 23, inProgress: 8 },
  { id: 'support-board', name: 'Support Board', stream: 'support', issues: 15, inProgress: 5 },
];

const team = [
  { id: '1', name: 'Alice Johnson', role: 'Senior Developer', avatar: 'AJ' },
  { id: '2', name: 'Bob Smith', role: 'QA Engineer', avatar: 'BS' },
  { id: '3', name: 'Carol Davis', role: 'DevOps Engineer', avatar: 'CD' },
  { id: '4', name: 'David Wilson', role: 'Developer', avatar: 'DW' },
];

export default function WorkspacePage() {
  const [selectedStream, setSelectedStream] = useState('feature');
  const [selectedBoard, setSelectedBoard] = useState('feature-board');
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [rightTab, setRightTab] = useState<'daily' | 'summary' | 'agents'>('daily');
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Load calendar events
  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${backendBase}/api/portal/calendar`);
        const data = await response.json();
        setEvents(data || []);
      } catch (error) {
        console.error('Failed to load events:', error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  // Left Panel: Streams, Boards, Filters
  const leftPanel = (
    <div className="space-y-6">
      {/* Streams */}
      <div>
        <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Streams</h3>
        <div className="space-y-2">
          {streams.map((stream) => (
            <button
              key={stream.id}
              onClick={() => setSelectedStream(stream.id)}
              className={`w-full text-left p-3 rounded-lg border transition-colors ${
                selectedStream === stream.id
                  ? 'border-[rgb(var(--primary))] bg-[rgb(var(--primary))]/10'
                  : 'border-[rgb(var(--border))] hover:border-[rgb(var(--primary))]/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${stream.color}`} />
                <span className="text-sm font-medium">{stream.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Boards */}
      <div>
        <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Boards</h3>
        <div className="space-y-2">
          {boards
            .filter(board => board.stream === selectedStream)
            .map((board) => (
              <button
                key={board.id}
                onClick={() => setSelectedBoard(board.id)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedBoard === board.id
                    ? 'border-[rgb(var(--primary))] bg-[rgb(var(--primary))]/10'
                    : 'border-[rgb(var(--border))] hover:border-[rgb(var(--primary))]/50'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-sm font-medium">{board.name}</div>
                  <div className="text-xs text-[rgb(var(--text))]/60">
                    {board.issues} issues • {board.inProgress} in progress
                  </div>
                </div>
              </button>
            ))}
        </div>
      </div>

      {/* Team Members */}
      <div>
        <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Team</h3>
        <div className="space-y-2">
          <button
            onClick={() => setSelectedMember(null)}
            className={`w-full text-left p-2 rounded-lg transition-colors ${
              selectedMember === null
                ? 'bg-[rgb(var(--primary))]/10 text-[rgb(var(--primary))]'
                : 'hover:bg-[rgb(var(--border))]/50'
            }`}
          >
            <span className="text-sm">All Members</span>
          </button>
          {team.map((member) => (
            <button
              key={member.id}
              onClick={() => setSelectedMember(member.id)}
              className={`w-full text-left p-2 rounded-lg transition-colors ${
                selectedMember === member.id
                  ? 'bg-[rgb(var(--primary))]/10 text-[rgb(var(--primary))]'
                  : 'hover:bg-[rgb(var(--border))]/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[rgb(var(--primary))] flex items-center justify-center text-white text-xs font-medium">
                  {member.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium">{member.name}</div>
                  <div className="text-xs text-[rgb(var(--text))]/60">{member.role}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Quick Actions</h3>
        <div className="space-y-2">
          <Button size="sm" variant="outline" className="w-full justify-start">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Event
          </Button>
          <Button size="sm" variant="outline" className="w-full justify-start">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );

  // Center Panel: Calendar/Board View
  const centerPanel = (
    <div className="h-full p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[rgb(var(--text))] mb-2">Workspace</h1>
        <p className="text-[rgb(var(--text))]/60">
          {streams.find(s => s.id === selectedStream)?.name} • {boards.find(b => b.id === selectedBoard)?.name}
        </p>
      </div>

      {/* Calendar Grid Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Calendar View</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="text-center text-sm font-medium text-[rgb(var(--text))]/60 p-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }, (_, i) => (
              <div key={i} className="aspect-square border border-[rgb(var(--border))] rounded-lg p-2 hover:bg-[rgb(var(--border))]/50 transition-colors">
                <div className="text-sm font-medium">{i + 1}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Right Panel: Daily/Summary/Agents
  const rightPanel = (
    <div className="space-y-4">
      {/* Tab Navigation */}
      <div className="flex border-b border-[rgb(var(--border))]">
        {[
          { id: 'daily', label: 'Daily' },
          { id: 'summary', label: 'Summary' },
          { id: 'agents', label: 'Agents' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setRightTab(tab.id as any)}
            className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
              rightTab === tab.id
                ? 'border-[rgb(var(--primary))] text-[rgb(var(--primary))]'
                : 'border-transparent text-[rgb(var(--text))]/60 hover:text-[rgb(var(--text))]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {rightTab === 'daily' && (
        <div>
          <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Today's Schedule</h3>
          <div className="space-y-2">
            {team.map(member => (
              <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg bg-[rgb(var(--border))]/20">
                <div className="w-8 h-8 rounded-full bg-[rgb(var(--primary))] flex items-center justify-center text-white text-xs font-medium">
                  {member.avatar}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{member.name}</div>
                  <div className="text-xs text-[rgb(var(--text))]/60">Available</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {rightTab === 'summary' && (
        <div>
          <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Team Capacity</h3>
          <div className="space-y-3">
            {team.map(member => (
              <div key={member.id} className="p-3 rounded-lg border border-[rgb(var(--border))]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{member.name}</span>
                  <span className="text-xs text-[rgb(var(--text))]/60">85%</span>
                </div>
                <div className="w-full bg-[rgb(var(--border))] rounded-full h-2">
                  <div className="bg-[rgb(var(--primary))] h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {rightTab === 'agents' && (
        <div>
          <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">AI Agents</h3>
          <div className="space-y-3">
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm font-medium">Delivery Orchestrator</span>
                </div>
                <p className="text-xs text-[rgb(var(--text))]/60">Monitoring sprint health</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <span className="text-sm font-medium">Risk Agent</span>
                </div>
                <p className="text-xs text-[rgb(var(--text))]/60">3 risks identified</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <TriPaneLayout
      leftPanel={leftPanel}
      centerPanel={centerPanel}
      rightPanel={rightPanel}
      leftTitle="Sources"
      rightTitle="Studio"
    />
  );
}
