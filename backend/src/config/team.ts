export type TeamMember = {
  id: string;
  name: string;
  role: 'dev' | 'qa' | 'devops';
  weeklyCapacityHours?: number; // default 40
};

export type L3Roster = {
  sprintLengthDays: number; // e.g., 14
  rotation: string[]; // member ids in rotation order
};

export const teamMembers: TeamMember[] = Array.from({ length: 14 }).map((_, i) => ({
  id: `u${i + 1}`,
  name: `Member ${i + 1}`,
  role: i % 7 === 0 ? 'qa' : 'dev',
  weeklyCapacityHours: 40
}));

export const l3Roster: L3Roster = {
  sprintLengthDays: 14,
  rotation: teamMembers.slice(0, 4).map((m) => m.id)
};

export type CalendarEvent = {
  id: string;
  memberId: string; // '*' means applies to all (e.g., public holiday)
  title: string;
  start: string; // ISO
  end: string; // ISO
  type: 'leave' | 'public-holiday' | 'training' | 'other';
};

// Mock events: empty by default
export const events: CalendarEvent[] = [];

function clampDate(d: Date) {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

function workingDaysOverlapDays(aStart: Date, aEnd: Date, bStart: Date, bEnd: Date): number {
  const start = new Date(Math.max(aStart.getTime(), bStart.getTime()));
  const end = new Date(Math.min(aEnd.getTime(), bEnd.getTime()));
  if (end < start) return 0;
  let days = 0;
  const cur = clampDate(start);
  const endDay = clampDate(end);
  while (cur <= endDay) {
    const dow = cur.getDay();
    if (dow !== 0 && dow !== 6) days++;
    cur.setDate(cur.getDate() + 1);
  }
  return days;
}

export function computeCapacity(
  sprintStart: Date,
  sprintDays: number,
  perMemberWeeklyHours = 40
): { totalHours: number; perMember: Record<string, number> } {
  const sprintEnd = new Date(sprintStart);
  sprintEnd.setDate(sprintEnd.getDate() + sprintDays - 1);
  const perMember: Record<string, number> = {};
  for (const m of teamMembers) {
    const base = m.weeklyCapacityHours ?? perMemberWeeklyHours;
    const perDay = base / 5; // working days only
    let workingDays = 0;
    const cur = new Date(sprintStart);
    while (cur <= sprintEnd) {
      const dow = cur.getDay();
      if (dow !== 0 && dow !== 6) workingDays++;
      cur.setDate(cur.getDate() + 1);
    }
    let hours = Math.round(perDay * workingDays);
    // subtract personal leaves
    for (const ev of events) {
      if (ev.memberId === m.id || ev.memberId === '*') {
        if (ev.type === 'leave' || ev.type === 'public-holiday') {
          const ov = workingDaysOverlapDays(new Date(ev.start), new Date(ev.end), sprintStart, sprintEnd);
          hours -= Math.round(perDay * ov);
        }
      }
    }
    if (hours < 0) hours = 0;
    perMember[m.id] = hours;
  }
  const totalHours = Object.values(perMember).reduce((a, b) => a + b, 0);
  return { totalHours, perMember };
}

export function addCalendarEvent(e: Omit<CalendarEvent, 'id'>): CalendarEvent {
  const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const ev: CalendarEvent = { id, ...e };
  events.push(ev);
  return ev;
}

export function removeCalendarEvent(id: string): boolean {
  const idx = events.findIndex((e) => e.id === id);
  if (idx >= 0) {
    events.splice(idx, 1);
    return true;
  }
  return false;
}


