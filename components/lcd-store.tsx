'use client'
import { useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { products } from '@/lib/products'

const key = 'marclink-lcd-cart'
let memory = '{}'
let temporary = false
function read() {
  try { return temporary ? memory : localStorage.getItem(key) || '{}' } catch { return memory }
}
function subscribe(fn: () => void) {
  window.addEventListener('storage', fn)
  window.addEventListener(key, fn)
  return () => { window.removeEventListener('storage', fn); window.removeEventListener(key, fn) }
}
function parse(raw: string) {
  const result: Record<string, number> = {}
  try {
    const obj = JSON.parse(raw)
    for (const {name} of products) {
      const n = obj?.[name]
      if (Number.isSafeInteger(n) && n > 0 && n <= 999) result[name] = n
    }
  } catch { /* Ignore unreadable saved carts. */ }
  return result
}
function change(name: string, delta: number) {
  const cart = parse(read())
  cart[name] = Math.min(999, (cart[name] || 0) + delta)
  if (cart[name] <= 0) delete cart[name]
  memory = JSON.stringify(cart)
  try { localStorage.setItem(key, memory) } catch { temporary = true }
  window.dispatchEvent(new Event(key))
}
function useBasket() {
  return parse(useSyncExternalStore(subscribe, read, () => '{}'))
}
export function BasketLink() {
  const count = Object.values(useBasket()).reduce((a,b) => a+b, 0)
  return <Link href='/cart' aria-label={`Cart: ${count} items`} className='flex items-center gap-1 p-2 hover:bg-blue-700 rounded-lg'><ShoppingCart/>{count > 0 && <span aria-live='polite'>{count}</span>}</Link>
}
const button = 'inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-3 font-semibold disabled:opacity-50'
export function Store({basket = false}: {basket?: boolean}) {
  const cart = useBasket()
  const [query, search] = useState('')
  const visible = products.filter(p => basket ? cart[p.name] : `${p.name} ${p.quality}`.toLowerCase().includes(query.trim().toLowerCase()))
  const total = visible.reduce((sum,p) => sum + p.price * (cart[p.name] || 0), 0)
  return <main className='min-h-screen bg-slate-50 px-4 py-14 text-gray-900'><div className='max-w-6xl mx-auto'>
    {basket ? visible.length === 0 ? <div className='text-center py-20 space-y-5'>
      <ShoppingCart className='mx-auto text-blue-600' size={48}/><h1 className='text-3xl'>Your cart is empty</h1><p>Add some products to get started!</p><Link className={button} href='/shop'>Browse Shop</Link>
    </div> : <div className='mx-auto max-w-2xl space-y-4'>
      <h1 className='text-4xl'>Your Cart</h1>
      {visible.map(({name,price,quality}) => <article key={name} className='bg-white border rounded-xl p-5'>
        <h2>{name}</h2><p className='text-gray-600'>{quality} · R{price} each</p>
        <div className='flex items-center flex-wrap gap-3 mt-3'>
          <button className='border rounded p-2' aria-label={`Decrease ${name}`} onClick={()=>change(name,-1)}>−</button>{cart[name]}
          <button className='border rounded p-2' aria-label={`Increase ${name}`} disabled={cart[name]>=999} onClick={()=>change(name,1)}>+</button>
          <button className='text-red-700' onClick={()=>change(name,-cart[name])}>Remove</button><strong className='ml-auto'>R{price*cart[name]}</strong>
        </div></article>)}
      <p className='text-xl font-bold' aria-live='polite'>Total: R{total}</p><div className='flex flex-wrap items-center gap-5'><Link href='/shop' className='text-blue-700'>Browse Shop</Link><a className={button} href='tel:0796644820'>Confirm stock: 0796644820</a></div>
    </div> : <>
      <div className='text-center space-y-4'><h1 className='text-5xl'>LCD Shop</h1><p>Find the perfect LCD replacement for your phone</p>
      <input className='border rounded-lg p-3 bg-white w-full max-w-lg' type='search' placeholder='Search by brand or model' aria-label='Search LCDs' value={query} onChange={e=>search(e.target.value)}/></div>
      <p className='my-6' aria-live='polite'>Showing {visible.length} of {products.length} products</p>
      {!visible.length && <button className={button} onClick={()=>search('')}>Clear search</button>}
      <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>{visible.map(({name,quality,price}) => <article key={name} className='service-card bg-white p-5 shadow-sm border flex flex-col gap-3'>
        <h2 className='text-lg'>{name}</h2><p className='text-gray-600'>{quality}</p>
        <p className='flex items-center justify-between mt-auto'><strong className='text-xl'>R{price}</strong><span className='text-green-700 text-sm'>In Stock</span></p>
        <button className={button} disabled={cart[name]>=999} onClick={()=>change(name,1)}>Add to Cart</button>
        {cart[name]>0 && <Link className='text-blue-700' href='/cart'>{cart[name]} in cart · View cart</Link>}
      </article>)}</div>
    </>}
  </div></main>
}
