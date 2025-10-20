"use client";
import { useEffect, useState } from 'react';
import { backendBase } from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import TriPaneLayout from '../../components/TriPaneLayout';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function CalendarPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [memberId, setMemberId] = useState<string>('u1');
  const [title, setTitle] = useState('');
  const [dateRange, setDateRange] = useState<{start: string, end: string}>({start: '', end: ''});
  const [dateRangeValue, setDateRangeValue] = useState<[Date | null, Date | null]>([null, null]);
  const [type, setType] = useState<'leave' | 'public-holiday' | 'training' | 'other'>('leave');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date>(() => {
    const d = new Date(); d.setDate(1); d.setHours(0,0,0,0); return d;
  });
  const [team, setTeam] = useState<any[]>([]);
  const [viewMode, setViewMode] = useState<'month' | 'day' | 'member'>('month');
  const [selectedDay, setSelectedDay] = useState<string>(new Date().toISOString().slice(0, 10));
  const [selectedMember, setSelectedMember] = useState<string>('u1');
  const [typeFilter, setTypeFilter] = useState<Record<string, boolean>>({ 'leave': true, 'public-holiday': true, 'training': true, 'other': true });
  const [monthSpan, setMonthSpan] = useState<1 | 3>(1);
  const [panelTab, setPanelTab] = useState<'daily' | 'summary'>('daily');
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [expandedDays, setExpandedDays] = useState<Set<string>>(new Set());
  const [showWeekends, setShowWeekends] = useState(false);

  useEffect(() => {
    fetch(`${backendBase}/api/portal/calendar`).then((r) => r.json()).then((d) => setEvents(d.events || []));
    fetch(`${backendBase}/api/portal/team`).then((r) => r.json()).then((d) => setTeam(d.members || []));
  }, []);

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    // Format date as YYYY-MM-DD in local timezone to avoid timezone issues
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    setDateRange({ start: dateStr, end: dateStr });
    setDateRangeValue([date, date]);
    setShowAddDialog(true);
  };

  const handleMoreEventsClick = (date: Date, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent day click
    const dateKey = date.toISOString().slice(0, 10);
    setExpandedDays(prev => {
      const newSet = new Set(prev);
      if (newSet.has(dateKey)) {
        newSet.delete(dateKey);
      } else {
        newSet.add(dateKey);
      }
      return newSet;
    });
  };

  const add = async () => {
    const [startDate, endDate] = dateRangeValue;
    if (!startDate || !endDate) return;
    
    const body = { memberId, title, start: startDate.toISOString(), end: endDate.toISOString(), type };
    const res = await fetch(`${backendBase}/api/portal/calendar`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const ev = await res.json();
    setEvents((prev) => [...prev, ev]);
    setShowAddDialog(false);
    setTitle('');
    setDateRange({start: '', end: ''});
    setDateRangeValue([null, null]);
    window.dispatchEvent(new Event('capacity-updated'));
  };
  const remove = async (id: string) => {
    await fetch(`${backendBase}/api/portal/calendar/${id}`, { method: 'DELETE' });
    setEvents((prev) => prev.filter((e) => e.id !== id));
    window.dispatchEvent(new Event('capacity-updated'));
  };

  const monthLabel = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(month);
  const monthsToShow: Date[] = (() => {
    if (monthSpan === 3) {
      return [-1, 0, 1].map((off) => { const d = new Date(month); d.setMonth(month.getMonth() + off); return d; });
    }
    return [new Date(month)];
  })();
  const isSameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const within = (d: Date, start: Date, end: Date) => d >= start && d <= end;
  const overlapsMonth = (e: any) => {
    const start = new Date(e.start);
    const end = new Date(e.end);
    const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
    const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);
    return start <= monthEnd && end >= monthStart;
  };
  const workingDaysOverlapDays = (start: Date, end: Date, monthStart: Date, monthEnd: Date) => {
    const overlapStart = new Date(Math.max(start.getTime(), monthStart.getTime()));
    const overlapEnd = new Date(Math.min(end.getTime(), monthEnd.getTime()));
    let days = 0;
    for (let d = new Date(overlapStart); d <= overlapEnd; d.setDate(d.getDate() + 1)) {
      if (d.getDay() >= 1 && d.getDay() <= 5) days++;
    }
    return days;
  };
  const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
  const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const colorFor = (type: string) => {
    const colors = { 'leave': '#ef4444', 'public-holiday': '#f59e0b', 'training': '#3b82f6', 'other': '#8b5cf6' };
    return colors[type as keyof typeof colors] || '#6b7280';
  };



  // Right Panel: Details
  const rightPanel = (
    <div className="space-y-4">
      {/* Tab Navigation */}
      <div className="flex border-b border-[rgb(var(--border))]">
        {[
          { id: 'daily', label: 'Daily' },
          { id: 'summary', label: 'Summary' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setPanelTab(tab.id as any)}
            className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
              panelTab === tab.id
                ? 'border-[rgb(var(--primary))] text-[rgb(var(--primary))]'
                : 'border-transparent text-[rgb(var(--text))]/60 hover:text-[rgb(var(--text))]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {panelTab === 'daily' && (
        <div className="h-full flex flex-col">
          <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Daily Events</h3>
          <div className="flex-1 overflow-y-auto">
            {(() => {
              // Generate next 30 days starting from today
              const today = new Date();
              const days = [];
              for (let i = 0; i < 30; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() + i);
                days.push(date);
              }

              return days.map((day, dayIndex) => {
                const dayEvents = events.filter((e) => {
                  const start = new Date(e.start);
                  const end = new Date(e.end);
                  const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate());
                  const eventStart = new Date(start.getFullYear(), start.getMonth(), start.getDate());
                  const eventEnd = new Date(end.getFullYear(), end.getMonth(), end.getDate());
                  const isInRange = dayStart >= eventStart && dayStart <= eventEnd;
                  return isInRange && typeFilter[e.type] !== false;
                });

                const isToday = day.toDateString() === new Date().toDateString();
                const dayLabel = day.toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                });

                return (
                  <div key={dayIndex} className="mb-4">
                    <div className={`text-sm font-medium mb-2 px-2 py-1 rounded ${
                      isToday 
                        ? 'bg-[rgb(var(--primary))]/10 text-[rgb(var(--primary))]' 
                        : 'text-[rgb(var(--text))]/80'
                    }`}>
                      {dayLabel} {isToday && '(Today)'}
                    </div>
                    <div className="space-y-2">
                      {dayEvents.length > 0 ? (
                        dayEvents.map((e, idx) => (
                          <div key={e.id || idx} className="flex items-center justify-between p-3 rounded-lg border border-[rgb(var(--border))] hover:bg-[rgb(var(--border))]/20 transition-colors">
                            <div className="flex items-center gap-3">
                              <span className="inline-block w-3 h-3 rounded-full" style={{ background: colorFor(e.type) }} />
                              <div className="flex flex-col">
                                <span className="text-sm font-medium">{e.title}</span>
                                <span className="text-xs text-[rgb(var(--text))]/60">{e.memberId}</span>
                              </div>
                            </div>
                            {e.id && (
                              <Button size="sm" variant="secondary" onClick={() => remove(e.id)} className="text-xs">
                                Remove
                              </Button>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="text-xs text-[rgb(var(--text))]/40 px-3 py-2 italic">
                          No events
                        </div>
                      )}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}

      {panelTab === 'summary' && (
        <div>
          <h3 className="text-sm font-medium text-[rgb(var(--text))] mb-3">Team Summary</h3>
          <div className="space-y-3">
            {team.map((m) => {
              const daysOff = events.filter(overlapsMonth).filter((e) => e.memberId === m.id || e.memberId === '*')
                .reduce((acc, e) => acc + workingDaysOverlapDays(new Date(e.start), new Date(e.end), monthStart, monthEnd), 0);
              return (
                <div key={m.id} className="p-3 rounded-lg border border-[rgb(var(--border))]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{m.name}</span>
                    <span className="text-xs text-[rgb(var(--text))]/60">{daysOff} days off</span>
                  </div>
                  <div className="w-full bg-[rgb(var(--border))] rounded-full h-2">
                    <div className="bg-[rgb(var(--primary))] h-2 rounded-full" style={{ width: `${Math.min((daysOff / 20) * 100, 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  // Left Panel: Calendar View
  const leftPanel = (
    <div className="h-full p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[rgb(var(--text))] mb-2">Team Calendar</h1>
        <p className="text-[rgb(var(--text))]/60">Click on any day to add an event</p>
      </div>

      <Card>
        <CardHeader>
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-medium">{monthLabel}</div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => { const d = new Date(month); d.setMonth(d.getMonth() - 1); setMonth(d); }}>Prev</Button>
              <Button variant="secondary" size="sm" onClick={() => { const d = new Date(); d.setDate(1); setMonth(d); }}>Today</Button>
              <Button variant="secondary" size="sm" onClick={() => { const d = new Date(month); d.setMonth(d.getMonth() + 1); setMonth(d); }}>Next</Button>
              <Button 
                variant={showWeekends ? "primary" : "secondary"} 
                size="sm" 
                onClick={() => setShowWeekends(!showWeekends)}
              >
                {showWeekends ? 'Hide Weekends' : 'Show Weekends'}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {monthsToShow.map((m, mi) => {
            const firstDay = new Date(m.getFullYear(), m.getMonth(), 1);
            const startGrid = new Date(firstDay);
            startGrid.setDate(1 - ((firstDay.getDay() + 6) % 7));
            const days: Date[] = [];
            for (let i = 0; i < 42; i++) { const d = new Date(startGrid); d.setDate(startGrid.getDate() + i); days.push(d); }
            const label = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(m);
            return (
              <div key={mi} className="mb-6">
                {monthSpan > 1 && <div className="text-lg font-semibold mb-3">{label}</div>}
                <div className={`grid text-xs text-[rgb(var(--text))]/60 mb-2 ${showWeekends ? 'grid-cols-7' : 'grid-cols-5'}`}>
                  {showWeekends 
                    ? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((w) => (<div key={w} className="px-2 py-1 text-center">{w}</div>))
                    : ['Mon','Tue','Wed','Thu','Fri'].map((w) => (<div key={w} className="px-2 py-1 text-center">{w}</div>))
                  }
                </div>
                <div className={`grid gap-1 ${showWeekends ? 'grid-cols-7' : 'grid-cols-5'}`}>
                  {days.filter(d => showWeekends || (d.getDay() >= 1 && d.getDay() <= 5)).map((d, di) => {
                    const isCurrentMonth = d.getMonth() === m.getMonth();
                    const isToday = isSameDay(d, new Date());
                    const dayEvents = events.filter((e) => {
                      const start = new Date(e.start);
                      const end = new Date(e.end);
                      // Normalize dates to compare only date parts (ignore time)
                      const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
                      const eventStart = new Date(start.getFullYear(), start.getMonth(), start.getDate());
                      const eventEnd = new Date(end.getFullYear(), end.getMonth(), end.getDate());
                      const isInRange = dayStart >= eventStart && dayStart <= eventEnd;
                      return isInRange;
                    });
                    const dateKey = d.toISOString().slice(0, 10);
                    const isExpanded = expandedDays.has(dateKey);
                    const eventsToShow = isExpanded ? dayEvents : dayEvents.slice(0, 2);
                    
                    return (
                      <div 
                        key={di} 
                        onClick={() => handleDayClick(d)}
                        className={`border border-[rgb(var(--border))] rounded-lg p-2 hover:bg-[rgb(var(--border))]/50 transition-all duration-200 cursor-pointer ${!isCurrentMonth ? 'opacity-30' : ''} ${isToday ? 'bg-[rgb(var(--primary))]/10 border-[rgb(var(--primary))]' : ''} ${isExpanded ? 'min-h-32' : 'aspect-square'}`}
                      >
                        <div className="text-sm font-medium">{d.getDate()}</div>
                        <div className="space-y-1 mt-1">
                          {eventsToShow.map((e, idx) => (
                            <div key={idx} className="text-xs p-1 rounded" style={{ background: colorFor(e.type) + '20', color: colorFor(e.type) }}>
                              {e.title} · {e.memberId}
                            </div>
                          ))}
                          {dayEvents.length > 2 && !isExpanded && (
                            <div 
                              className="text-xs text-[rgb(var(--primary))] hover:text-[rgb(var(--primary))]/80 cursor-pointer font-medium"
                              onClick={(e) => handleMoreEventsClick(d, e)}
                            >
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                          {isExpanded && dayEvents.length > 2 && (
                            <div 
                              className="text-xs text-[rgb(var(--primary))] hover:text-[rgb(var(--primary))]/80 cursor-pointer font-medium"
                              onClick={(e) => handleMoreEventsClick(d, e)}
                            >
                              Show less
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {events.length === 0 ? (
            <p className="text-sm text-[rgb(var(--text))]/60 text-center py-8">No events yet. Click on any day to add your first event.</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <>
      <div className="flex h-screen bg-[rgb(var(--bg))]">
        {/* Calendar Column - 75% width */}
        <div className={`transition-all duration-300 ${rightPanelCollapsed ? 'w-full' : 'w-3/4'}`}>
          {leftPanel}
        </div>

        {/* Resize Handle */}
        {!rightPanelCollapsed && (
          <div className="w-1 bg-[rgb(var(--border))] hover:bg-[rgb(var(--primary))] cursor-col-resize transition-colors" />
        )}

        {/* Details Column - 25% width */}
        <div className={`bg-[rgb(var(--card))] border-l border-[rgb(var(--border))] flex flex-col transition-all duration-300 ${
          rightPanelCollapsed ? 'w-12' : 'w-1/4'
        }`}>
          <div className="p-4 border-b border-[rgb(var(--border))] flex items-center justify-between">
            {!rightPanelCollapsed && <h2 className="font-semibold text-[rgb(var(--text))]">Details</h2>}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}
              className="p-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {rightPanelCollapsed ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                )}
              </svg>
            </Button>
          </div>
          
          {rightPanelCollapsed ? (
            /* Collapsed State - Single Summary Icon */
            <div className="flex-1 p-2 flex justify-center items-start pt-4 relative">
              <div 
                className="relative"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setRightPanelCollapsed(false);
                    setPanelTab('daily');
                  }}
                  className="w-10 h-10 p-2 flex items-center justify-center"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </Button>
                
                {/* Custom Tooltip */}
                {showTooltip && (
                  <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 z-50">
                    <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
                      Details
                      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-900"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Expanded State - Full Content */
            <div className="flex-1 overflow-auto p-4">
              {rightPanel}
            </div>
          )}
        </div>
      </div>

      {/* Add Event Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[rgb(var(--card))] rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-lg font-semibold text-[rgb(var(--text))] mb-4">Add Event</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[rgb(var(--text))] mb-1">Member</label>
                <select value={memberId} onChange={(e) => setMemberId(e.target.value)} className="w-full border border-[rgb(var(--border))] rounded-md px-3 py-2 bg-[rgb(var(--card))] text-[rgb(var(--text))]">
                  {team.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[rgb(var(--text))] mb-1">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-[rgb(var(--border))] rounded-md px-3 py-2 bg-[rgb(var(--card))] text-[rgb(var(--text))]" placeholder="Event title" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[rgb(var(--text))] mb-1">Date Range</label>
                <DatePicker
                  selectsRange={true}
                  startDate={dateRangeValue[0]}
                  endDate={dateRangeValue[1]}
                  onChange={(update) => {
                    setDateRangeValue(update);
                    if (update[0] && update[1]) {
                      const startStr = update[0].toISOString().slice(0, 10);
                      const endStr = update[1].toISOString().slice(0, 10);
                      setDateRange({ start: startStr, end: endStr });
                    }
                  }}
                  isClearable={true}
                  placeholderText="Select date range"
                  className="w-full border border-[rgb(var(--border))] rounded-md px-3 py-2 bg-[rgb(var(--card))] text-[rgb(var(--text))]"
                  wrapperClassName="w-full"
                  dateFormat="yyyy-MM-dd"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[rgb(var(--text))] mb-1">Type</label>
                <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full border border-[rgb(var(--border))] rounded-md px-3 py-2 bg-[rgb(var(--card))] text-[rgb(var(--text))]">
                  <option value="leave">Leave</option>
                  <option value="public-holiday">Public Holiday</option>
                  <option value="training">Training</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={add} className="flex-1" disabled={!title || !dateRangeValue[0] || !dateRangeValue[1]}>Add Event</Button>
                <Button variant="secondary" onClick={() => {
                  setShowAddDialog(false);
                  setTitle('');
                  setDateRange({start: '', end: ''});
                  setDateRangeValue([null, null]);
                }}>Cancel</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}