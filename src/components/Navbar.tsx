'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const products = [
  {
    href: '/products/cctv-recovery',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.362a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/>
      </svg>
    ),
    label: 'CCTV Recovery',
    desc: 'DVR/NVR footage recovery',
  },
  {
    href: '/products/ssd-recovery',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h.01M10 12h.01M14 12h.01"/>
      </svg>
    ),
    label: 'SSD Recovery',
    desc: 'NAND flash & NVMe recovery',
  },
  {
    href: '/products/iot-recovery',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    label: 'IoT Recovery',
    desc: 'Embedded & IoT storage recovery',
  },
];

const accessories = [
  {
    href: '/accessories/usb-sata',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V9l-6-6zM9 3l6 6M9 3v6h6"/>
      </svg>
    ),
    label: 'USB to SATA Adapter',
    desc: 'Universal HDD/SSD connection',
  },
  {
    href: '/accessories/rom-programmer',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/>
      </svg>
    ),
    label: 'ROM Programmer',
    desc: 'PCB repair & firmware recovery',
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [accessoriesOpen, setAccessoriesOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const accessoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false);
      if (accessoriesRef.current && !accessoriesRef.current.contains(e.target as Node)) setAccessoriesOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255,255,255,.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid #E2E8F0' : '1px solid transparent',
        boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,.06)' : 'none',
      }}
    >
      <div className="container-xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 no-underline">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg,#1E40AF,#2563EB)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
              </svg>
            </div>
            <div>
              <span className="font-bold text-base" style={{ color: scrolled ? '#0F172A' : '#fff' }}>DataGenius</span>
              <div className="text-xs font-medium leading-none mt-0.5" style={{ color: scrolled ? '#94A3B8' : 'rgba(255,255,255,.6)' }}>Data Recovery Tools</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {/* Products dropdown */}
            <div ref={productsRef} className="relative">
              <button
                onClick={() => { setProductsOpen(o => !o); setAccessoriesOpen(false); }}
                className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                style={{ color: scrolled ? '#1E293B' : '#fff', background: productsOpen ? (scrolled ? '#F1F5F9' : 'rgba(255,255,255,.12)') : 'transparent' }}
              >
                Products
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </button>
              {productsOpen && (
                <div className="nav-dropdown" style={{ top: 'calc(100% + 8px)', left: 0 }}>
                  {products.map(p => (
                    <Link
                      key={p.href}
                      href={p.href}
                      onClick={() => setProductsOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-xl transition-colors no-underline"
                      style={{ color: '#1E293B' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F8FAFC')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <div className="icon-box-sm flex-shrink-0 mt-0.5">{p.icon}</div>
                      <div>
                        <div className="text-sm font-semibold">{p.label}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{p.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Accessories dropdown */}
            <div ref={accessoriesRef} className="relative">
              <button
                onClick={() => { setAccessoriesOpen(o => !o); setProductsOpen(false); }}
                className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                style={{ color: scrolled ? '#1E293B' : '#fff', background: accessoriesOpen ? (scrolled ? '#F1F5F9' : 'rgba(255,255,255,.12)') : 'transparent' }}
              >
                Accessories
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </button>
              {accessoriesOpen && (
                <div className="nav-dropdown" style={{ top: 'calc(100% + 8px)', left: 0 }}>
                  {accessories.map(a => (
                    <Link
                      key={a.href}
                      href={a.href}
                      onClick={() => setAccessoriesOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-xl transition-colors no-underline"
                      style={{ color: '#1E293B' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F8FAFC')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <div className="icon-box-sm flex-shrink-0 mt-0.5">{a.icon}</div>
                      <div>
                        <div className="text-sm font-semibold">{a.label}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{a.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/about" className="px-4 py-2 rounded-full text-sm font-medium transition-colors" style={{ color: scrolled ? '#1E293B' : '#fff' }}>About</Link>
            <Link href="/contact" className="px-4 py-2 rounded-full text-sm font-medium transition-colors" style={{ color: scrolled ? '#1E293B' : '#fff' }}>Contact</Link>
            <Link href="/contact" className="btn btn-primary btn-sm ml-2">Get a Quote</Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-xl"
            style={{ color: scrolled ? '#1E293B' : '#fff' }}
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1" style={{ boxShadow: '0 8px 32px rgba(0,0,0,.08)' }}>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-1">Products</div>
          {products.map(p => (
            <Link key={p.href} href={p.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 p-3 rounded-xl no-underline text-slate-800 hover:bg-slate-50">
              <div className="icon-box-sm">{p.icon}</div>
              <span className="text-sm font-medium">{p.label}</span>
            </Link>
          ))}
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-1 mt-2">Accessories</div>
          {accessories.map(a => (
            <Link key={a.href} href={a.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 p-3 rounded-xl no-underline text-slate-800 hover:bg-slate-50">
              <div className="icon-box-sm">{a.icon}</div>
              <span className="text-sm font-medium">{a.label}</span>
            </Link>
          ))}
          <hr className="border-slate-100 my-2" />
          <Link href="/about"   onClick={() => setMobileOpen(false)} className="block p-3 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-50 no-underline">About</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="block p-3 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-50 no-underline">Contact</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn btn-primary w-full justify-center mt-2">Get a Quote</Link>
        </div>
      )}
    </header>
  );
}
