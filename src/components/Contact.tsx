import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Mail, Building2, User, MessageSquare } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

const initialState: FormData = { name: '', email: '', company: '', message: '' };

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = 'Nome é obrigatório';
  if (!data.email.trim()) errors.email = 'E-mail é obrigatório';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'E-mail inválido';
  if (!data.company.trim()) errors.company = 'Empresa é obrigatória';
  if (!data.message.trim()) errors.message = 'Mensagem é obrigatória';
  else if (data.message.trim().length < 20) errors.message = 'Mensagem muito curta (mín. 20 caracteres)';
  return errors;
}

interface FieldProps {
  label: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, icon: Icon, error, children }: FieldProps) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-medium text-[#334E6B] mb-2">
        <Icon size={12} className="text-[#64748B]" />
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="flex items-center gap-1.5 text-red-500 text-xs mt-1.5"
          >
            <AlertCircle size={11} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass = (hasError: boolean) =>
  `w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border text-[#0A2540] text-sm placeholder:text-[#94A3B8] transition-all duration-150 outline-none focus:ring-2 focus:ring-[#3A86FF]/20 ${
    hasError
      ? 'border-red-300 focus:border-red-400'
      : 'border-[rgba(10,37,64,0.1)] focus:border-[#3A86FF] hover:border-[rgba(10,37,64,0.2)]'
  }`;

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState<FormData>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setForm(initialState);
      setErrors({});
    }, 1800);
  };

  return (
    <section id="contato" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-[#3A86FF] text-xs font-semibold tracking-widest uppercase mb-3">
              Contato
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-tight mb-5">
              Vamos conversar sobre o seu negócio
            </h2>
            <p className="text-[#64748B] text-base leading-relaxed mb-8">
              Preencha o formulário e um consultor sênior entrará em contato em até 1 dia útil para agendar seu diagnóstico gratuito.
            </p>

            {/* Info cards */}
            <div className="space-y-4">
              {[
                {
                  label: 'E-mail',
                  value: 'contato@nexaconsulting.com.br',
                  icon: Mail,
                },
                {
                  label: 'Sede',
                  value: 'Av. Paulista, 1000 – São Paulo, SP',
                  icon: Building2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[rgba(10,37,64,0.07)]">
                    <div className="w-10 h-10 rounded-lg bg-[rgba(58,134,255,0.08)] border border-[rgba(58,134,255,0.14)] flex items-center justify-center flex-shrink-0">
                      <Icon size={17} className="text-[#3A86FF]" />
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs mb-0.5">{item.label}</p>
                      <p className="text-[#0A2540] text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Response time badge */}
            <div className="mt-6 flex items-center gap-2.5 p-3.5 rounded-xl bg-[rgba(16,185,129,0.06)] border border-[rgba(16,185,129,0.15)]">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse flex-shrink-0" />
              <p className="text-[#334E6B] text-sm">
                <span className="font-semibold text-[#0A2540]">Resposta em até 4 horas</span> em dias úteis
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white rounded-2xl border border-[rgba(10,37,64,0.1)] p-8 shadow-[0_8px_40px_rgba(10,37,64,0.06)]">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)] flex items-center justify-center mb-5">
                      <CheckCircle size={28} className="text-[#10B981]" />
                    </div>
                    <h3 className="font-bold text-[#0A2540] text-xl mb-2">Mensagem enviada!</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed max-w-xs">
                      Recebemos seu contato. Um consultor sênior da Nexa vai retornar em até 1 dia útil.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 px-5 py-2.5 rounded-xl border border-[rgba(10,37,64,0.1)] text-[#334E6B] text-sm hover:bg-[#F8FAFC] transition-colors"
                    >
                      Enviar nova mensagem
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Nome completo" icon={User} error={errors.name}>
                        <input
                          type="text"
                          placeholder="João Silva"
                          value={form.name}
                          onChange={handleChange('name')}
                          className={inputClass(!!errors.name)}
                        />
                      </Field>

                      <Field label="E-mail corporativo" icon={Mail} error={errors.email}>
                        <input
                          type="email"
                          placeholder="joao@empresa.com"
                          value={form.email}
                          onChange={handleChange('email')}
                          className={inputClass(!!errors.email)}
                        />
                      </Field>
                    </div>

                    <Field label="Empresa" icon={Building2} error={errors.company}>
                      <input
                        type="text"
                        placeholder="Nome da sua empresa"
                        value={form.company}
                        onChange={handleChange('company')}
                        className={inputClass(!!errors.company)}
                      />
                    </Field>

                    <Field label="Como podemos ajudar?" icon={MessageSquare} error={errors.message}>
                      <textarea
                        rows={4}
                        placeholder="Conte um pouco sobre o desafio que sua empresa está enfrentando..."
                        value={form.message}
                        onChange={handleChange('message')}
                        className={`${inputClass(!!errors.message)} resize-none`}
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-3.5 rounded-xl bg-[#3A86FF] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#2563EB] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 shadow-[0_4px_16px_rgba(58,134,255,0.25)]"
                    >
                      {status === 'loading' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Solicitar diagnóstico gratuito
                        </>
                      )}
                    </button>

                    <p className="text-center text-[#94A3B8] text-xs">
                      Sem spam. Seus dados estão seguros e não serão compartilhados.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
