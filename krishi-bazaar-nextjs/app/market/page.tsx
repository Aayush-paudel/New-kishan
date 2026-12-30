import Market from "@/components/Market";
import { db, latestRates } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function Page() {
  const [rows, rates] = await Promise.all([db.listing.findMany({ where: { flagged: false }, include: { farmer: { include: { profile: true } } }, orderBy: { createdAt: "desc" } }), latestRates()]);
  const items = rows.map(l => {
    const r = rates.find(x => x.crop.toLowerCase() === l.crop.toLowerCase() && x.district.toLowerCase() === l.district.toLowerCase());
    const price = Number(l.pricePerKg);
    return { id: l.id, crop: l.crop, variety: l.variety, category: l.category, district: l.district, price, stock: Number(l.quantityKg), grade: l.grade, organic: l.organic,
      harvest: l.harvestDate.toISOString().slice(0, 10), farmer: l.farmer.profile?.name ?? "Farmer", verified: l.farmer.profile?.verified ?? false,
      saving: r ? Math.round((1 - price / r.market) * 100) : null };
  });
  return <><h1 className="mb-4 text-3xl font-bold">Direct sourcing hub</h1><Market items={items} /></>;
}
