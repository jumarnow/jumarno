import { Section, SectionTitle } from './Section';
import { motion } from 'motion/react';
import { Code2, Factory, MonitorSmartphone } from 'lucide-react';

const specialties = [
  {
    icon: Code2,
    title: 'Pengembangan Web',
    description: 'Membangun aplikasi web modern, responsif, dan skalabel menggunakan framework terkini seperti Vue, Nuxt, React, dan Laravel.',
  },
  {
    icon: Factory,
    title: 'Sistem Industri (MES)',
    description: 'Mengembangkan Manufacturing Execution System lengkap, melacak output mesin, dan membangun dashboard produksi.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Integrasi Otomasi',
    description: 'Menghubungkan perangkat lunak dengan perangkat keras melalui WebSocket, MQTT, dan API kustom untuk monitoring real-time.',
  },
];

export function About() {
  return (
    <Section id="about" className="bg-dark-900/50">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <SectionTitle 
            title="Tentang Saya" 
            subtitle="Menjembatani rekayasa perangkat lunak dan eksekusi industri." 
          />
          
          <div className="space-y-6 text-dark-200 text-lg leading-relaxed">
            <p>
              Halo! Saya Jumarno, seorang developer yang antusias membangun sistem yang memberikan dampak nyata pada operasional bisnis.
            </p>
            <p>
              Perjalanan saya dimulai dari pengembangan web umum, namun saya segera menemukan ceruk unik di <strong>Sistem Manufaktur Industri</strong>. Saya telah bertahun-tahun mengembangkan modul ERP, Manufacturing Execution System (MES), dan alat monitoring mesin real-time.
            </p>
            <p>
              Baik itu landing page yang elegan maupun dashboard kompleks yang menampilkan metrik OEE (Overall Equipment Effectiveness) real-time dari lantai pabrik, saya percaya pada penulisan kode yang bersih, mudah dipelihara, dan efisien.
            </p>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-1 gap-6">
          {specialties.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-colors"
            >
              <div className="w-12 h-12 bg-primary-500/10 text-primary-400 rounded-xl flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-dark-300 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
