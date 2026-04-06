import { Globe, AtSign, Share2, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const links = {
  services: [
    { label: 'Diagnóstico empresarial', href: '#servicos' },
    { label: 'Business Intelligence', href: '#servicos' },
    { label: 'Automação de processos', href: '#servicos' },
    { label: 'Planejamento estratégico', href: '#servicos' },
    { label: 'Transformação digital', href: '#servicos' },
  ],
  company: [
    { label: 'Sobre a Nexa', href: '#sobre' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Cases de sucesso', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Carreiras', href: '#' },
  ],
};

const socials = [
  { icon: Globe, href: '#', label: 'LinkedIn' },
  { icon: AtSign, href: '#', label: 'Twitter / X' },
  { icon: Share2, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A2540] border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-14 grid lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-8 h-8 rounded-lg bg-[#3A86FF] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="font-semibold text-lg text-white tracking-tight">Nexa Consulting</span>
            </a>
            <p className="text-[#64748B] text-sm leading-relaxed mb-6">
              Consultoria estratégica e transformação digital para empresas que querem crescer com dados e eficiência.
            </p>

            {/* Contact info */}
            <div className="space-y-2.5">
              <a href="mailto:contato@nexaconsulting.com.br" className="flex items-center gap-2.5 text-[#64748B] hover:text-[#93C5FD] text-xs transition-colors">
                <Mail size={13} />
                contato@nexaconsulting.com.br
              </a>
              <div className="flex items-start gap-2.5 text-[#64748B] text-xs">
                <MapPin size={13} className="mt-0.5 flex-shrink-0" />
                Av. Paulista, 1000 – São Paulo, SP
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-white text-xs font-semibold tracking-wider uppercase mb-5">Serviços</p>
            <ul className="space-y-3">
              {links.services.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[#64748B] hover:text-[#93C5FD] text-sm transition-colors inline-flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5 translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-white text-xs font-semibold tracking-wider uppercase mb-5">Empresa</p>
            <ul className="space-y-3">
              {links.company.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[#64748B] hover:text-[#93C5FD] text-sm transition-colors inline-flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5 translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA sidebar */}
          <div>
            <p className="text-white text-xs font-semibold tracking-wider uppercase mb-5">Comece agora</p>
            <div className="rounded-xl bg-[rgba(58,134,255,0.08)] border border-[rgba(58,134,255,0.2)] p-5">
              <p className="text-[#93C5FD] text-sm font-medium mb-2">Diagnóstico gratuito</p>
              <p className="text-[#64748B] text-xs leading-relaxed mb-4">
                30 minutos com um especialista. Sem compromisso.
              </p>
              <a
                href="#contato"
                className="block text-center px-4 py-2.5 rounded-lg bg-[#3A86FF] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors"
              >
                Solicitar diagnóstico
              </a>
            </div>

            {/* Socials */}
            <div className="mt-6">
              <p className="text-[#475569] text-xs mb-3">Siga a Nexa</p>
              <div className="flex gap-2">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-9 h-9 rounded-lg bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.07)] flex items-center justify-center text-[#64748B] hover:text-[#93C5FD] hover:border-[rgba(58,134,255,0.3)] transition-all duration-150"
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-[rgba(255,255,255,0.06)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#475569] text-xs">
            © 2024 Nexa Consulting. Todos os direitos reservados.
          </p>
          <div className="flex gap-5">
            {['Política de privacidade', 'Termos de uso'].map((l) => (
              <a key={l} href="#" className="text-[#475569] hover:text-[#64748B] text-xs transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
