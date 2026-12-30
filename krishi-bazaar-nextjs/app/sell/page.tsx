import ListingForm from "@/components/ListingForm";
import { latestRates } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function Sell() {
  return <><h1 className="mb-4 text-3xl font-bold">Sell your harvest</h1><ListingForm rates={await latestRates()} /></>;
}
