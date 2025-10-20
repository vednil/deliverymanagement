import type { PrismaClient as PrismaClientType } from '@prisma/client';

let prisma: PrismaClientType | null = null;

export function getPrisma(): PrismaClientType | null {
  if (!process.env.DATABASE_URL) return null;
  if (prisma) return prisma;
  try {
    // Lazy import to keep startup light when DB is not configured
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { PrismaClient } = require('@prisma/client') as { PrismaClient: new () => PrismaClientType };
    prisma = new PrismaClient();
    return prisma;
  } catch {
    return null;
  }
}

export type Prisma = PrismaClientType;


