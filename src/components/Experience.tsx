import { Section, SectionTitle } from './Section';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    year: '2023 - Sekarang',
    role: 'Senior Fullstack Developer',
    company: 'Tech Manufacturing Solution',
    description: 'Memimpin pengembangan sistem monitoring industri dan platform MES. Merancang arsitektur komunikasi WebSocket real-time antara mesin lini pabrik dan dashboard terpusat. Membimbing tim developer junior.',
    tech: ['Vue.js', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    year: '2020 - 2023',
    role: 'Fullstack Developer',
    company: 'Digital Solutions Agency',
    description: 'Mengembangkan aplikasi web skalabel, platform e-commerce, dan alat manajemen internal untuk berbagai klien. Menangani pengembangan end-to-end, deployment, dan pemeliharaan server.',
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Nginx'],
  },
  {
    year: '2018 - 2020',
    role: 'Freelance Web Developer',
    company: 'Pekerja Lepas',
    description: 'Membangun website kustom dan landing page untuk UKM. Mengkustomisasi tema WordPress dan mengembangkan plugin khusus. Mengelola komunikasi klien dan timeline proyek.',
    tech: ['PHP', 'HTML/CSS', 'JavaScript', 'WordPress'],
  },
];

const education = [
  {
    year: '2021 - 2023',
    degree: 'S1 Teknik Informatika',
    institution: 'Universitas Semarang',
  },
  {
    year: '2016 - 2019',
    degree: 'D3 Teknik Informatika',
    institution: 'Politeknik Negeri Semarang',
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <SectionTitle 
        title="Pengalaman" 
        subtitle="Perjalanan profesional saya dalam rekayasa perangkat lunak dan solusi industri." 
      />
      
      <div className="relative">
        {/* Garis Vertikal */}
        <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-dark-800 ml-[15px] md:ml-0" />
        
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-12 md:pl-24"
            >
              {/* Titik Timeline */}
              <div className="absolute left-0 md:left-8 ml-[-1px] md:ml-[-17px] top-1 w-8 h-8 rounded-full bg-dark-900 border-2 border-primary-500 flex items-center justify-center shadow-[0_0_0_4px_var(--color-dark-950)]">
                <Briefcase className="w-4 h-4 text-primary-400" />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <span className="hidden md:block text-dark-500">•</span>
                <span className="text-primary-400 font-mono">{exp.company}</span>
              </div>
              
              <div className="text-dark-400 font-mono text-sm mb-4">{exp.year}</div>
              
              <p className="text-dark-200 leading-relaxed mb-6 max-w-3xl">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {exp.tech.map(tech => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-dark-800/50 text-dark-300 text-xs font-medium rounded-md border border-dark-700/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pendidikan */}
      <div className="mt-20">
        <SectionTitle 
          title="Pendidikan" 
          subtitle="Latar belakang akademis saya di bidang teknologi informasi." 
        />
        
        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-dark-800 ml-[15px] md:ml-0" />
          
          <div className="space-y-10">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-12 md:pl-24"
              >
                <div className="absolute left-0 md:left-8 ml-[-1px] md:ml-[-17px] top-1 w-8 h-8 rounded-full bg-dark-900 border-2 border-primary-500 flex items-center justify-center shadow-[0_0_0_4px_var(--color-dark-950)]">
                  <GraduationCap className="w-4 h-4 text-primary-400" />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                  <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                </div>
                
                <span className="text-primary-400 font-mono text-sm">{edu.institution}</span>
                <div className="text-dark-400 font-mono text-sm mt-1">{edu.year}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
