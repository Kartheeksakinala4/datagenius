import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#0F172A', color: '#94A3B8' }}>
      <div className="container-xl" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="grid grid-cols-1 gap-10" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#1E40AF,#2563EB)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                </svg>
              </div>
              <span className="font-bold text-white text-base">DataGenius</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">Professional data recovery tools trusted by labs worldwide.</p>
            <p className="text-xs" style={{ color: '#475569' }}>A PYNEK Technologies company</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Products</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'CCTV Recovery',  href: '/products/cctv-recovery' },
                { label: 'SSD Recovery',   href: '/products/ssd-recovery' },
                { label: 'IoT Recovery',   href: '/products/iot-recovery' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-colors no-underline hover:text-white" style={{ color: '#94A3B8' }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Accessories */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Accessories</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'USB to SATA Adapter', href: '/accessories/usb-sata' },
                { label: 'ROM Programmer',      href: '/accessories/rom-programmer' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-colors no-underline hover:text-white" style={{ color: '#94A3B8' }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About',   href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Blog',    href: '/blog' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-colors no-underline hover:text-white" style={{ color: '#94A3B8' }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-6" style={{ borderTop: '1px solid #1E293B' }}>
          <p className="text-xs" style={{ color: '#475569' }}>© 2026 DataGenius — PYNEK Technologies. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {/* LinkedIn */}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-white" style={{ color: '#475569' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            {/* X/Twitter */}
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X" className="transition-colors hover:text-white" style={{ color: '#475569' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
