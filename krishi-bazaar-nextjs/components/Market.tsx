"use client";
import { useState } from "react";
import { BadgeCheck } from "lucide-react";
export type Item = { id: string; crop: string; variety: string; category: string; district: string; price: number; stock: number; grade: string; organic: boolean; harvest: string; farmer: string; verified: boolean; saving: number | null };
export default function Market({ items }: { items: Item[] }) {
  const [q, setQ] = useState(""), [cat, setCat] = useState(""), [dist, setDist] = useState("");
  const [days, setDays] = useState(0), [bulk, setBulk] = useState(false), [organic, setOrganic] = useState(false);
  const shown = items.filter(i => `${i.crop} ${i.variety}`.toLowerCase().includes(q.toLowerCase()) && (!cat || i.category === cat) && (!dist || i.district === dist)
    && (!days || Date.now() - Date.parse(i.harvest) <= days * 864e5) && (!bulk || i.stock >= 100) && (!organic || i.organic));
  const select = (label: string, value: string, set: (v: string) => void, opts: string[]) =>
    <label>{label}<select className="field" value={value} onChange={e => set(e.target.value)}><option value="">All</option>{[...new Set(opts)].map(o => <option key={o}>{o}</option>)}</select></label>;
  return <>
    <div className="card mb-4 grid gap-3 md:grid-cols-4">
      <label>Search<input className="field" value={q} onChange={e => setQ(e.target.value)} /></label>
      {select("Category", cat, setCat, items.map(i => i.category))}{select("District", dist, setDist, items.map(i => i.district))}
      <label>Harvested within<select className="field" value={days} onChange={e => setDays(+e.target.value)}><option value={0}>Any time</option><option value={3}>3 days</option><option value={7}>7 days</option></select></label>
      <label className="flex min-h-12 items-center gap-2"><input type="checkbox" className="size-6" checked={bulk} onChange={e => setBulk(e.target.checked)} />Bulk (100 kg+)</label>
      <label className="flex min-h-12 items-center gap-2"><input type="checkbox" className="size-6" checked={organic} onChange={e => setOrganic(e.target.checked)} />Organic</label>
    </div>
    {!shown.length && <p>No listings match. Change the filters or add a listing.</p>}
    <div className="grid gap-4 md:grid-cols-3">{shown.map(i => <article key={i.id} className="card">
      <h2 className="text-xl font-bold">{i.crop} <span className="font-normal">({i.variety})</span></h2>
      <p className="text-2xl font-bold text-forest">Rs {i.price}/kg</p>
      {i.saving !== null && i.saving > 0 && <p className="inline-block rounded bg-amber px-2 font-semibold">{i.saving}% below market</p>}
      <p>{i.stock} kg, grade {i.grade}{i.organic && ", organic"}</p><p>Harvested {i.harvest}</p>
      <p className="flex items-center gap-1">{i.farmer}, {i.district}{i.verified && <BadgeCheck aria-label="Verified" className="text-forest" />}</p>
    </article>)}</div>
  </>;
}
