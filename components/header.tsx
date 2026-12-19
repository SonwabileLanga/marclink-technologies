'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Clock, MapPin, Phone, Star, ShieldCheck, Menu, X } from 'lucide-react'
import { BasketLink } from '@/components/lcd-store'

const links = [['Home','/'],['Services','/#services'],['About','/#about'],['Contact','/#contact'],['LCD Shop','/shop'],['Book Repair','/repair-form']]
export function Header() {
  const [open,setOpen] = useState(false)
  const nav = links.map(([text,href]) => <Link key={href} href={href} onClick={()=>setOpen(false)} className={href === '/repair-form' ? 'rounded-lg bg-white text-blue-700 py-2 px-4 font-semibold' : 'font-medium hover:underline'}>{text}</Link>)
  return <header className='bg-blue-600 text-white sticky top-0 z-50 shadow-lg'>
    <div className='container mx-auto px-4'>
      <div className='flex items-center justify-between gap-2 text-xs lg:text-sm py-2 border-b border-blue-500'>
        <span className='hidden md:flex items-center gap-2'><Clock size={15}/>Mon-Sat: 8AM - 8PM</span>
        <span className='hidden md:flex items-center gap-2'><MapPin size={15}/>163 Adriaan Ave, Mossel Bay 6500</span>
        <a className='flex gap-2 items-center font-semibold' href='tel:0796644820'><Phone size={15}/>0796644820</a>
        <span className='flex items-center gap-1'><Star size={15} className='fill-yellow-400 text-yellow-400'/>5.0 Rating</span>
        <span className='md:hidden'>8AM - 8PM</span>
      </div>
      <div className='flex items-center justify-between gap-2 py-4'>
        <Link href='/' className='flex items-center gap-3'><span className='bg-white text-blue-600 rounded-lg p-2 text-center w-10 font-bold'>M</span>
          <div><span className='font-serif text-xl font-bold'>MARCLINK</span><p className='text-sm text-blue-100'>TECHNOLOGIES</p><p className='flex items-center gap-1 text-xs'><ShieldCheck size={13}/>Trusted &amp; Secure</p></div>
        </Link>
        <nav className='hidden lg:flex items-center gap-6'>{nav}</nav>
        <div className='flex items-center'><BasketLink/><button className='lg:hidden p-1' aria-expanded={open} aria-label='Toggle navigation' onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
      </div>
      {open && <nav className='lg:hidden flex flex-col gap-4 pb-4'>{nav}</nav>}
    </div>
  </header>
}
