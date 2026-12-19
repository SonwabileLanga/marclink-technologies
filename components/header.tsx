"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Clock, MapPin, ShoppingCart, Star, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/components/cart-provider"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { count } = useCart()

  return (
    <header className="bg-blue-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm border-b border-blue-500">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Mon-Sat: 8AM - 8PM</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>163 Adriaan Ave, Mossel Bay 6500</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="font-semibold">5.0 Rating</span>
            </div>
            <a href="tel:0796644820" className="flex items-center space-x-2 hover:text-blue-100 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-semibold">0796644820</span>
            </a>
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex items-center justify-between py-4 gap-4">
          <Link href="/" className="flex items-center space-x-3 shrink-0">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">M</span>
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl leading-none">MARCLINK</h1>
              <p className="text-blue-100 text-sm leading-tight">TECHNOLOGIES</p>
              <p className="flex items-center gap-1 text-[11px] text-blue-200 leading-tight mt-0.5">
                <ShieldCheck className="w-3 h-3" />
                Trusted &amp; Secure
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-blue-200 transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/repair-form">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6">Book Repair</Button>
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <Link
              href="/cart"
              aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
              className="relative p-2 rounded-lg hover:bg-blue-500 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-white text-blue-600 text-xs font-bold flex items-center justify-center">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>

            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-blue-200 transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/repair-form" onClick={() => setIsMenuOpen(false)}>
                <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold w-full">Book Repair</Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
