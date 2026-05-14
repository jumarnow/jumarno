import { Section, SectionTitle } from './Section';
import { motion } from 'motion/react';
import { Gitlab, Linkedin, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Halo Jumarno, saya ${formData.name} (${formData.email}).%0A%0A${formData.message}`;
    window.open(`https://wa.me/6285886876254?text=${encodeURIComponent(formData.name ? text : '')}`, '_blank');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Section id="contact" className="bg-dark-900/50">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <SectionTitle 
            title="Mari Terhubung" 
            subtitle="Punya proyek yang ingin didiskusikan, atau ingin membahas otomasi industri? Saya selalu terbuka untuk peluang baru." 
            className="mb-8"
          />
          
          <div className="space-y-4 mt-12">
            <ContactMethod 
              icon={Phone} 
              title="Telepon" 
              value="0858 8687 6254" 
              href="tel:085886876254" 
            />
            <ContactMethod 
              icon={Mail} 
              title="Email" 
              value="jumarno.mwb@gmail.com" 
              href="mailto:jumarno.mwb@gmail.com" 
            />
            <ContactMethod 
              icon={MapPin} 
              title="Lokasi" 
              value="Demak, Jawa Tengah" 
              href="#" 
            />
            <ContactMethod 
              icon={Linkedin} 
              title="LinkedIn" 
              value="linkedin.com/in/jumarno" 
              href="https://linkedin.com/in/jumarno" 
            />
            <ContactMethod 
              icon={Gitlab} 
              title="GitLab" 
              value="gitlab.com/jumarnow" 
              href="https://gitlab.com/jumarnow" 
            />
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-dark-950 p-8 rounded-2xl border border-dark-800 shadow-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-2">Nama</label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                placeholder="Nama Anda"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-2">Email</label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                placeholder="email@contoh.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-2">Pesan</label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors resize-none"
                placeholder="Ceritakan tentang proyek Anda..."
              />
            </div>
            
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg px-6 py-4 font-medium transition-colors"
            >
              <Send className="w-4 h-4" /> Kirim Pesan via WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}

function ContactMethod({ icon: Icon, title, value, href }: { icon: any; title: string; value: string; href: string }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-4 rounded-xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/50 transition-colors group"
    >
      <div className="w-12 h-12 bg-dark-900 rounded-lg flex items-center justify-center text-primary-400 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="text-sm text-dark-400 font-medium mb-1">{title}</h4>
        <p className="text-white font-medium">{value}</p>
      </div>
    </a>
  );
}
