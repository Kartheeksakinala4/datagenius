import Link from 'next/link';

export const metadata = {
  title: 'USB to SATA Adapter — DataGenius Accessories',
  description: 'Professional USB to SATA adapter with hardware write blocker for forensic imaging of 2.5" and 3.5" HDD/SSD drives. USB 3.2 Gen 2 — 10Gbps.',
};

const specs = [
  ['Interface', 'USB 3.2 Gen 2 (USB-C + USB-A included), 10Gbps'],
  ['Drive Support', '2.5" HDD/SSD (SATA I/II/III), 3.5" HDD (SATA I/II/III)'],
  ['Write Blocker', 'Hardware write blocker — physical switch (not software)'],
  ['Power', 'Bus-powered (2.5" drives), included 12V/2A adapter for 3.5" drives'],
  ['Compatibility', 'Windows, macOS, Linux — no drivers required'],
  ['Indicator LEDs', 'Power, Write Block active, Activity'],
  ['Transfer Speed', 'Up to 560MB/s (SATA III drive), 10Gbps theoretical USB'],
  ['Cable Included', '1× USB-C to USB-C (1m), 1× USB-C to USB-A (1m)'],
  ['Dimensions', '100 × 70 × 18mm, 95g (without power adapter)'],
  ['Warranty', '2 years — DataGenius hardware warranty'],
];

export default function USBSATAPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-navy" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
        <div className="container-xl">
          <div className="max-w-3xl">
            <span className="badge badge-gray mb-6">Accessory</span>
            <h1 className="display-1 text-white mb-5">USB to SATA Adapter</h1>
            <p className="lead mb-8" style={{ color: '#94A3B8' }}>
              Professional USB to SATA bridge with integrated hardware write blocker. Perfect for forensic imaging, data migration, and bench testing of 2.5" and 3.5" SATA drives.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary btn-lg">Order Now</Link>
              <Link href="/contact" className="btn btn-ghost btn-lg">Get Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="trust-bar">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: '10Gbps', label: 'USB 3.2 Gen 2 Speed' },
              { val: 'HW',     label: 'Write Blocker (Physical Switch)' },
              { val: '20TB',   label: 'Max Drive Size Supported' },
              { val: '0',      label: 'Drivers Required' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-3xl font-black text-white mb-1">{s.val}</div>
                <div className="text-sm font-medium" style={{ color: '#94A3B8' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="badge badge-blue mb-4">Why This Adapter</span>
              <h2 className="display-2 mb-6" style={{ color: '#0F172A' }}>Forensic-Grade Drive Connection</h2>
              <p className="lead mb-8">
                Not all USB adapters are created equal. The DataGenius USB to SATA Adapter includes a physical hardware write blocker — not a software switch — ensuring zero chance of accidental writes during forensic imaging.
              </p>
              <div className="space-y-5">
                {[
                  { title: 'Hardware Write Blocker', desc: 'Physical switch that cuts write signals at the hardware level. NIST-validated for forensic workflows. Passes all standard write blocker tests.' },
                  { title: 'USB 3.2 Gen 2 — 10Gbps', desc: 'Full 10Gbps theoretical bandwidth. Real-world speeds of up to 560MB/s on SATA III drives — image a 1TB drive in under 30 minutes.' },
                  { title: 'Plug & Play — No Drivers', desc: 'Works out of the box on Windows 10/11, macOS 11+, and all major Linux distributions. No software installation required.' },
                  { title: '2.5" and 3.5" Support', desc: 'Single adapter handles both laptop HDDs and desktop drives. Included 12V/2A power adapter powers 3.5" drives reliably.' },
                  { title: 'Activity & Status LEDs', desc: 'Three-LED status bar shows power state, write block active status, and read activity. At a glance, know your drive is protected.' },
                ].map(f => (
                  <div key={f.title} className="flex gap-4">
                    <div className="icon-box flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold mb-1" style={{ color: '#0F172A' }}>{f.title}</div>
                      <div className="text-sm leading-relaxed" style={{ color: '#475569' }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="card p-7 mb-6">
                <h3 className="font-bold text-lg mb-5" style={{ color: '#0F172A' }}>What's in the Box</h3>
                <div className="space-y-2.5">
                  {[
                    '1× USB to SATA Bridge Adapter',
                    '1× USB-C to USB-C Cable (1m)',
                    '1× USB-C to USB-A Cable (1m)',
                    '1× 12V/2A DC Power Adapter (for 3.5" HDD)',
                    '1× Quick Start Guide',
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3 text-sm" style={{ color: '#475569' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7"/>
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="card p-7">
                <h3 className="font-bold text-lg mb-4" style={{ color: '#0F172A' }}>Pairs Well With</h3>
                <div className="space-y-3">
                  <Link href="/products/cctv-recovery" className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-blue-50" style={{ border: '1px solid #E2E8F0' }}>
                    <span className="text-2xl">📹</span>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>CCTV Data Recovery Tool</div>
                      <div className="text-xs" style={{ color: '#64748B' }}>Image DVR drives and recover footage</div>
                    </div>
                  </Link>
                  <Link href="/products/ssd-recovery" className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-blue-50" style={{ border: '1px solid #E2E8F0' }}>
                    <span className="text-2xl">💾</span>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>SSD Data Recovery Tool</div>
                      <div className="text-xs" style={{ color: '#64748B' }}>Safe read of SATA SSDs for recovery</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="section-pad bg-section-alt">
        <div className="container-xl max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="display-3 mb-3" style={{ color: '#0F172A' }}>Technical Specifications</h2>
          </div>
          <div className="card overflow-hidden p-0">
            {specs.map(([label, value], i) => (
              <div key={label} className="spec-row" style={{ background: i % 2 === 1 ? '#F8FAFC' : '#fff' }}>
                <div className="spec-label">{label}</div>
                <div className="spec-value">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ background: 'linear-gradient(135deg,#1E40AF,#2563EB)' }}>
        <div className="container-xl text-center">
          <h2 className="display-2 text-white mb-4">Order the USB to SATA Adapter</h2>
          <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,.75)' }}>Contact us for lab pricing or to include with a DataGenius software order.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-ghost btn-lg">Order Now</Link>
            <Link href="/contact" className="btn btn-lg" style={{ background: '#fff', color: '#1E40AF', borderRadius: '9999px' }}>Get Pricing</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
