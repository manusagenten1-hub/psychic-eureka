import { motion } from 'motion/react';
import { Home, Building2, Wrench, Focus, Maximize, CheckSquare, Droplets, Zap } from 'lucide-react';

const services = [
  { id: 1, title: 'Construção do Zero', desc: 'Edificação completa de alto padrão, desde a sondagem do solo até a entrega das chaves, com gestão global do escopo.', icon: Home },
  { id: 2, title: 'Retrofit & Reformas Premium', desc: 'Modernização estrutural e estética de imóveis existentes, minimizando impactos e maxmizando valorização.', icon: Wrench },
  { id: 3, title: 'Projetos Corporativos', desc: 'Adequação e construção de lajes corporativas, clínicas e escritórios seguindo rigorosas normas técnicas.', icon: Building2 },
  { id: 4, title: 'Acabamentos Finos', desc: 'Porcelanatos de grandes formatos, esquadrias premium e pintura com nivelamento de excelência.', icon: Focus },
  { id: 5, title: 'Ampliação Estrutural', desc: 'Estudos de viabilidade e execução de expansões residenciais garantindo a integridade do projeto original.', icon: Maximize },
  { id: 6, title: 'Instalações Complexas', desc: 'Projetos elétricos e hidráulicos modernos, preparados para automação e alta demanda energética.', icon: Zap },
];

export default function Services() {
  return (
    <section id="servicos" className="py-20 md:py-32 bg-mr-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
             <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-[1px] bg-mr-orange"></div>
              <span className="text-mr-orange font-semibold tracking-widest text-xs uppercase">Nossas Especialidades</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight"
            >
              Expertise técnica em <br/>todas as frentes de atuação.
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white/[0.02] p-8 border-t border-white/10 hover:border-mr-orange hover:bg-white/[0.04] transition-all duration-300 group block relative"
            >
              {/* Subtle top border active indicator */}
              <div className="absolute top-0 left-0 w-0 h-px bg-mr-orange group-hover:w-full transition-all duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/5 flex items-center justify-center rounded-sm mb-6 group-hover:bg-mr-orange/10 group-hover:scale-110 transition-all duration-300 text-mr-gray group-hover:text-mr-orange">
                  <service.icon className="w-7 h-7" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 font-display">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
