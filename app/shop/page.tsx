import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Shop } from "@/components/shop"

export const metadata: Metadata = {
  title: "LCD Shop | MARCLINK TECHNOLOGIES",
  description:
    "Browse our full range of replacement LCD screens for Samsung, Huawei, iPhone and Mobicel handsets. Original and combo LCDs available in Mossel Bay.",
}

export default function ShopPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Shop />
      <Footer />
    </main>
  )
}
