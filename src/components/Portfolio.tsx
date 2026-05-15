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
    tags: ['Nuxt', 'Node.js', 'Docker'],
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
  {
    title: 'Aplikasi Pembayaran Sekolah dengan Payment Gateway',
    description: 'Solusi pembayaran sekolah online yang memungkinkan orang tua atau wali murid melakukan pembayaran berbagai biaya sekolah langsung dari perangkat mereka. Fitur payment gateway memfasilitasi transaksi yang aman dan efisien melalui berbagai metode pembayaran seperti kartu kredit/debit, transfer bank, e-wallet, atau metode pembayaran digital lainnya.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80',
    tags: ['Laravel', 'Vue.js', 'MySQL'],
    role: 'Fullstack Developer',
    demoUrl: null,
    githubUrl: null,
  },
  {
    title: 'Aplikasi POS Percetakan',
    description: 'Aplikasi Point of Sale khusus percetakan dengan fitur lengkap untuk mengelola operasional harian. Sudah digunakan secara internal untuk kebutuhan bisnis percetakan.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80',
    tags: ['Laravel', 'Tailwind CSS', 'MySQL'],
    role: 'Fullstack Developer',
    demoUrl: null,
    githubUrl: null,
    features: [
      'Cetak Invoice & SPK (Surat Perintah Kerja)',
      'Manajemen Penggajian Karyawan',
      'Pencatatan Penjualan & Profit',
      'Pencatatan Pengeluaran',
    ],
    techDetail: {
      backend: 'Laravel, MySQL',
      frontend: 'Tailwind CSS',
    },
  },
  {
    title: 'Duit AI',
    description: 'Aplikasi pencatatan keuangan pribadi berbasis AI untuk membantu mengelola pemasukan, pengeluaran, dan analisis keuangan secara cerdas.',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80',
    tags: ['React', 'Express', 'PostgreSQL'],
    role: 'Fullstack Developer',
    demoUrl: 'https://my-duit-ai-v2.wd1ea4.easypanel.host/',
    githubUrl: null,
  },
];

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-dark-900/50">
      <SectionTitle 
        title="Proyek Unggulan" 
        subtitle="Pilihan karya yang mencakup sistem industri, aplikasi web, dan solusi bisnis." 
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="bg-dark-850 border border-dark-800 p-4 flex flex-col group cursor-pointer hover:border-primary-500/50 transition-all rounded"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-dark-800 mb-3 rounded">
              <img 
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              <div className="absolute bottom-2 left-2 text-[9px] bg-primary-500 text-dark-900 px-1.5 py-0.5 rounded font-bold uppercase tracking-widest">
                {project.role}
              </div>
            </div>
            
            <h3 className="text-white font-bold text-sm mb-1.5 line-clamp-1">{project.title}</h3>
            <p className="text-dark-500 text-xs mb-3 line-clamp-2 leading-relaxed">
              {project.description}
            </p>
            
            {'features' in project && (project as any).features && (
              <ul className="space-y-1 mb-3">
                {(project as any).features.slice(0, 3).map((feature: string) => (
                  <li key={feature} className="text-dark-300 text-[11px] flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                    <span className="line-clamp-1">{feature}</span>
                  </li>
                ))}
                {(project as any).features.length > 3 && (
                  <li className="text-dark-500 text-[11px] pl-2.5">+{(project as any).features.length - 3} lainnya</li>
                )}
              </ul>
            )}
            
            <div className="flex flex-wrap gap-2 mb-3 mt-auto">
              {project.tags.map(tag => (
                <div key={tag} title={tag}>
                  {techIcons[tag] ? (
                    <img src={techIcons[tag]} alt={tag} className="w-5 h-5" />
                  ) : (
                    <span className="text-[9px] px-1.5 py-0.5 bg-dark-950 text-dark-400 rounded font-bold">
                      {tag}
                    </span>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-3 border-t border-dark-800 pt-3">
              {project.demoUrl ? (
                <a 
                  href={project.demoUrl}
                  className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest hover:text-primary-400 transition-colors text-dark-400"
                >
                  <ExternalLink className="w-3 h-3" /> Demo
                </a>
              ) : null}
              {project.githubUrl ? (
                <a 
                  href={project.githubUrl}
                  className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest hover:text-primary-400 transition-colors text-dark-400"
                >
                  <Github className="w-3 h-3" /> Kode
                </a>
              ) : null}
              {!project.demoUrl && !project.githubUrl && (
                <span className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-dark-600">
                  <Lock className="w-3 h-3" /> Internal
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
