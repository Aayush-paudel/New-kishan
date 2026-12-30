import Link from "next/link";
import { Sprout, ShoppingBasket } from "lucide-react";
import Ticker from "@/components/Ticker";
import { db, latestRates } from "@/lib/db";
import { en } from "@/lib/strings";
export const dynamic = "force-dynamic";
export default async function Home() {
  const [rates, farms, orders] = await Promise.all([latestRates(),
    db.profile.count({ where: { verified: true, user: { role: "FARMER" } } }),
    db.order.findMany({ where: { status: "DELIVERED" }, include: { listing: true } })]);
  let earned = 0, saved = 0;
  for (const o of orders) {
    const r = rates.find(x => x.crop === o.listing.crop && x.district === o.listing.district);
    if (!r) continue;
    earned += Math.max(0, Number(o.unitPrice) - r.broker) * Number(o.quantityKg);
    saved += Math.max(0, r.market - Number(o.unitPrice)) * Number(o.quantityKg);
  }
  return <>
    <Ticker rates={rates} />
    <section className="py-14"><h1 className="max-w-xl text-4xl font-bold text-forest md:text-6xl">{en.hero}</h1>
      <p className="my-4 text-lg">{en.sub}</p>
      <div className="flex flex-wrap gap-3"><Link className="btn" href="/sell"><Sprout />{en.sell}</Link>
      <Link className="btn !bg-amber !text-slate" href="/market"><ShoppingBasket />{en.source}</Link></div></section>
    <dl className="grid gap-4 md:grid-cols-3">{[[en.earned, `Rs ${earned.toLocaleString()}`], [en.saved, `Rs ${saved.toLocaleString()}`], [en.farms, farms]].map(([k, v]) =>
      <div key={String(k)} className="card"><dt>{k}</dt><dd className="text-3xl font-bold">{v}</dd></div>)}</dl>
  </>;
}
