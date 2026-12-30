"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Rate } from "@/lib/db";
export default function Ticker({ rates }: { rates: Rate[] }) {
  const router = useRouter();
  useEffect(() => { const t = setInterval(() => router.refresh(), 60000); return () => clearInterval(t); }, [router]);
  return <div className="overflow-x-auto rounded-lg bg-slate py-3 text-white"><ul className="ticker flex w-max whitespace-nowrap">
    {[...rates, ...rates].map((r, i) => <li key={i} aria-hidden={i >= rates.length} className="px-5">
      {r.crop}, {r.district}: broker pays Rs {r.broker}, market Rs {r.market}/kg</li>)}
  </ul></div>;
}
