import { PrismaClient } from "@prisma/client";
const g = globalThis as unknown as { db?: PrismaClient };
export const db = g.db ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") g.db = db;
export async function latestRates() {
  const rows = await db.marketRate.findMany({ orderBy: { date: "desc" }, distinct: ["crop", "district"] });
  return rows.map(r => ({ crop: r.crop, district: r.district, broker: Number(r.brokerPrice), market: Number(r.marketPrice) }));
}
export type Rate = Awaited<ReturnType<typeof latestRates>>[number];
