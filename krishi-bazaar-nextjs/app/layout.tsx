import "./globals.css";
import Link from "next/link";
import { en } from "@/lib/strings";
export const metadata = { title: en.brand };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <nav className="mx-auto flex max-w-5xl justify-between p-4 font-semibold"><Link href="/" className="text-forest">{en.brand}</Link>
    <span className="flex gap-4"><Link href="/market">{en.source}</Link><Link href="/sell">{en.sell}</Link></span></nav>
    <main className="mx-auto max-w-5xl p-4">{children}</main></body></html>;
}
