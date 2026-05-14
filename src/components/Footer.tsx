import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-dark-800 py-8 lg:h-20 flex flex-col lg:flex-row items-center justify-between px-6 lg:px-10 text-xs font-mono gap-4 lg:gap-0">
      <div className="flex gap-4 lg:gap-8 text-dark-500">
        {/* <span>LOKASI: <span className="text-dark-300">INDONESIA</span></span> */}
        © {currentYear} JUMARNO DEVELOPER
      </div>
      <div className="text-dark-500 text-center">
        {/* © {currentYear} JUMARNO DEVELOPER */}
      </div>
      <div className="flex gap-6 items-center">
        <div className="flex items-center gap-4">
          <SocialLink href="https://gitlab.com/jumarnow" icon={Github} />
          <SocialLink href="https://linkedin.com/in/jumarno" icon={Linkedin} />
          <SocialLink href="mailto:jumarno.mwb@gmail.com" icon={Mail} />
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
