import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const logos = [
  { name: 'Vortex Capital', abbr: 'VC' },
  { name: 'Meridian Group', abbr: 'MG' },
  { name: 'Atlas Ventures', abbr: 'AV' },
  { name: 'Nexgen Solutions', abbr: 'NS' },
  { name: 'Pinnacle Corp', abbr: 'PC' },
  { name: 'Orbit Industrias', abbr: 'OI' },
  { name: 'Fortem Partners', abbr: 'FP' },
  { name: 'Zenith Holding', abbr: 'ZH' },
];

export default function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-16 bg-white border-b border-[rgba(10,37,64,0.06)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-[#94A3B8] tracking-wider uppercase mb-10"
        >
          Empresas que confiam na Nexa
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-6">
          {logos.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex items-center gap-2.5 group cursor-default select-none"
            >
              <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center flex-shrink-0 group-hover:bg-[#E2E8F0] transition-colors">
                <span className="text-[#0A2540] font-bold text-xs">{logo.abbr}</span>
              </div>
              <span className="text-[#334E6B] font-medium text-sm whitespace-nowrap">{logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
