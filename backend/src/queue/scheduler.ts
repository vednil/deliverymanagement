import cron from 'node-cron';

export function startSchedulers() {
  // Run every weekday at 9:00 AM
  cron.schedule('0 9 * * 1-5', () => {
    // Placeholder: enqueue daily summary job
    // In production, use BullMQ/Redis and workers
    // eslint-disable-next-line no-console
    console.log('[scheduler] Daily summary trigger');
  });
}



