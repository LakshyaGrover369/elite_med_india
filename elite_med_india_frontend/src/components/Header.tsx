import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { cn } from '@/utils/cn'

export const Header = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-slate-200">
      <div className="container-responsive">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.jpg" alt="Elite Med India logo" width={44} height={44} className="rounded-lg shadow-soft" />
            <div className="leading-tight">
              <span className="block font-semibold text-brand-dark text-lg">ELITE MED INDIA</span>
              <span className="block text-xs text-slate-500 -mt-1">Manufacturing the Needs</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {['Home','Products','Quality','About','Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-700 hover:text-brand-teal transition-colors">{item}</a>
            ))}
            <Link href="#contact" className="rounded-2xl px-4 py-2 bg-brand-teal text-white text-sm shadow-soft hover:scale-[1.02] active:scale-[0.98] transition">
              Get Quote
            </Link>
          </nav>

          <button aria-label="Open menu" onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center size-10 rounded-xl border border-slate-200">
            <span className="i">☰</span>
          </button>
        </div>
      </div>
      {/* Mobile */}
      <motion.nav
        initial={false}
        animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden border-t border-slate-100 bg-white"
      >
        <div className="container-responsive py-3 flex flex-col gap-3">
          {['Home','Products','Quality','About','Contact'].map((item) => (
            <a key={item} onClick={() => setOpen(false)} href={`#${item.toLowerCase()}`} className="py-1 text-slate-700">{item}</a>
          ))}
          <Link href="#contact" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-2 bg-brand-teal text-white text-sm shadow-soft w-max">
            Get Quote
          </Link>
        </div>
      </motion.nav>
    </header>
  )
}
