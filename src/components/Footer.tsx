import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-dark-800 py-8 lg:h-20 flex flex-col lg:flex-row items-center justify-between px-6 lg:px-10 text-xs font-mono gap-4 lg:gap-0">
      <div className="flex gap-4 lg:gap-8 text-dark-500">
        <span>STATUS_SISTEM: <span className="text-green-500">STABIL</span></span>
        <span>LOKASI: <span className="text-dark-300">INDONESIA</span></span>
      </div>
      <div className="text-dark-500 text-center">
        © {currentYear} JUMARNO DEVELOPER — DIRANCANG UNTUK PERFORMA
      </div>
      <div className="flex gap-6 items-center">
        <div className="flex items-center gap-4">
          <SocialLink href="https://github.com" icon={Github} />
          <SocialLink href="https://linkedin.com" icon={Linkedin} />
          <SocialLink href="mailto:hello@jumarno.dev" icon={Mail} />
        </div>
        <div className="hidden lg:flex items-center gap-2 border-l border-dark-800 pl-6">
          <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
          <span className="text-primary-400 uppercase tracking-widest font-bold">Build V.2.4.0</span>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-dark-500 hover:text-white hover:text-primary-400 transition-colors"
    >
      <Icon className="w-4 h-4" />
    </a>
  );
}
