import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const metrics = [
  { value: '+300', label: 'Empresas atendidas', description: 'em 12 segmentos diferentes' },
  { value: '97%', label: 'Taxa de satisfação', description: 'medida em pesquisa pós-projeto' },
  { value: '+20%', label: 'Crescimento médio', description: 'no primeiro ano de parceria' },
];

const testimonials = [
  {
    quote: 'A Nexa não entregou apenas um relatório. Ela entendeu o nosso negócio e nos ajudou a tomar decisões que mudaram o resultado do ano.',
    name: 'Carlos Mendes',
    role: 'CEO, Meridian Group',
    initial: 'CM',
  },
  {
    quote: 'Em 8 semanas, automatizamos 60% das tarefas manuais do financeiro. O ROI do projeto se pagou em menos de 4 meses.',
    name: 'Ana Rodrigues',
    role: 'CFO, Atlas Ventures',
    initial: 'AR',
  },
  {
    quote: 'O diagnóstico foi revelador. Encontraram problemas que estavam nos custando 15% da receita e que nunca tínhamos mapeado.',
    name: 'Ricardo Fonseca',
    role: 'COO, Pinnacle Corp',
    initial: 'RF',
  },
];

function CountUp({ value, inView }: { value: string; inView: boolean }) {
  return (
    <span className={`transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}>
      {value}
    </span>
  );
}

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#3A86FF] text-xs font-semibold tracking-widest uppercase mb-3">
            Resultados
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-tight mb-4">
            Impacto que aparece nos números
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#F8FAFC] rounded-2xl p-8 border border-[rgba(10,37,64,0.07)] text-center overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#3A86FF] to-[#60A5FA]" />
              <div className="text-5xl font-bold text-[#0A2540] tracking-tight mb-2">
                <CountUp value={m.value} inView={inView} />
              </div>
              <div className="font-semibold text-[#0A2540] mb-1.5">{m.label}</div>
              <div className="text-[#94A3B8] text-sm">{m.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#F8FAFC] rounded-2xl p-6 border border-[rgba(10,37,64,0.07)] flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Quote icon */}
              <Quote size={20} className="text-[#3A86FF] opacity-40 mb-3" />

              <p className="text-[#334E6B] text-sm leading-relaxed flex-1 mb-5 italic">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[rgba(10,37,64,0.06)]">
                <div className="w-9 h-9 rounded-full bg-[#0A2540] flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-semibold">{t.initial}</span>
                </div>
                <div>
                  <p className="text-[#0A2540] text-sm font-semibold leading-none mb-1">{t.name}</p>
                  <p className="text-[#94A3B8] text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
