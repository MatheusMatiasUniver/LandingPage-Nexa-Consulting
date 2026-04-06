import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Users, Globe, Lightbulb } from 'lucide-react';

const pillars = [
  { icon: Award, label: 'Excelência comprovada', desc: '+300 projetos entregues com resultados documentados' },
  { icon: Users, label: 'Time sênior', desc: 'Consultores com média de 15 anos de experiência de mercado' },
  { icon: Globe, label: 'Presença nacional', desc: 'Atuação em 18 estados com times regionais especializados' },
  { icon: Lightbulb, label: 'Abordagem proprietária', desc: 'Metodologia NexaOps desenvolvida ao longo de 10 anos' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="sobre" ref={ref} className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-[#3A86FF] text-xs font-semibold tracking-widest uppercase mb-3">
              Sobre a Nexa
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-tight mb-5">
              Uma consultoria construída para gerar resultados reais
            </h2>
            <p className="text-[#64748B] text-base leading-relaxed mb-5">
              Fundada em 2014, a Nexa Consulting nasceu da convicção de que decisões empresariais precisam ser baseadas em dados, não em suposições. Ao longo de uma década, desenvolvemos uma metodologia proprietária que combina análise quantitativa rigorosa com execução pragmática.
            </p>
            <p className="text-[#64748B] text-base leading-relaxed mb-8">
              Não somos uma consultoria de relatórios. Somos parceiros de execução. Nossos consultores trabalham lado a lado com os times de nossos clientes, garantindo que cada recomendação saia do papel e gere impacto mensurável no negócio.
            </p>

            {/* Pillar grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
                    className="flex gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[rgba(58,134,255,0.08)] border border-[rgba(58,134,255,0.14)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={16} className="text-[#3A86FF]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0A2540] text-sm mb-1">{p.label}</p>
                      <p className="text-[#64748B] text-xs leading-relaxed">{p.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main visual block */}
            <div className="rounded-2xl bg-[#0A2540] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#3A86FF] rounded-full opacity-[0.06] blur-3xl pointer-events-none" />

              <p className="text-[#64748B] text-xs uppercase tracking-widest mb-6 font-medium">Nossa trajetória</p>

              <div className="space-y-5">
                {[
                  { year: '2014', event: 'Fundação com foco em PMEs de alta crescimento' },
                  { year: '2017', event: 'Expansão para grandes empresas e metodologia NexaOps' },
                  { year: '2019', event: 'Abertura de 3 escritórios regionais no Brasil' },
                  { year: '2021', event: 'Lançamento da prática de transformação digital' },
                  { year: '2024', event: '+300 empresas atendidas, 97% de satisfação' },
                ].map((item, i) => (
                  <div key={item.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-[#3A86FF] flex-shrink-0 mt-1" />
                      {i < 4 && <div className="w-px flex-1 bg-[rgba(58,134,255,0.2)] mt-1.5 mb-0" />}
                    </div>
                    <div className="pb-4">
                      <span className="text-[#3A86FF] text-xs font-bold tracking-wide">{item.year}</span>
                      <p className="text-[#93C5FD]/70 text-sm mt-0.5">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decoration block */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl border-2 border-[rgba(58,134,255,0.15)] bg-white -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
