import Link from 'next/link';

export const metadata = {
  title: 'IoT Data Recovery Tool — DataGenius',
  description: 'Recover data from IoT and embedded storage: eMMC, NAND Flash, NOR Flash, EEPROM, and industrial memory via JTAG, UART, SPI, and I2C interfaces.',
};

const specs = [
  ['Memory Types', 'eMMC (4.5/5.0/5.1), NAND Flash (SLC/MLC/TLC), NOR Flash, EEPROM, LPDDR, FRAM, SD/microSD'],
  ['Interfaces', 'JTAG, UART/Serial, SPI, I2C, 1-Wire, ISP, BDM, Nexus'],
  ['Voltage Support', '1.2V, 1.5V, 1.8V, 2.5V, 3.3V, 5V — auto-detect'],
  ['Controller Families', 'Samsung, SK Hynix, Toshiba/Kioxia, Micron, STMicro, Maxim, Microchip, NXP, TI, Renesas'],
  ['Industrial Protocols', 'CAN bus, Modbus, Profibus, Ethernet/IP, ProfiNet for PLC data extraction'],
  ['Processor Arch', 'ARM Cortex-M/A/R, MIPS, RISC-V, x86, AVR, PIC, TriCore, PowerPC'],
  ['Supported Devices', 'IoT sensors, PLCs, SCADA systems, automotive ECUs, medical devices, smart meters, drones'],
  ['OS Support', 'Windows 10/11 (64-bit), Windows Server 2016/2019/2022, Linux (Ubuntu 20.04+)'],
  ['Output Formats', 'Raw binary, Intel HEX, Motorola S-record, extracted filesystem files, AES-256 encrypted images'],
  ['License', 'Single-PC or Lab-wide floating license'],
];

export default function IoTRecoveryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-navy" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
        <div className="container-xl">
          <div className="max-w-3xl">
            <span className="badge badge-blue mb-6">Recovery Tool</span>
            <h1 className="display-1 text-white mb-5">IoT Data Recovery Tool</h1>
            <p className="lead mb-8" style={{ color: '#94A3B8' }}>
              Extract and recover data from any IoT device, embedded system, or industrial controller. Full support for eMMC, NAND, NOR, EEPROM, and 10+ hardware interfaces including JTAG, SPI, and I2C.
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
              { val: '10+',   label: 'Hardware Interfaces' },
              { val: '500+',  label: 'Device Profiles' },
              { val: '6',     label: 'Voltage Levels' },
              { val: '8',     label: 'Processor Architectures' },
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
              <h2 className="display-2 mb-6" style={{ color: '#0F172A' }}>Recover From Any Embedded Device</h2>
              <p className="lead mb-8">
                DataGenius IoT Recovery bridges the gap between hardware-level chip access and logical file recovery, with built-in profiles for 500+ device types across industrial, medical, and consumer IoT.
              </p>
              <div className="space-y-5">
                {[
                  { title: 'Universal Memory Reader', desc: 'Reads eMMC, NAND, NOR, EEPROM, and SD cards directly via SPI, I2C, or dedicated sockets. Auto-detects memory type and geometry.' },
                  { title: 'JTAG/UART Extraction', desc: 'Hardware debug interface exploitation to dump firmware, file system, and runtime memory from locked or encrypted devices.' },
                  { title: 'Industrial PLC Support', desc: 'Specialized profiles for Siemens, Allen-Bradley, Schneider, and Mitsubishi PLCs. Extracts ladder logic, data blocks, and historian data.' },
                  { title: 'Automotive ECU Recovery', desc: 'Reads automotive memory via OBD-II, CAN bus, and proprietary J2534 interfaces. Supports engine ECUs, ABS, and infotainment units.' },
                  { title: 'Filesystem Reconstruction', desc: 'Rebuilds YAFFS2, JFFS2, UBIFS, FAT, ext2/3/4, and proprietary embedded filesystems from raw NAND dumps.' },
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
                <h3 className="font-bold text-lg mb-5" style={{ color: '#0F172A' }}>Supported Device Categories</h3>
                <div className="space-y-3">
                  {[
                    { emoji: '🏭', title: 'Industrial PLCs & SCADA', desc: 'Siemens S7, Allen-Bradley, Schneider Modicon and more.' },
                    { emoji: '🚗', title: 'Automotive ECUs', desc: 'Engine management, ABS, TCU, infotainment systems.' },
                    { emoji: '🏥', title: 'Medical Devices', desc: 'Monitors, implantables, and diagnostic equipment.' },
                    { emoji: '🌐', title: 'IoT Sensors & Gateways', desc: 'Smart home, industrial, and agricultural IoT.' },
                    { emoji: '🚁', title: 'Drones & Robotics', desc: 'Flight controllers, cameras, and motor drivers.' },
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
                <h3 className="font-bold text-lg mb-4" style={{ color: '#0F172A' }}>Supported Interfaces</h3>
                <div className="flex flex-wrap gap-2">
                  {['JTAG','UART/Serial','SPI','I2C','1-Wire','ISP','BDM','Nexus','CAN Bus','OBD-II','Modbus'].map(iface => (
                    <span key={iface} className="tag">{iface}</span>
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
          <h2 className="display-2 text-white mb-4">Need to Recover Embedded Device Data?</h2>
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
