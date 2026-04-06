import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, LayoutDashboard, GitBranch, Map, Cpu, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'Diagnóstico empresarial',
    description: 'Mapeamento completo da operação: processos, pessoas, tecnologia e dados. Identificamos onde estão as perdas ocultas e as oportunidades não capturadas.',
    tag: 'Início do engajamento',
    featured: true,
  },
  {
    icon: LayoutDashboard,
    title: 'Business Intelligence',
    description: 'Dashboards executivos e operacionais conectados às suas fontes de dados reais. Visibilidade em tempo real para decisões precisas.',
    tag: 'Dados & Analytics',
    featured: false,
  },
  {
    icon: GitBranch,
    title: 'Automação de processos',
    description: 'Eliminamos trabalho repetitivo com automações inteligentes. Seus times focam no que realmente importa para o negócio.',
    tag: 'Operações',
    featured: false,
  },
  {
    icon: Map,
    title: 'Planejamento estratégico',
    description: 'Metodologia proprietária para construção de planos anuais robustos, com OKRs alinhados e métricas de acompanhamento.',
    tag: 'Estratégia',
    featured: false,
  },
  {
    icon: Cpu,
    title: 'Transformação digital',
    description: 'Implantação de tecnologias que mudam como a empresa opera: ERP, CRM, plataformas de dados e ferramentas de colaboração.',
    tag: 'Tecnologia',
    featured: false,
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="servicos" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-14"
        >
          <span className="inline-block text-[#3A86FF] text-xs font-semibold tracking-widest uppercase mb-3">
            Serviços
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-tight mb-4">
            Soluções para cada fase do crescimento
          </h2>
          <p className="text-[#64748B] text-base leading-relaxed">
            Do diagnóstico à implementação, acompanhamos sua empresa em cada etapa da transformação.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Featured card (larger) */}
          {services.filter(s => s.featured).map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-1 lg:row-span-2 group relative bg-[#0A2540] rounded-2xl p-7 border border-[rgba(58,134,255,0.2)] hover:border-[rgba(58,134,255,0.4)] hover:shadow-[0_16px_48px_rgba(10,37,64,0.2)] transition-all duration-300 cursor-default flex flex-col"
              >
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#3A86FF] rounded-full opacity-[0.06] blur-3xl" />
                </div>

                <span className="relative inline-block px-2.5 py-1 rounded-md bg-[rgba(58,134,255,0.15)] border border-[rgba(58,134,255,0.25)] text-[#93C5FD] text-[10px] font-semibold tracking-wider uppercase mb-6 self-start">
                  {s.tag}
                </span>

                <div className="relative w-12 h-12 rounded-xl bg-[rgba(58,134,255,0.12)] border border-[rgba(58,134,255,0.2)] flex items-center justify-center mb-5">
                  <Icon size={22} className="text-[#3A86FF]" />
                </div>

                <h3 className="relative font-bold text-white text-xl mb-3 leading-tight">{s.title}</h3>
                <p className="relative text-[#93C5FD]/70 text-sm leading-relaxed flex-1">{s.description}</p>

                <div className="relative mt-8 pt-6 border-t border-[rgba(255,255,255,0.07)]">
                  <a href="#contato" className="inline-flex items-center gap-2 text-[#3A86FF] text-sm font-medium hover:gap-3 transition-all duration-150 group/link">
                    Saber mais
                    <ArrowRight size={15} className="transition-transform group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}

          {/* Regular cards */}
          {services.filter(s => !s.featured).map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: (i + 1) * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-[#F8FAFC] rounded-2xl p-6 border border-[rgba(10,37,64,0.07)] hover:border-[rgba(10,37,64,0.14)] hover:bg-white hover:shadow-[0_8px_32px_rgba(10,37,64,0.06)] transition-all duration-300 cursor-default"
              >
                {/* Accent left bar */}
                <div className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full bg-[#3A86FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <span className="inline-block px-2 py-0.5 rounded text-[#94A3B8] text-[10px] font-medium tracking-wider uppercase mb-4 bg-[rgba(10,37,64,0.04)]">
                  {s.tag}
                </span>

                <div className="w-10 h-10 rounded-xl bg-white border border-[rgba(10,37,64,0.08)] flex items-center justify-center mb-4 group-hover:border-[rgba(58,134,255,0.2)] group-hover:bg-[rgba(58,134,255,0.04)] transition-all duration-300">
                  <Icon size={18} className="text-[#334E6B] group-hover:text-[#3A86FF] transition-colors duration-300" />
                </div>

                <h3 className="font-semibold text-[#0A2540] text-base mb-2 leading-snug">{s.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
