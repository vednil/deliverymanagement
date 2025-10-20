import { Router } from 'express';
import { teamMembers, l3Roster, computeCapacity, events, addCalendarEvent, removeCalendarEvent } from '../config/team';
import { getPrisma } from '../services/db/prismaClient';
import { initiatives, releases } from '../config/releases';
import { sites } from '../config/servers';

export const router = Router();

router.get('/team', (_req, res) => {
  res.json({ members: teamMembers, l3Roster });
});

router.get('/capacity', (req, res) => {
  const startIso = (req.query.start as string) || new Date().toISOString();
  const days = Number(req.query.days || 14);
  const cap = computeCapacity(new Date(startIso), days);
  res.json({ start: startIso, days, ...cap });
});

router.get('/calendar', (_req, res) => {
  const prisma = getPrisma();
  if (!prisma) return res.json({ events });
  prisma.calendarEvent
    .findMany({ orderBy: { start: 'asc' }, take: 500 })
    .then((rows: any[]) => res.json({ events: rows }))
    .catch(() => res.json({ events }));
});

router.post('/calendar', (req, res) => {
  const { memberId, title, start, end, type } = req.body || {};
  if (!memberId || !title || !start || !end || !type) return res.status(400).json({ error: 'Missing fields' });
  const prisma = getPrisma();
  if (!prisma) {
    const ev = addCalendarEvent({ memberId, title, start, end, type });
    return res.json(ev);
  }
  prisma.calendarEvent
    .create({ data: { memberId, title, start: new Date(start), end: new Date(end), type } })
    .then((ev: any) => res.json(ev))
    .catch(() => res.status(500).json({ error: 'Failed to save event' }));
});

router.delete('/calendar/:id', (req, res) => {
  const prisma = getPrisma();
  if (!prisma) {
    const ok = removeCalendarEvent(req.params.id);
    return res.json({ ok });
  }
  prisma.calendarEvent
    .delete({ where: { id: req.params.id } })
    .then(() => res.json({ ok: true }))
    .catch(() => res.json({ ok: false }));
});

router.get('/releases', (_req, res) => {
  res.json({ initiatives, releases });
});

router.get('/servers', (_req, res) => {
  res.json({ sites });
});


