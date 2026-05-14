import { Section, SectionTitle } from './Section';
import { motion } from 'motion/react';
import { ExternalLink, Github, Lock } from 'lucide-react';

const techIcons: Record<string, string> = {
  'Laravel': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  'Laravel 12': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  'Vue.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
  'Vue.js 3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
  'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'Tailwind CSS v4': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'Tailwind': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'Nuxt': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg',
  'Express': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'Pinia': 'https://pinia.vuejs.org/logo.svg',
  'Inertia.js': 'https://avatars.githubusercontent.com/u/47703742?s=200&v=4',
};

const projects = [
  {
    title: 'ERP System - Akuntansi & RBAC',
    description: 'Sistem ERP dengan fokus pada Akuntansi (Chart of Accounts, Jurnal, Buku Besar, Neraca Saldo), Manajemen Hak Akses (Users, Roles, Permissions, Scopes), dan Master Data. Arsitektur terpisah /be (API Backend) dan /fe (SPA Frontend).',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80',
    tags: ['Laravel 12', 'Vue.js 3', 'TypeScript', 'Tailwind CSS v4', 'Pinia', 'Sanctum'],
    role: 'Fullstack Developer',
    demoUrl: null,
    githubUrl: null,
    features: [
      'Modul Akuntansi: COA, Jurnal Umum, Buku Besar, Neraca Saldo',
      'RBAC: Users, Roles, Permissions, Scopes',
      'Master Data Management',
      'API Docs dengan Dedoc Scramble',
    ],
    techDetail: {
      backend: 'Laravel 12 (PHP 8.2), Laravel Sanctum, Dedoc Scramble',
      frontend: 'Vue.js 3, Vite, TypeScript, Tailwind CSS v4, Pinia',
    },
  },
  {
    title: 'Manufacturing Execution System (MES)',
    description: 'Sistem komprehensif untuk monitoring produksi, melacak output mesin, dan menyediakan dashboard real-time untuk manajer lantai produksi.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80',
    tags: ['Vue.js', 'Laravel', 'MySQL', 'WebSocket'],
    role: 'Fullstack Developer',
    demoUrl: null,
    githubUrl: null,
  },
  {
    title: 'Manajer Display & Instruksi Mesin',
    description: 'Sistem display digital yang menampilkan instruksi operator, blueprint, dan manajemen multi-display langsung di lini produksi.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80',
    tags: ['Nuxt', 'Node.js', 'MQTT', 'Docker'],
    role: 'Fullstack Developer',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Manajemen Voucher Reseller',
    description: 'Platform B2B berperforma tinggi untuk mengelola voucher reseller, pembuatan massal, pelacakan, dan dashboard admin yang lengkap.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80',
    tags: ['React', 'Express', 'PostgreSQL', 'Tailwind'],
    role: 'Fokus Backend',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'EduLMS - Manajemen Pembelajaran',
    description: 'Sistem pembelajaran online yang mendukung akses multi-peran (guru, siswa), manajemen kursus, tugas, dan penilaian.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80',
    tags: ['Laravel', 'Vue.js', 'Tailwind CSS'],
    role: 'Fullstack Developer',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI Asisten Guru - SaaS Kependidikan',
    description: 'Aplikasi SaaS asisten digital kependidikan berbasis AI untuk sekolah. Mengotomatisasi tugas administratif guru seperti pengelolaan administrasi kelas, pembuatan modul ajar, dan bank soal. Mendukung pembuatan Modul Ajar Deep Learning, Kurikulum Berbasis Cinta (KBC), Generator Soal HOTS, hingga Asesmen Holistik sesuai Kurikulum Nasional 2025/2026 dengan pendekatan Mindful, Meaningful & Joyful Learning.',
    image: '/assets/guru_ai.png',
    tags: ['Laravel', 'Inertia.js', 'Vue.js', 'MySQL', 'AI/OpenAI'],
    role: 'Fullstack Developer',
    demoUrl: 'https://asisten.eduschool.my.id/',
    githubUrl: null,
    features: [
      'Generator Modul Ajar Deep Learning & KBC',
      'Generator Soal HOTS berbasis AI',
      'Asesmen Holistik Kurikulum Nasional 2025/2026',
      'Pengelolaan Administrasi Kelas & Bank Soal',
      'Pendekatan Mindful, Meaningful & Joyful Learning',
    ],
    techDetail: {
      backend: 'Laravel, Inertia.js, MySQL',
      frontend: 'Vue.js, Tailwind CSS',
    },
  },
];

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-dark-900/50">
      <SectionTitle 
        title="Proyek Unggulan" 
        subtitle="Pilihan karya yang mencakup sistem industri, aplikasi web, dan solusi bisnis." 
      />
      
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-dark-850 border border-dark-800 p-6 flex flex-col group cursor-pointer hover:border-primary-500/50 transition-all rounded ${'features' in project ? 'md:col-span-2' : ''}`}
          >
            <div className={`${'features' in project ? 'grid md:grid-cols-2 gap-6' : ''}`}>
              <div>
                <div className="relative aspect-video overflow-hidden bg-dark-800 mb-4 rounded">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent transition-opacity group-hover:opacity-0" />
                  <div className="absolute bottom-2 left-3 text-[10px] bg-primary-500 text-dark-900 px-2 py-0.5 rounded font-bold uppercase tracking-widest">
                    {project.role}
                  </div>
                </div>
                
                <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
                <p className="text-dark-500 text-sm mb-4 line-clamp-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-4">
                  {project.tags.map(tag => (
                    <div 
                      key={tag} 
                      className="flex items-center gap-1.5 group/tag"
                      title={tag}
                    >
                      {techIcons[tag] ? (
                        <img src={techIcons[tag]} alt={tag} className="w-6 h-6" />
                      ) : (
                        <span className="text-[10px] px-2 py-1 bg-dark-950 text-dark-400 rounded font-bold tracking-widest">
                          {tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {'features' in project && (project as any).features && (
                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-3">Fitur Utama</h4>
                    <ul className="space-y-2">
                      {(project as any).features.map((feature: string) => (
                        <li key={feature} className="text-dark-300 text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-3">Tech Stack</h4>
                    <div className="space-y-2 text-sm">
                      <p className="text-dark-300"><span className="text-dark-100 font-medium">Backend:</span> {(project as any).techDetail.backend}</p>
                      <p className="text-dark-300"><span className="text-dark-100 font-medium">Frontend:</span> {(project as any).techDetail.frontend}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4 mt-auto border-t border-dark-800 pt-4">
              {project.demoUrl ? (
                <a 
                  href={project.demoUrl}
                  className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest hover:text-primary-400 transition-colors text-dark-400"
                >
                  <ExternalLink className="w-3 h-3" /> Demo Langsung
                </a>
              ) : null}
              {project.githubUrl ? (
                <a 
                  href={project.githubUrl}
                  className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest hover:text-primary-400 transition-colors text-dark-400"
                >
                  <Github className="w-3 h-3" /> Kode Sumber
                </a>
              ) : null}
              {!project.demoUrl && !project.githubUrl && (
                <span className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-dark-600">
                  <Lock className="w-3 h-3" /> Proyek Internal
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 bg-dark-850/50 border border-dark-800/50 rounded p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">50+</div>
          <div className="text-[10px] text-dark-500 uppercase font-bold tracking-widest mt-1">Proyek</div>
        </div>
        <div className="text-center md:border-l md:border-dark-800">
          <div className="text-2xl font-bold text-white">6+</div>
          <div className="text-[10px] text-dark-500 uppercase font-bold tracking-widest mt-1">Tahun Pengalaman</div>
        </div>
        <div className="text-center border-l md:border-dark-800 border-dark-800/20">
          <div className="text-2xl font-bold text-white">12</div>
          <div className="text-[10px] text-dark-500 uppercase font-bold tracking-widest mt-1">Negara</div>
        </div>
        <div className="text-center border-l md:border-dark-800 border-dark-800/20">
          <div className="text-2xl font-bold text-white">100%</div>
          <div className="text-[10px] text-dark-500 uppercase font-bold tracking-widest mt-1">Uptime</div>
        </div>
      </div>
    </Section>
  );
}
