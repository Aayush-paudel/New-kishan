import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
await db.user.upsert({ where: { email: "demo@farm.test" }, update: {}, create: { email: "demo@farm.test", role: "FARMER",
  profile: { create: { name: "Demo Farmer", district: "Chitwan" } } } });
const date = new Date(new Date().toISOString().slice(0, 10));
for (const [crop, brokerPrice, marketPrice] of [["Potato",30,55],["Tomato",40,80],["Onion",55,95]])
  for (const district of ["Chitwan","Kavre","Kaski"])
    await db.marketRate.upsert({ where: { crop_district_date: { crop, district, date } }, update: {}, create: { crop, district, date, brokerPrice, marketPrice } });
await db.$disconnect();
