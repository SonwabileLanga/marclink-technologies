import type { Metadata } from "next"
import { CartView } from "@/components/cart-view"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export const metadata: Metadata = {
  title: "Your Cart | MARCLINK TECHNOLOGIES",
  description: "Review the LCD replacement parts in your cart and send your order request to MARCLINK TECHNOLOGIES in Mossel Bay.",
}

export default function CartPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <CartView />
      <Footer />
    </main>
  )
}
