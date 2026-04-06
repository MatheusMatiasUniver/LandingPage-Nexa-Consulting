import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

const inclusions = [
  'Diagnóstico sem compromisso',
  'Resultados em 30 dias',
  'Time sênior dedicado',
];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-24 bg-[#0A2540] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#3A86FF] rounded-full opacity-[0.06] blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-[#93C5FD] text-xs font-semibold tracking-widest uppercase mb-4">
            Próximo passo
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
            Pronto para transformar<br />sua empresa?
          </h2>

          <p className="text-[#93C5FD]/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Comece com um diagnóstico gratuito. Em 30 minutos, nossos especialistas identificam os principais pontos de melhoria do seu negócio.
          </p>

          {/* Inclusions */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
            {inclusions.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle size={14} className="text-[#10B981]" />
                <span className="text-[#93C5FD]/80 text-sm">{item}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#contato"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#3A86FF] text-white font-semibold text-base hover:bg-[#2563EB] transition-all duration-150 shadow-[0_0_0_1px_rgba(58,134,255,0.4),0_8px_32px_rgba(58,134,255,0.25)] hover:shadow-[0_0_0_1px_rgba(37,99,235,0.5),0_8px_40px_rgba(37,99,235,0.35)] group"
            >
              Solicitar diagnóstico
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
