import path from "path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function resolveDatabaseUrl(url: string): string {
  if (url.startsWith("file:") && !url.startsWith("file:/")) {
    const absolute = path
      .resolve(process.cwd(), url.replace(/^file:/, ""))
      .replace(/\\/g, "/");
    return `file:${absolute}`;
  }
  return url;
}

function createPrismaClient() {
  const url = resolveDatabaseUrl(process.env.DATABASE_URL ?? "file:./dev.db");
  const adapter = new PrismaBetterSqlite3({ url });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
