import Link from 'next/link';

export const metadata = {
  title: 'ROM Programmer — DataGenius Accessories',
  description: 'Professional ROM programmer for EEPROM, Flash, BIOS, NOR, and NAND chips. 60,000+ chip database, DIP/PLCC/TSOP/QFP sockets, and in-circuit ISP support.',
};

const specs = [
  ['Chip Database', '60,000+ chips (EEPROM, Flash, BIOS, NOR, NAND, MCU)'],
  ['Package Support', 'DIP (8–48 pin), PLCC (28/32/44/52/68/84), TSOP-32/40/48, QFP, SOP, TSSOP'],
  ['ISP Support', 'Yes — in-circuit programming via JTAG, SPI, I2C, UART without chip removal'],
  ['Operating Voltage', '1.8V / 2.5V / 3.3V / 5V — auto-detect per chip profile'],
  ['Interface to PC', 'USB 2.0 (high-speed), bus-powered'],
  ['Software', 'DataGenius ROM Studio (Windows), 60,000+ chip database, auto-detect'],
  ['Functions', 'Read, Write, Verify, Erase, Blank Check, Checksum, Sector Read/Write'],
  ['MCU Support', 'AVR, PIC, STM32, STM8, 8051, MSP430, dsPIC, ARM Cortex-M'],
  ['OS Support', 'Windows 10/11 (64-bit), Windows Server 2016/2019/2022'],
  ['Warranty', '2 years — DataGenius hardware warranty'],
];

export default function ROMProgrammerPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-navy" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
        <div className="container-xl">
          <div className="max-w-3xl">
            <span className="badge badge-gray mb-6">Accessory</span>
            <h1 className="display-1 text-white mb-5">ROM Programmer</h1>
            <p className="lead mb-8" style={{ color: '#94A3B8' }}>
              Read, write, and verify EEPROM, Flash, BIOS, and NOR/NAND ROM chips across 60,000+ profiles. Supports in-circuit ISP programming — no chip removal required.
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
              { val: '60K+',  label: 'Chips Supported' },
              { val: '4',     label: 'Voltage Levels' },
              { val: 'ISP',   label: 'In-Circuit Programming' },
              { val: '8+',    label: 'Package Types' },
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
              <span className="badge badge-blue mb-4">Why This Programmer</span>
              <h2 className="display-2 mb-6" style={{ color: '#0F172A' }}>Every ROM Chip You'll Ever Encounter</h2>
              <p className="lead mb-8">
                Whether you need to rescue a BIOS chip from a dead motherboard, dump firmware from an IoT device, or reprogram a failed EEPROM — the DataGenius ROM Programmer and its 60,000+ chip database has you covered.
              </p>
              <div className="space-y-5">
                {[
                  { title: '60,000+ Chip Database', desc: 'The most comprehensive chip library available. Auto-detects chip parameters for most ICs the moment you place them. Updated monthly.' },
                  { title: 'In-Circuit Programming (ISP)', desc: 'Program chips without desoldering using JTAG, SPI, I2C, or UART. Essential for components in assembled boards that cannot be safely removed.' },
                  { title: 'Universal ZIF Socket System', desc: 'Modular socket adapters cover DIP, PLCC, TSOP, QFP, SOP, and TSSOP packages. Compatible with virtually every through-hole and surface-mount chip.' },
                  { title: 'Auto Voltage Detection', desc: 'Automatically sets the correct operating voltage (1.8V–5V) per chip profile. Protects sensitive low-voltage chips from over-voltage damage.' },
                  { title: 'DataGenius ROM Studio Software', desc: 'Full-featured Windows software with hex editor, compare tool, sector operations, project management, and batch programming support.' },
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
                <h3 className="font-bold text-lg mb-5" style={{ color: '#0F172A' }}>Use Cases</h3>
                <div className="space-y-3">
                  {[
                    { emoji: '🖥️', title: 'BIOS/UEFI Recovery', desc: 'Recover corrupted BIOS chips from motherboards, laptops, and servers.' },
                    { emoji: '🔬', title: 'Firmware Extraction', desc: 'Dump firmware from IoT devices, routers, and embedded systems for analysis.' },
                    { emoji: '🏭', title: 'Industrial Repair', desc: 'Reprogram EEPROM in PLCs, CNC machines, and industrial controllers.' },
                    { emoji: '🚗', title: 'Automotive ECUs', desc: 'Read and restore ECU and BCM ROM chips in vehicles.' },
                    { emoji: '🔒', title: 'Security Research', desc: 'Analyze firmware for vulnerabilities, extract keys, and modify bootloaders.' },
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
              <div className="card p-7">
                <h3 className="font-bold text-lg mb-4" style={{ color: '#0F172A' }}>Pairs Well With</h3>
                <Link href="/products/iot-recovery" className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-blue-50" style={{ border: '1px solid #E2E8F0' }}>
                  <span className="text-2xl">🔌</span>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>IoT Data Recovery Tool</div>
                    <div className="text-xs" style={{ color: '#64748B' }}>Complete embedded recovery workflow</div>
                  </div>
                </Link>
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
          <h2 className="display-2 text-white mb-4">Order the ROM Programmer</h2>
          <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,.75)' }}>Contact us for lab pricing or to bundle with the IoT Recovery Tool.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-ghost btn-lg">Order Now</Link>
            <Link href="/contact" className="btn btn-lg" style={{ background: '#fff', color: '#1E40AF', borderRadius: '9999px' }}>Get Pricing</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
