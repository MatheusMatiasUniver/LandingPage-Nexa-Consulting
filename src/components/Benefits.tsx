import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart2, Cog, TrendingUp, PiggyBank } from 'lucide-react';

const benefits = [
  {
    icon: BarChart2,
    title: 'Decisões baseadas em dados',
    description: 'Transformamos dados brutos em insights acionáveis. Sua liderança passa a decidir com precisão, não por intuição.',
    accent: '#3A86FF',
    bg: 'rgba(58,134,255,0.06)',
  },
  {
    icon: Cog,
    title: 'Eficiência operacional',
    description: 'Identificamos gargalos invisíveis e redesenhamos fluxos. Equipes mais produtivas, entregas mais rápidas.',
    accent: '#8B5CF6',
    bg: 'rgba(139,92,246,0.06)',
  },
  {
    icon: TrendingUp,
    title: 'Crescimento escalável',
    description: 'Construímos estruturas que sustentam o crescimento. Sem rupturas operacionais quando a empresa dobra de tamanho.',
    accent: '#10B981',
    bg: 'rgba(16,185,129,0.06)',
  },
  {
    icon: PiggyBank,
    title: 'Redução de custos',
    description: 'Nossos clientes reduzem em média 18% nos custos operacionais no primeiro ano. Resultado mensurável, não promessa.',
    accent: '#F59E0B',
    bg: 'rgba(245,158,11,0.06)',
  },
];

export default function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-14"
        >
          <span className="inline-block text-[#3A86FF] text-xs font-semibold tracking-widest uppercase mb-3">
            Por que a Nexa
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-tight mb-4">
            O que muda quando você trabalha com dados certos
          </h2>
          <p className="text-[#64748B] text-base leading-relaxed">
            Cada engajamento começa com um diagnóstico profundo. Os benefícios aparecem nos indicadores, não nos slides.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-white rounded-2xl p-6 border border-[rgba(10,37,64,0.07)] hover:border-[rgba(10,37,64,0.14)] hover:shadow-[0_8px_32px_rgba(10,37,64,0.06)] transition-all duration-300 cursor-default"
              >
                {/* Accent line top */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: b.accent }}
                />

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105"
                  style={{ background: b.bg, border: `1px solid ${b.accent}20` }}
                >
                  <Icon size={20} style={{ color: b.accent }} />
                </div>

                <h3 className="font-semibold text-[#0A2540] text-base mb-2.5 leading-snug">{b.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{b.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
