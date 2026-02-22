import { motion } from 'motion/react';
import { BRAND } from '../constants';
import { ReactNode, Key } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export const Section = ({ children, className = '', id, dark = true }: SectionProps) => {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: {
            duration: 0.8,
            ease: [0.21, 0.47, 0.32, 0.98],
            staggerChildren: 0.15
          }
        }
      }}
      className={`py-20 px-6 md:px-12 lg:px-24 ${dark ? 'bg-black text-white' : 'bg-zinc-900 text-white'} ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </motion.section>
  );
};

export const FadeIn = ({ children, className = '' }: { children: ReactNode; className?: string; key?: Key }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    }}
    transition={{ duration: 0.5 }}
    className={className}
  >
    {children}
  </motion.div>
);

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  href
}: { 
  children: ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  href?: string;
}) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 inline-flex items-center justify-center gap-2";
  const variants = {
    primary: `bg-[#9012A1] text-white hover:bg-[#7a0f88] shadow-lg shadow-[#9012A1]/20`,
    secondary: `bg-white text-black hover:bg-zinc-200`,
    outline: `border-2 border-[#9012A1] text-[#9012A1] hover:bg-[#9012A1] hover:text-white`
  };

  const content = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{content}</a>;
  }

  return content;
};

export const Headline = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.h2 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={`text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-none mb-6 ${className}`}
  >
    {children}
  </motion.h2>
);

export const Subheadline = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.p 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
    className={`text-xl md:text-2xl text-zinc-400 font-medium mb-8 max-w-3xl ${className}`}
  >
    {children}
  </motion.p>
);
