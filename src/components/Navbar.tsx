import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang', href: '#about' },
  { name: 'Keahlian', href: '#skills' },
  { name: 'Portofolio', href: '#portfolio' },
  { name: 'Pengalaman', href: '#experience' },
  { name: 'Kontak', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
        isScrolled
          ? 'bg-dark-950/80 backdrop-blur-md py-3 border-dark-800 shadow-sm'
          : 'bg-transparent py-4 border-transparent'
      )}
    >
      <div className="container mx-auto px-6 max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary-500 rounded flex items-center justify-center text-dark-900 font-bold text-sm">
            J
          </div>
          <a href="#home" className="text-lg font-extrabold tracking-tight text-white">
            JUMARNO<span className="text-primary-500">.DEV</span>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] font-semibold text-dark-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 px-4 py-1.5 rounded-md bg-primary-500/10 border border-primary-500/30 text-primary-400 hover:bg-primary-500/20 text-[13px] font-semibold transition-all"
          >
            Hubungi Saya
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden p-2 text-dark-200 hover:text-white"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 p-6 md:hidden"
          >
            <div className="absolute inset-0 bg-dark-950/95 backdrop-blur-xl" />
            <div className="relative h-full flex flex-col bg-dark-900 border border-dark-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="p-6 flex items-center justify-between border-b border-dark-800">
                <span className="text-xl font-bold">jumarno.</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-dark-200 hover:text-white bg-dark-800 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 flex flex-col p-6 gap-1 overflow-y-auto">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base py-3 border-b border-dark-800/50 text-dark-200 hover:text-white font-medium"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
