import { motion } from 'motion/react';
import { Target, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export default function CTA() {
  return (
    <section className="relative py-20 md:py-32 bg-mr-darker overflow-hidden">
      {/* Immersive Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-mr-orange/20 blur-[150px] rounded-full"></div>
      </div>
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-16 h-16 bg-white/5 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm"
        >
          <Target className="w-8 h-8 text-mr-orange" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight"
        >
          Pronto para iniciar o seu projeto de <span className="text-mr-orange">alto padrão?</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-base sm:text-lg md:text-2xl text-gray-300 font-light mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Fale com nossa equipe técnica de engenharia e agende uma visita sem compromisso. Transformamos visão em realidade.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 bg-mr-orange hover:bg-white text-white hover:text-mr-dark px-10 py-5 rounded-sm font-bold text-lg transition-all duration-300 shadow-[0_0_40px_rgba(255,146,4,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.6)]"
          >
            Falar pelo WhatsApp
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
        
        <motion.p
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="mt-8 text-gray-400 font-medium text-sm tracking-widest uppercase"
        >
          Atendimento Exclusivo Personalizado
        </motion.p>
      </div>
    </section>
  );
}
