import { Section, SectionTitle } from './Section';
import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    year: '2021 - Sekarang',
    role: 'Fullstack Developer',
    type: 'Fulltime',
    company: 'PT Socha Inti Informatika',
    tasks: [
      'Merancang dan mengimplementasikan database',
      'Membangun server dan API',
      'Melakukan pemeliharaan dan debugging',
      'Membangun tampilan yang menarik dan responsive',
    ],
  },
  {
    year: '2018',
    role: 'IT Programmer',
    type: 'Internship',
    company: 'CV Omah Coding',
    tasks: [
      'Merancang dan membuat aplikasi berbasis web',
      'Melakukan pemeliharaan dan debugging',
      'Membangun tampilan yang menarik dan responsive',
    ],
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
                <span className="text-xs px-2 py-0.5 rounded bg-primary-500/10 text-primary-400 font-medium border border-primary-500/20">{exp.type}</span>
              </div>
              
              <span className="text-primary-400 font-mono text-sm">{exp.company}</span>
              <div className="text-dark-400 font-mono text-sm mt-1 mb-4">{exp.year}</div>
              
              <ul className="space-y-2 max-w-3xl">
                {exp.tasks.map((task, i) => (
                  <li key={i} className="text-dark-200 text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                    {task}
                  </li>
                ))}
              </ul>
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
      {/* Penghargaan */}
      <div className="mt-20">
        <SectionTitle 
          title="Penghargaan" 
        />
        
        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-dark-800 ml-[15px] md:ml-0" />
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-12 md:pl-24"
          >
            <div className="absolute left-0 md:left-8 ml-[-1px] md:ml-[-17px] top-1 w-8 h-8 rounded-full bg-dark-900 border-2 border-primary-500 flex items-center justify-center shadow-[0_0_0_4px_var(--color-dark-950)]">
              <Award className="w-4 h-4 text-primary-400" />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">Pemenang IDCamp Developer Challenge 2022</h3>
            <p className="text-dark-300 text-sm leading-relaxed">Pulih Lebih Cepat dan Bangkit Lebih Kuat bersama Teknologi</p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
