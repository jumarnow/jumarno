import { Section, SectionTitle } from './Section';
import { motion } from 'motion/react';
import { Code2, Factory, MonitorSmartphone } from 'lucide-react';

const specialties = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Aplikasi web modern dengan Vue, Nuxt, React, dan Laravel.',
  },
  {
    icon: Factory,
    title: 'Sistem Industri',
    description: 'MES, monitoring mesin, dan dashboard produksi real-time.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Integrasi & Otomasi',
    description: 'Koneksi hardware-software via WebSocket, MQTT, dan API.',
  },
];

export function About() {
  return (
    <Section id="about" className="bg-dark-900/50">
      <SectionTitle 
        title="Tentang Saya" 
      />
      
      <div className="grid md:grid-cols-5 gap-10 items-start">
        <div className="md:col-span-3 space-y-4 text-dark-200 text-[15px] leading-relaxed">
          <p>
            Saya Jumarno, fullstack developer yang suka bikin sistem beneran kepake — dari aplikasi web sampai monitoring mesin pabrik.
          </p>
          <p>
            Awalnya ngoding web biasa, lama-lama nyemplung ke dunia industri: bikin ERP, MES, dan alat monitoring real-time. Sekarang sehari-hari ngurusin Laravel, Vue, dan segala integrasi hardware-software.
          </p>
          <p>
            Prinsipnya sederhana: kode harus bersih, bisa di-maintain, dan yang paling penting — beneran solve masalah.
          </p>
        </div>
        
        <div className="md:col-span-2 grid gap-3">
          {specialties.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-colors"
            >
              <div className="w-9 h-9 bg-primary-500/10 text-primary-400 rounded-lg flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-dark-400 text-xs leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
