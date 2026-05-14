import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  containerClassName?: string;
}

export function Section({ id, className, children, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('py-20 md:py-32', className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className={cn('container mx-auto px-6 max-w-6xl', containerClassName)}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionTitle({ title, subtitle, className }: { title: string; subtitle?: string; className?: string }) {
  return (
    <div className={cn('mb-16', className)}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm uppercase tracking-[0.2em] font-bold text-dark-500">
          {title}
        </h2>
        <span className="h-[1px] flex-1 ml-6 bg-dark-800"></span>
      </div>
      {subtitle && <p className="text-dark-300 max-w-2xl text-lg italic border-l-2 border-dark-700 pl-4">{subtitle}</p>}
    </div>
  );
}
