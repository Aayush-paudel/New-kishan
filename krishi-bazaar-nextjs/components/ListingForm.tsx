"use client";
import { startTransition, useActionState, useState } from "react";
import { createListing } from "@/app/sell/actions";
import type { Rate } from "@/lib/db";
export default function ListingForm({ rates }: { rates: Rate[] }) {
  const [msg, action, busy] = useActionState(createListing, "");
  const [crop, setCrop] = useState(""), [district, setDistrict] = useState("");
  const rate = rates.find(r => r.crop.toLowerCase() === crop.trim().toLowerCase() && r.district.toLowerCase() === district.trim().toLowerCase());
  const input = (name: string, label: string, type = "text") => <label>{label}<input className="field" name={name} type={type} required min={type === "number" ? 1 : undefined} step={name === "shelf" ? 1 : "any"} /></label>;
  return <form onSubmit={e => { e.preventDefault(); const d = new FormData(e.currentTarget); startTransition(() => action(d)); }} className="card grid gap-4 md:grid-cols-2">
    <label>Crop<input className="field" name="crop" required value={crop} onChange={e => setCrop(e.target.value)} /></label>
    <label>District<input className="field" name="district" required value={district} onChange={e => setDistrict(e.target.value)} /></label>
    <label>Category<select className="field" name="category">{["VEGETABLES","FRUITS","GRAINS","SPICES","DAIRY"].map(c => <option key={c}>{c}</option>)}</select></label>
    {input("variety", "Variety")}{input("quantity", "Quantity", "number")}
    <label>Unit<select className="field" name="unit"><option>kg</option><option>quintal</option></select></label>
    {input("price", "Price per kg (Rs)", "number")}
    <p role="status" className="self-end rounded-lg bg-amber/15 p-3">{rate ? `Brokers pay about Rs ${rate.broker}; market price is Rs ${rate.market}.` : "Enter crop and district to compare rates."}</p>
    {input("harvest", "Harvest date", "date")}{input("shelf", "Shelf life (days)", "number")}
    <label>Grade<select className="field" name="grade"><option>A</option><option>B</option><option>C</option></select></label>
    <label className="flex min-h-12 items-center gap-2"><input type="checkbox" name="organic" className="size-6" />Organic (self-declared)</label>
    <button className="btn justify-center" disabled={busy}>{busy ? "Saving…" : "Publish listing"}</button>
    <p aria-live="polite">{msg}</p>
  </form>;
}
