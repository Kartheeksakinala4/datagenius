import Link from 'next/link';

export const metadata = {
  title: 'SSD Data Recovery Tool — DataGenius',
  description: 'Professional SSD and NVMe data recovery tool with controller bypass, firmware patching, and chip-off support. For SATA, PCIe Gen3/Gen4 NVMe drives.',
};

const specs = [
  ['Interface Support', 'SATA III (6Gbps), NVMe PCIe Gen3 ×4, NVMe PCIe Gen4 ×4, M.2 (2230/2242/2260/2280), U.2'],
  ['Controller Brands', 'Samsung, SK Hynix, Micron, Western Digital, Seagate, Kingston, Phison, Silicon Motion, Realtek, Marvell'],
  ['Firmware Library', '5000+ firmware patches and unlock codes'],
  ['Recovery Modes', 'Logical recovery, controller bypass, chip-off, ISP (In-System Programming), factory mode'],
  ['NAND Types', 'SLC, MLC, TLC, QLC, 3D V-NAND, 3D NAND, BiCS'],
  ['Encryption', 'AES-256 hardware encryption bypass (supported controllers)'],
  ['OS Support', 'Windows 10/11 (64-bit), Windows Server 2016/2019/2022'],
  ['Transfer Speed', 'Up to 7GB/s read (NVMe Gen4 × hardware)'],
  ['Capacity Range', '32GB – 8TB'],
  ['License', 'Single-PC or Lab-wide floating license'],
];

export default function SSDRecoveryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-navy" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
        <div className="container-xl">
          <div className="max-w-3xl">
            <span className="badge badge-blue mb-6">Recovery Tool</span>
            <h1 className="display-1 text-white mb-5">SSD Data Recovery Tool</h1>
            <p className="lead mb-8" style={{ color: '#94A3B8' }}>
              Recover data from failed SATA and NVMe SSDs using controller bypass, firmware patching, and chip-off techniques. The most comprehensive SSD recovery platform for professional labs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary btn-lg">Request a Demo</Link>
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
              { val: '5000+', label: 'Firmware Patches' },
              { val: '50+',   label: 'Controller Families' },
              { val: '8TB',   label: 'Max Drive Size' },
              { val: '7GB/s', label: 'Max Transfer Speed' },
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
              <span className="badge badge-blue mb-4">Core Capabilities</span>
              <h2 className="display-2 mb-6" style={{ color: '#0F172A' }}>Every SSD Failure Mode Covered</h2>
              <p className="lead mb-8">
                From simple logical failures to full controller death and chip-off recovery — DataGenius SSD Recovery handles it all with a 5000+ firmware library and hardware bypass tools.
              </p>
              <div className="space-y-5">
                {[
                  { title: 'Controller Bypass Mode', desc: 'Direct NAND access bypassing a failed or locked controller. Supports all major Phison, SM, and Realtek controller families.' },
                  { title: '5000+ Firmware Patches', desc: 'Industry\'s largest SSD firmware unlock library. Unbrick drives stuck in safeguard mode, ROM errors, or factory mode.' },
                  { title: 'Chip-Off & ISP Recovery', desc: 'Non-destructive in-system programming (ISP) and destructive chip-off NAND reading with our custom sockets.' },
                  { title: 'TRIM Recovery', desc: 'Advanced NAND-level scanning recovers data even on TRIM\'d drives — standard forensic tools cannot do this.' },
                  { title: 'Encrypted Drive Support', desc: 'AES-256 hardware encryption bypass for supported Samsung, WD, and Crucial controllers when the encryption key is accessible.' },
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
                <h3 className="font-bold text-lg mb-5" style={{ color: '#0F172A' }}>Recovery Workflow</h3>
                <div className="space-y-3">
                  {[
                    { step: '01', title: 'Auto-Detect', desc: 'DataGenius identifies controller, firmware, and failure mode automatically.' },
                    { step: '02', title: 'Firmware Match', desc: 'Matches drive to our 5000+ firmware library in seconds.' },
                    { step: '03', title: 'Bypass / Patch', desc: 'Applies unlock code or switches to bypass/chip-off mode as needed.' },
                    { step: '04', title: 'Image & Recover', desc: 'Full sector-by-sector image, then logical file recovery with preview.' },
                  ].map(s => (
                    <div key={s.step} className="flex items-start gap-4 p-3 rounded-xl" style={{ background: '#F8FAFC' }}>
                      <span className="text-xs font-black px-2 py-1 rounded-lg flex-shrink-0" style={{ background: '#EFF6FF', color: '#1E40AF' }}>{s.step}</span>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>{s.title}</div>
                        <div className="text-xs mt-0.5" style={{ color: '#64748B' }}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card p-7">
                <h3 className="font-bold text-lg mb-4" style={{ color: '#0F172A' }}>Supported NAND Brands</h3>
                <div className="flex flex-wrap gap-2">
                  {['Samsung','SK Hynix','Micron','Kioxia','Western Digital','Intel','YMTC','Yangtze'].map(b => (
                    <span key={b} className="tag">{b}</span>
                  ))}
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
          <h2 className="display-2 text-white mb-4">Start Recovering SSDs Today</h2>
          <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,.75)' }}>Request a live demo or get a quote for your lab.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-ghost btn-lg">Request Demo</Link>
            <Link href="/contact" className="btn btn-lg" style={{ background: '#fff', color: '#1E40AF', borderRadius: '9999px' }}>Get Pricing</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
