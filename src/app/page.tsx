'use client';
import Link from 'next/link';

const ProductShowcase = () => (
  <div className="relative w-full max-w-sm mx-auto select-none animate-float">
    <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(145deg,#1E293B,#0F172A)', border: '1px solid rgba(255,255,255,.08)' }}>
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#60A5FA' }}>DataGenius Suite</span>
        <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: '#34D399' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft inline-block"/>
          Online
        </span>
      </div>
      {[
        { label: 'CCTV Recovery', icon: '📹', status: 'Active', color: '#34D399' },
        { label: 'SSD Recovery',  icon: '💾', status: 'Ready',  color: '#60A5FA' },
        { label: 'IoT Recovery',  icon: '🔌', status: 'Ready',  color: '#60A5FA' },
      ].map(p => (
        <div key={p.label} className="flex items-center justify-between p-3 rounded-xl mb-2" style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.06)' }}>
          <div className="flex items-center gap-3">
            <span className="text-xl">{p.icon}</span>
            <span className="text-sm font-medium text-white">{p.label}</span>
          </div>
          <span className="text-xs font-semibold" style={{ color: p.color }}>{p.status}</span>
        </div>
      ))}
      <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,.06)' }}>
        <div className="flex justify-between text-xs mb-2" style={{ color: '#64748B' }}>
          <span>Recovery in progress</span><span style={{ color: '#60A5FA' }}>68%</span>
        </div>
        <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,.08)' }}>
          <div className="h-full rounded-full" style={{ width: '68%', background: 'linear-gradient(90deg,#1E40AF,#3B82F6)' }}/>
        </div>
      </div>
    </div>
    <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full text-xs font-semibold text-white" style={{ background: 'linear-gradient(135deg,#059669,#10B981)' }}>
      ✓ Lab Grade
    </div>
    <div className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: '#1E293B', border: '1px solid rgba(255,255,255,.1)', color: '#94A3B8' }}>
      500+ Labs Trust Us
    </div>
  </div>
);

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="bg-dark-navy relative overflow-hidden" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
        {/* bg mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          <div className="absolute" style={{ top:'10%',left:'5%',width:'500px',height:'500px',background:'radial-gradient(circle,rgba(37,99,235,.2) 0%,transparent 70%)',filter:'blur(60px)' }}/>
          <div className="absolute" style={{ bottom:'5%',right:'5%',width:'400px',height:'400px',background:'radial-gradient(circle,rgba(30,64,175,.15) 0%,transparent 70%)',filter:'blur(60px)' }}/>
        </div>
        <div className="container-xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge badge-blue mb-6">Professional Data Recovery Tools</span>
              <h1 className="display-1 text-white mb-6">
                Recover Data From Any Device —{' '}
                <span className="gradient-text">With Precision.</span>
              </h1>
              <p className="lead mb-10" style={{ color: '#94A3B8' }}>
                DataGenius builds professional-grade recovery tools for CCTV/DVR footage, SSD &amp; NVMe drives, and IoT embedded storage. Trusted by data recovery labs and forensic investigators globally.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/products/cctv-recovery" className="btn btn-primary btn-lg">Explore Products</Link>
                <Link href="/contact" className="btn btn-ghost btn-lg">Get a Quote</Link>
              </div>
              <div className="flex flex-wrap gap-6">
                {[
                  { val: '10,000+', label: 'Recoveries Enabled' },
                  { val: '500+',    label: 'Trusted Labs' },
                  { val: '15+',     label: 'Countries' },
                ].map(s => (
                  <div key={s.label} className="text-center">
                    <div className="text-xl font-black text-white">{s.val}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: '#475569' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <ProductShowcase/>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────── */}
      <div className="trust-bar">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: '96%',   label: 'CCTV Recovery Rate' },
              { val: '500+',  label: 'Recovery Labs' },
              { val: '15+',   label: 'Countries Reached' },
              { val: '3',     label: 'Dedicated Products' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-3xl font-black text-white mb-1">{s.val}</div>
                <div className="text-sm font-medium" style={{ color: '#94A3B8' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PRODUCTS ─────────────────────────────────────── */}
      <section className="section-pad">
        <div className="container-xl">
          <div className="text-center mb-14">
            <span className="badge badge-blue mb-4">Recovery Tools</span>
            <h2 className="display-2 mb-4" style={{ color: '#0F172A' }}>Our Recovery Tools</h2>
            <p className="lead max-w-2xl mx-auto">Purpose-built tools engineered for maximum data recovery success across all device types.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                href: '/products/cctv-recovery',
                iconPath: 'M15 10l4.553-2.069A1 1 0 0121 8.82v6.362a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z',
                label: 'CCTV Data Recovery',
                tagline: 'Recover Footage from Any DVR/NVR',
                features: ['Hikvision, Dahua, CP Plus & 50+ brands', 'H.264/H.265 proprietary parser', 'Partial frame reconstruction', 'Evidence-chain reporting'],
                badge: 'Most Popular',
              },
              {
                href: '/products/ssd-recovery',
                iconPath: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
                label: 'SSD Data Recovery',
                tagline: 'NAND Flash & NVMe Recovery',
                features: ['SATA, NVMe PCIe Gen3/4 support', 'Controller bypass mode', '5000+ firmware patch library', 'Chip-off & ISP recovery modes'],
                badge: null,
              },
              {
                href: '/products/iot-recovery',
                iconPath: 'M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z',
                label: 'IoT Data Recovery',
                tagline: 'Embedded & IoT Storage Recovery',
                features: ['eMMC, NAND, NOR, EEPROM support', 'JTAG/UART/SPI/I2C interfaces', '1.8V / 3.3V / 5V auto-detect', 'Industrial PLC memory extraction'],
                badge: null,
              },
            ].map(p => (
              <div key={p.href} className="product-card p-7 group">
                {p.badge && <span className="badge badge-blue absolute top-5 right-5 text-xs">{p.badge}</span>}
                <div className="icon-box-lg mb-5">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                    <path d={p.iconPath}/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#0F172A' }}>{p.label}</h3>
                <p className="text-sm font-medium mb-5" style={{ color: '#1E40AF' }}>{p.tagline}</p>
                <ul className="space-y-2.5 mb-7">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: '#475569' }}>
                      <svg className="flex-shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={p.href} className="btn btn-outline btn-sm w-full justify-center">Learn More</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACCESSORIES ──────────────────────────────────── */}
      <section className="section-pad bg-section-alt">
        <div className="container-xl">
          <div className="text-center mb-14">
            <span className="badge badge-gray mb-4">Accessories</span>
            <h2 className="display-2 mb-4" style={{ color: '#0F172A' }}>Essential Accessories</h2>
            <p className="lead max-w-xl mx-auto">Hardware tools that every recovery technician needs on the bench.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                href: '/accessories/usb-sata',
                icon: '🔌',
                label: 'USB to SATA Adapter',
                desc: 'Universal 2.5"/3.5" HDD & SSD connection with 10Gbps transfer speed and hardware write blocker for forensic imaging.',
                specs: ['USB 3.2 Gen 2 — 10Gbps', 'Hardware write blocker', 'Plug & play — Windows/Mac/Linux'],
              },
              {
                href: '/accessories/rom-programmer',
                icon: '🧰',
                label: 'ROM Programmer',
                desc: 'Read, write, and verify EEPROM, Flash, BIOS, and NOR/NAND ROM chips. Includes DataGenius ROM Studio software with 60,000+ chip database.',
                specs: ['60,000+ chip database', 'DIP, PLCC, TSOP, QFP sockets', 'In-circuit programming (ISP)'],
              },
            ].map(a => (
              <div key={a.href} className="card p-7">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0" style={{ background: '#EFF6FF' }}>
                    {a.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2" style={{ color: '#0F172A' }}>{a.label}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: '#475569' }}>{a.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {a.specs.map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                    <Link href={a.href} className="btn btn-primary btn-sm">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY DATAGENIUS ───────────────────────────────── */}
      <section className="section-pad">
        <div className="container-xl">
          <div className="text-center mb-14">
            <span className="badge badge-blue mb-4">Why DataGenius</span>
            <h2 className="display-2 mb-4" style={{ color: '#0F172A' }}>Built for the Highest Recovery Standards</h2>
            <p className="lead max-w-2xl mx-auto">Every product is designed in collaboration with active data recovery professionals.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { iconPath:'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title:'Lab-Grade Hardware', desc:'Every device meets strict quality standards tested in real recovery lab environments.' },
              { iconPath:'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4', title:'Proprietary Algorithms', desc:'Patented recovery algorithms handle proprietary DVR file systems and NAND translations.' },
              { iconPath:'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4', title:'Wide Device Support', desc:'50+ DVR brands, all major SSD controllers, and virtually every IoT storage interface.' },
              { iconPath:'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z', title:'Expert Support', desc:'Dedicated technical support from engineers with 10+ years in professional data recovery.' },
            ].map(w => (
              <div key={w.title} className="card p-6 text-center">
                <div className="icon-box-lg mx-auto mb-4">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"><path d={w.iconPath}/></svg>
                </div>
                <h3 className="font-bold mb-2" style={{ color: '#0F172A' }}>{w.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ────────────────────────────────────── */}
      <section className="section-pad bg-dark-navy">
        <div className="container-xl">
          <div className="text-center mb-12">
            <span className="badge mb-4" style={{ background:'rgba(255,255,255,.08)', color:'#CBD5E1', borderColor:'rgba(255,255,255,.12)' }}>Use Cases</span>
            <h2 className="display-2 text-white mb-4">Built for Professionals</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { emoji:'🔬', title:'Data Recovery Labs', desc:'Complete toolkit for professional recovery operations.' },
              { emoji:'🕵️', title:'Forensic Investigators', desc:'Chain-of-custody compliant evidence extraction.' },
              { emoji:'🖥️', title:'IT Departments', desc:'Fast recovery when enterprise storage fails.' },
              { emoji:'🔒', title:'Security Researchers', desc:'Firmware extraction and binary analysis.' },
            ].map(u => (
              <div key={u.title} className="p-6 rounded-2xl" style={{ background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.07)' }}>
                <div className="text-3xl mb-3">{u.emoji}</div>
                <h3 className="font-bold text-white mb-2">{u.title}</h3>
                <p className="text-sm" style={{ color: '#64748B' }}>{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-pad" style={{ background:'linear-gradient(135deg,#1E40AF 0%,#2563EB 100%)' }}>
        <div className="container-xl text-center">
          <h2 className="display-2 text-white mb-4">Start Recovering More Data</h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color:'rgba(255,255,255,.75)' }}>
            Request a demo or get pricing tailored to your lab. Our engineers will help you pick the right tools.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-ghost btn-lg">Request a Demo</Link>
            <Link href="/contact" className="btn btn-lg" style={{ background:'#fff', color:'#1E40AF', borderRadius:'9999px' }}>Get Pricing</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
