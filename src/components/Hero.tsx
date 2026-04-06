import { motion, type Variants } from 'framer-motion';
import { ArrowRight, CheckCircle, MessageSquare, TrendingUp, BarChart3, Zap } from 'lucide-react';

const cubicBezier = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: cubicBezier },
  }),
};

const points = [
  { icon: BarChart3, text: 'Estratégia baseada em dados' },
  { icon: Zap, text: 'Processos mais eficientes' },
  { icon: TrendingUp, text: 'Crescimento com previsibilidade' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0A2540] flex items-center overflow-hidden">
      {/* Background grid + glow */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#3A86FF] rounded-full opacity-[0.07] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#3A86FF] rounded-full opacity-[0.05] blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <div>
            {/* Badge */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(58,134,255,0.35)] bg-[rgba(58,134,255,0.08)] mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3A86FF] animate-pulse" />
              <span className="text-[#93C5FD] text-xs font-medium tracking-wide">+300 empresas atendidas</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] tracking-[-0.03em] mb-5"
            >
              Transforme dados em{' '}
              <span className="text-[#3A86FF]">decisões estratégicas</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-[#93C5FD]/80 text-lg leading-relaxed mb-8 max-w-lg"
            >
              Consultoria especializada para empresas que querem crescer com eficiência e tecnologia. Resultados mensuráveis, estratégia sob medida.
            </motion.p>

            {/* Points */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col gap-3 mb-10"
            >
              {points.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[rgba(58,134,255,0.12)] flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-[#3A86FF]" />
                  </div>
                  <span className="text-[#CBD5E1] text-sm font-medium">{text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#contato"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#3A86FF] text-white text-sm font-semibold hover:bg-[#2563EB] transition-all duration-150 shadow-[0_0_0_1px_rgba(58,134,255,0.4),0_4px_16px_rgba(58,134,255,0.3)] hover:shadow-[0_0_0_1px_rgba(37,99,235,0.5),0_4px_20px_rgba(37,99,235,0.4)] group"
              >
                Solicitar diagnóstico gratuito
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[rgba(255,255,255,0.12)] text-white text-sm font-medium hover:bg-white/5 hover:border-white/20 transition-all duration-150"
              >
                <MessageSquare size={15} className="text-[#93C5FD]" />
                Falar com especialista
              </a>
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] backdrop-blur-sm p-6 shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
                {/* Header card */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[#64748B] text-xs mb-1">Painel estratégico</p>
                    <p className="text-white font-semibold text-sm">Visão executiva</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[rgba(16,185,129,0.12)] border border-[rgba(16,185,129,0.2)] text-[#10B981] text-xs font-medium">
                    Ao vivo
                  </span>
                </div>

                {/* Metric cards */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Crescimento', value: '+23%', color: '#10B981', bg: 'rgba(16,185,129,0.08)' },
                    { label: 'Eficiência', value: '94%', color: '#3A86FF', bg: 'rgba(58,134,255,0.08)' },
                    { label: 'ROI', value: '3.2x', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl p-3.5" style={{ background: m.bg, border: `1px solid ${m.color}20` }}>
                      <p className="text-[#64748B] text-[10px] mb-1.5">{m.label}</p>
                      <p className="font-bold text-xl text-white" style={{ color: m.color }}>{m.value}</p>
                    </div>
                  ))}
                </div>

                {/* Chart bar visual */}
                <div className="rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] p-4 mb-4">
                  <div className="flex items-end justify-between gap-2 h-20">
                    {[40, 55, 48, 70, 62, 85, 78, 92].map((h, i) => (
                      <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 7 ? '#3A86FF' : 'rgba(58,134,255,0.2)' }} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'].map((m) => (
                      <span key={m} className="text-[#475569] text-[9px]">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Bottom list */}
                <div className="flex flex-col gap-2">
                  {[
                    { label: 'Custo operacional', pct: 68, color: '#3A86FF' },
                    { label: 'Satisfação de clientes', pct: 97, color: '#10B981' },
                    { label: 'Processos otimizados', pct: 84, color: '#F59E0B' },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between mb-1">
                        <span className="text-[#94A3B8] text-[10px]">{item.label}</span>
                        <span className="text-[10px] font-medium" style={{ color: item.color }}>{item.pct}%</span>
                      </div>
                      <div className="h-1 rounded-full bg-[rgba(255,255,255,0.06)]">
                        <div className="h-1 rounded-full" style={{ width: `${item.pct}%`, background: item.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex items-center gap-2.5"
              >
                <CheckCircle size={16} className="text-[#10B981]" />
                <div>
                  <p className="text-[#0A2540] text-xs font-semibold">Diagnóstico concluído</p>
                  <p className="text-[#64748B] text-[10px]">3 insights críticos</p>
                </div>
              </motion.div>

              {/* Floating metric */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-[#0A2540] border border-[rgba(58,134,255,0.25)] rounded-xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
              >
                <p className="text-[#64748B] text-[10px] mb-0.5">Crescimento médio</p>
                <p className="text-white font-bold text-base">+20% ao ano</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
