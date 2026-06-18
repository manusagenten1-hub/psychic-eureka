import { motion } from 'motion/react';
import { Award, Briefcase, CalendarCheck, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-mr-dark relative overflow-hidden">
      {/* Background elegant line */}
      <div className="absolute top-0 right-0 w-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-sm overflow-hidden group">
              <img 
                src="https://i.ibb.co/7ddJqS9W/Chat-GPT-Image-18-de-jun-de-2026-20-11-45.png" 
                alt="Equipe MR" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-mr-darker/20"></div>
            </div>
            
            {/* Floating Luxury Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 bg-mr-darker border border-white/10 p-8 shadow-2xl z-20 backdrop-blur-md rounded-sm hidden md:block"
            >
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-5xl font-display font-bold text-white mb-1"><span className="text-mr-orange">+</span>10</p>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Anos de Domínio<br/>Técnico</p>
                </div>
                <div className="w-px h-16 bg-white/10"></div>
                <div>
                  <p className="text-5xl font-display font-bold text-white mb-1">100<span className="text-mr-orange">%</span></p>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Compromisso<br/>Entregue</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-mr-orange"></div>
              <span className="text-mr-orange font-semibold tracking-widest text-xs uppercase">A Construtora</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 md:mb-8 leading-tight">
              A fundação da sua <br/>confiança estrutural.
            </h2>
            
            <p className="text-xl text-gray-300 font-light mb-8 leading-relaxed">
              A <strong className="text-white font-medium">MR Empreiteira e Construtora</strong> não é apenas uma executora de obras. Somos parceiros estratégicos do seu investimento.
            </p>

            <p className="text-gray-400 mb-12 leading-relaxed font-light">
              Nossa atuação na região metropolitana é marcada pela gestão transparente, seleção rigorosa de materiais premium e um compromisso absoluto com o cronograma. Tratamos cada projeto residencial ou comercial como um legado físico da nossa marca.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-mr-orange shrink-0" />
                <div>
                  <h4 className="text-white font-bold mb-1">Precisão</h4>
                  <p className="text-gray-400 text-sm">Cálculos e execução milimétricos.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Briefcase className="w-6 h-6 text-mr-orange shrink-0" />
                <div>
                  <h4 className="text-white font-bold mb-1">Profissionalismo</h4>
                  <p className="text-gray-400 text-sm">Equipe sênior uniformizada e focada.</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
