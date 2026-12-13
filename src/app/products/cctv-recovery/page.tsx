import Link from 'next/link';

export const metadata = {
  title: 'CCTV Data Recovery Tool — DataGenius',
  description: 'Recover lost or corrupted surveillance footage from Hikvision, Dahua, CP Plus, and 50+ DVR/NVR brands. Professional CCTV data recovery tool for labs and investigators.',
};

const specs = [
  ['Supported Brands', 'Hikvision, Dahua, CP Plus, Bosch, Hanwha, Samsung, Reolink, Uniview, TVT, Provision, XM, Annke & 40+ more'],
  ['Video Formats', 'H.264, H.265, MJPEG, MP4, AVI — including proprietary DVR containers'],
  ['Storage Support', '500MB – 20TB HDD/SSD, RAID arrays (RAID 0/5/6/10), NAS volumes'],
  ['File System', 'EXT2/3/4, XFS, NTFS, proprietary DVR filesystems'],
  ['Recovery Modes', 'Raw sector scan, partition recovery, partial frame reconstruction, overwritten data recovery'],
  ['OS Support', 'Windows 10/11 (64-bit), Windows Server 2016/2019/2022'],
  ['Interface', 'USB 2.0/3.0, SATA (via adapter), eSATA'],
  ['Output Formats', 'MP4, AVI, MKV, AVI, evidence-chain PDF report'],
  ['License', 'Single-PC or Lab-wide floating license'],
];

export default function CCTVRecoveryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-navy" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
        <div className="container-xl">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="badge badge-blue">Recovery Tool</span>
              <span className="badge badge-green">Most Popular</span>
            </div>
            <h1 className="display-1 text-white mb-5">
              CCTV Data Recovery Tool
            </h1>
            <p className="lead mb-8" style={{ color: '#94A3B8' }}>
              Recover lost, deleted, or corrupted surveillance footage from any DVR, NVR, or IP camera storage. Supporting 50+ brands including Hikvision, Dahua, and CP Plus with a 96% average recovery rate.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary btn-lg">Request a Demo</Link>
              <Link href="/contact" className="btn btn-ghost btn-lg">Get Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <div className="trust-bar">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: '96%',   label: 'Average Recovery Rate' },
              { val: '50+',   label: 'DVR Brands Supported' },
              { val: '20TB',  label: 'Max Storage Size' },
              { val: '10min', label: 'Avg. Scan Time (500GB)' },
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
              <span className="badge badge-blue mb-4">Core Features</span>
              <h2 className="display-2 mb-6" style={{ color: '#0F172A' }}>
                Industry-Leading Recovery Engine
              </h2>
              <p className="lead mb-8">
                DataGenius CCTV Recovery uses patent-pending algorithms to parse and reconstruct proprietary DVR file containers — even when the filesystem is fully overwritten.
              </p>
              <div className="space-y-5">
                {[
                  { title: 'Proprietary Format Parser', desc: 'Deep knowledge of 50+ DVR brand file containers. Handles H.264 and H.265 streams with custom GOP structures, timestamps, and metadata.' },
                  { title: 'Partial Frame Reconstruction', desc: 'Rebuilds incomplete video segments from partial sector data, maximizing viewable footage even from severely damaged drives.' },
                  { title: 'RAID Array Support', desc: 'Full RAID 0, 5, 6, and 10 reconstruction. Compatible with multi-drive NVR and NAS units from leading manufacturers.' },
                  { title: 'Evidence-Chain Reporting', desc: 'Generate forensically sound reports with MD5/SHA-256 hashes, timestamps, and chain-of-custody documentation for legal proceedings.' },
                  { title: 'Write Blocker Integration', desc: 'Works natively with all major hardware write blockers. Preserves original drive integrity throughout the recovery process.' },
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
                <h3 className="font-bold text-lg mb-5" style={{ color: '#0F172A' }}>Supported DVR/NVR Brands</h3>
                <div className="flex flex-wrap gap-2">
                  {['Hikvision','Dahua','CP Plus','Bosch','Hanwha','Samsung','Reolink','Uniview','TVT','Provision','XM Technology','Annke','Zosi','Amcrest','Lorex','Swann','Wisenet','Milesight','IndigoVision','Vivotek'].map(b => (
                    <span key={b} className="tag">{b}</span>
                  ))}
                  <span className="tag">+30 more</span>
                </div>
              </div>
              <div className="card p-7">
                <h3 className="font-bold text-lg mb-5" style={{ color: '#0F172A' }}>Use Cases</h3>
                <div className="space-y-3">
                  {[
                    { emoji: '🕵️', title: 'Criminal Investigations', desc: 'Recover deleted surveillance footage as court-admissible evidence.' },
                    { emoji: '🏢', title: 'Corporate Incidents', desc: 'Retrieve footage from failed DVRs after workplace incidents.' },
                    { emoji: '🔬', title: 'Recovery Labs', desc: 'High-volume client jobs with batch processing support.' },
                    { emoji: '🛡️', title: 'Insurance Claims', desc: 'Reconstruct accident or theft footage for claim validation.' },
                  ].map(u => (
                    <div key={u.title} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: '#F8FAFC' }}>
                      <span className="text-xl">{u.emoji}</span>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>{u.title}</div>
                        <div className="text-xs mt-0.5" style={{ color: '#64748B' }}>{u.desc}</div>
                      </div>
                    </div>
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
          <h2 className="display-2 text-white mb-4">Ready to Recover Surveillance Footage?</h2>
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
