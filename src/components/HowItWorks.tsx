import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, FileText, Rocket, LineChart } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Diagnóstico',
    description: 'Imersão completa na operação da empresa. Entrevistas com lideranças, análise de dados existentes e mapeamento de processos críticos.',
    duration: '1–2 semanas',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Planejamento',
    description: 'Entregamos um plano de ação priorizado, com iniciativas ranqueadas por impacto e esforço. Cada item tem dono, prazo e métrica de sucesso.',
    duration: '1 semana',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Implementação',
    description: 'Execução lado a lado com seus times. Combinamos consultores sêniors e especialistas técnicos para garantir a entrega com qualidade.',
    duration: '4–12 semanas',
  },
  {
    number: '04',
    icon: LineChart,
    title: 'Acompanhamento',
    description: 'Monitoramento contínuo dos resultados. Reuniões de revisão mensais, ajustes de rota quando necessário e relatórios executivos periódicos.',
    duration: 'Ongoing',
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="como-funciona" ref={ref} className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-16"
        >
          <span className="inline-block text-[#3A86FF] text-xs font-semibold tracking-widest uppercase mb-3">
            Metodologia
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-tight mb-4">
            Como conduzimos cada engajamento
          </h2>
          <p className="text-[#64748B] text-base leading-relaxed">
            Um processo testado com mais de 300 empresas. Estruturado para minimizar riscos e maximizar resultados mensuráveis.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-[rgba(10,37,64,0.08)] mx-[calc(12.5%+32px)]" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Step circle with connector */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-shrink-0">
                      {/* Pulse ring */}
                      {i === 0 && (
                        <div className="absolute inset-0 rounded-full bg-[#3A86FF] opacity-20 animate-ping" />
                      )}
                      <div className="w-16 h-16 rounded-full bg-white border-2 border-[rgba(10,37,64,0.1)] flex flex-col items-center justify-center shadow-[0_4px_16px_rgba(10,37,64,0.06)] relative z-10 group-hover:border-[#3A86FF]">
                        <span className="text-[10px] font-bold text-[#3A86FF] tracking-wider">{step.number}</span>
                        <Icon size={14} className="text-[#0A2540] mt-0.5" />
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[rgba(10,37,64,0.04)] border border-[rgba(10,37,64,0.07)] text-[#64748B] text-[10px] font-medium">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="font-bold text-[#0A2540] text-lg mb-2.5">{step.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
