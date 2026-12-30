"use server";
import { revalidatePath } from "next/cache";
import { Category } from "@prisma/client";
import { db } from "@/lib/db";
export async function createListing(_: string, f: FormData): Promise<string> {
  const s = (k: string) => String(f.get(k) ?? "").trim();
  const unit = s("unit") === "quintal" ? 100 : 1;
  const quantityKg = Number(s("quantity")) * unit, pricePerKg = Number(s("price")), shelf = Number(s("shelf"));
  const category = s("category") as Category, harvest = new Date(s("harvest"));
  if (!s("crop") || !s("variety") || !s("district")) return "Fill in crop, variety and district.";
  if (!(quantityKg > 0 && pricePerKg > 0 && quantityKg < 1e7 && pricePerKg < 1e6)) return "Check quantity and price.";
  if (!Object.values(Category).includes(category)) return "Choose a category.";
  if (isNaN(+harvest) || !Number.isInteger(shelf) || shelf < 1) return "Check harvest date and shelf life.";
  // Demo identity from the seed. Replace with the signed-in user once auth exists.
  if (process.env.NODE_ENV === "production") return "Listing is disabled until sign-in is added.";
  const farmer = await db.user.findUnique({ where: { email: "demo@farm.test" } });
  if (!farmer) return "Run the database seed first.";
  await db.listing.create({ data: { farmerId: farmer.id, crop: s("crop"), variety: s("variety"), category, quantityKg, pricePerKg,
    district: s("district"), harvestDate: harvest, shelfLifeDays: shelf, grade: s("grade"), organic: f.has("organic") } });
  revalidatePath("/market");
  return "Listing published.";
}
