import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

function TypeWriter({ texts, delay = 0, speed = 80, pauseDuration = 3000, className = '' }: { texts: string[]; delay?: number; speed?: number; pauseDuration?: number; className?: string }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentText = texts[textIndex];

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    if (isTyping && !isDeleting) {
      if (displayed.length < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayed(currentText.slice(0, displayed.length + 1));
        }, speed);
        return () => clearTimeout(timeout);
      } else {
        // Selesai mengetik, jeda lalu mulai hapus
        const timeout = setTimeout(() => {
          setIsDeleting(true);
          setIsTyping(false);
        }, pauseDuration);
        return () => clearTimeout(timeout);
      }
    }

    if (isDeleting) {
      if (displayed.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, speed / 2);
        return () => clearTimeout(timeout);
      } else {
        // Selesai menghapus, pindah ke teks berikutnya
        setIsDeleting(false);
        setIsTyping(true);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [started, displayed, currentText, isTyping, isDeleting, speed, pauseDuration, texts]);

  return (
    <span className={className}>
      {displayed}
      {started && (
        <span className="inline-block w-[3px] h-[0.85em] bg-primary-400 ml-1 animate-pulse align-middle" />
      )}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-950 to-dark-950 -z-10" />
      
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-bold uppercase tracking-wider border border-primary-500/20">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              Tersedia untuk proyek baru
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-none mb-6">
              <TypeWriter 
                texts={['Software Engineer.', 'Fullstack Developer.', 'Problem Solver.']} 
                delay={400} 
                speed={80} 
                pauseDuration={3000}
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-500" 
              />
            </h1>
            
            <p className="text-lg text-dark-400 mb-8 max-w-sm mx-auto md:mx-0 leading-relaxed italic border-l-2 border-dark-700 pl-4">
              Membangun sistem monitoring industri yang skalabel dan aplikasi web berperforma tinggi.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-12">
              <a
                href="#portfolio"
                className="bg-primary-600 text-white px-8 py-3 rounded font-bold shadow-lg shadow-primary-900/20 uppercase text-xs tracking-widest hover:bg-primary-500 transition-all w-full sm:w-auto flex items-center justify-center gap-2 group"
              >
                Lihat Proyek
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/assets/cv.pdf"
                download
                className="bg-dark-800 text-white px-8 py-3 rounded font-bold uppercase text-xs tracking-widest hover:bg-dark-700 transition-all w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Unduh CV
              </a>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-6 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <SocialLink href="https://gitlab.com/jumarnow" icon={Github} label="GitLab" />
              <SocialLink href="https://linkedin.com/in/jumarno" icon={Linkedin} label="LinkedIn" />
              <SocialLink href="mailto:jumarno.mwb@gmail.com" icon={Mail} label="Email" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-md"
          >
            <div className="relative aspect-square">
              {/* Abstract decorative elements behind avatar */}
              <div className="absolute inset-0 bg-primary-500/10 blur-3xl rounded-full" />
              <div className="absolute inset-10 rounded-2xl bg-gradient-to-tr from-dark-800 to-dark-700 border border-dark-600 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden flex items-center justify-center group">
                <img
                  src="/assets/ilustrasi_saya.jpg"
                  alt="Jumarno"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-dark-800 border border-dark-700 p-4 rounded-xl shadow-xl flex items-center gap-4">
                <div className="font-mono flex flex-col">
                  <span className="text-xs text-dark-400">Pengalaman</span>
                  <span className="text-xl font-bold text-primary-400">5+ Tahun</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-dark-400 hover:text-white transition-colors"
    >
      <Icon className="w-6 h-6" />
    </a>
  );
}
