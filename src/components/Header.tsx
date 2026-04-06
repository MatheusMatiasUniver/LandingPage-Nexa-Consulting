import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(10,37,64,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#3A86FF] flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-sm tracking-tight">N</span>
            </div>
            <span className={`font-semibold text-lg tracking-tight transition-colors ${scrolled ? 'text-[#0A2540]' : 'text-white'}`}>
              Nexa Consulting
            </span>
          </a>

          {/* Nav Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  scrolled
                    ? 'text-[#334E6B] hover:text-[#0A2540] hover:bg-[#F1F5F9]'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contato"
              className="px-5 py-2.5 rounded-lg bg-[#3A86FF] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors duration-150 shadow-[0_0_0_1px_rgba(58,134,255,0.3),0_2px_8px_rgba(58,134,255,0.25)]"
            >
              Solicitar diagnóstico
            </a>
          </div>

          {/* Menu Mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-[#0A2540] hover:bg-[#F1F5F9]' : 'text-white hover:bg-white/10'
            }`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="md:hidden bg-white border-t border-[rgba(10,37,64,0.08)] shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-[#334E6B] hover:text-[#0A2540] hover:bg-[#F1F5F9] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-[rgba(10,37,64,0.08)] mt-2">
                <a
                  href="#contato"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg bg-[#3A86FF] text-white text-sm font-semibold text-center hover:bg-[#2563EB] transition-colors"
                >
                  Solicitar diagnóstico
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
