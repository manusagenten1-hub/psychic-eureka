import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-mr-darker">
      {/* Premium Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80"
          alt="Construção de alto padrão"
          className="w-full h-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-mr-darker via-mr-darker/90 to-mr-darker/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-mr-darker via-transparent to-transparent h-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-display font-bold text-white tracking-tight leading-[1.05] mb-6 md:mb-8">
                Excelência e rigor em cada <span className="text-transparent bg-clip-text bg-gradient-to-r from-mr-orange to-mr-yellow">metro quadrado.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed font-light"
            >
              Construções, reformas e adequações executadas com transparência milimétrica, materiais premium e prazos rigorosamente cumpridos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-mr-orange hover:bg-[#e68303] text-white px-8 py-4 rounded-sm font-semibold flex items-center justify-center gap-3 transition-all overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <MessageCircle className="w-5 h-5 relative z-10" />
                <span className="relative z-10 tracking-wide">Falar com Consultor</span>
              </a>
              <a
                href="#portfolio"
                className="bg-transparent border border-white/20 hover:border-white hover:bg-white/5 text-white px-8 py-4 rounded-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                Ver Obras Assinadas
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="lg:col-span-4 hidden lg:block"
          >
            {/* Premium Floating Badge */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-sm shadow-2xl ml-auto max-w-sm relative">
              <div className="absolute -top-3 -right-3 w-16 h-16 bg-mr-orange/20 blur-2xl rounded-full"></div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex -space-x-3">
                  <img className="w-12 h-12 rounded-full border-2 border-mr-dark object-cover" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" alt="Cliente" />
                  <img className="w-12 h-12 rounded-full border-2 border-mr-dark object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Cliente" />
                  <img className="w-12 h-12 rounded-full border-2 border-mr-dark object-cover" src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80" alt="Cliente" />
                </div>
                <div className="text-white">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-mr-orange text-mr-orange" />)}
                  </div>
                  <p className="text-xs font-semibold mt-1">100% de Aprovação</p>
                </div>
              </div>
              <p className="text-white text-lg font-display font-medium leading-tight">
                "A MR transformou nosso projeto em realidade com um nível de acabamento muito superior."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative accent element */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mr-orange/50 to-transparent"></div>
    </section>
  );
}
