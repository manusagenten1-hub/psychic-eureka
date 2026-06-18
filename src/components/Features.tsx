import { motion } from 'motion/react';
import { ShieldCheck, Users, Clock, LineChart, BadgeCheck, Ruler } from 'lucide-react';

const features = [
  {
    num: "01",
    icon: ShieldCheck,
    title: 'Engenharia de Valor',
    description: 'Otimizamos recursos e selecionamos materiais de primeira linha para garantir a máxima durabilidade do seu investimento.'
  },
  {
    num: "02",
    icon: Users,
    title: 'Corpo Técnico Especializado',
    description: 'Arquitetos, engenheiros e mestres de obras sêniores orquestrando cada milímetro do seu projeto.'
  },
  {
    num: "03",
    icon: Clock,
    title: 'Cronograma Inflexível',
    description: 'Gestão de tempo rigorosa. Entregamos sua obra na data contratada, sem desculpas, sem atrasos.'
  },
  {
    num: "04",
    icon: LineChart,
    title: 'Gestão Transparente',
    description: 'Acompanhamento diário com relatórios precisos sobre o avanço físico e financeiro da obra.'
  },
  {
    num: "05",
    icon: Ruler,
    title: 'Acabamento Milimétrico',
    description: 'Nossa assinatura é a perfeição nos detalhes. Esquadrias, pisos e pintura executados com preciosismo.'
  },
  {
    num: "06",
    icon: BadgeCheck,
    title: 'Garantia Estrutural',
    description: 'Tranquilidade a longo prazo com suporte completo pós-obra e certificação de qualidade em todas as etapas.'
  }
];

export default function Features() {
  return (
    <section id="diferenciais" className="py-20 md:py-32 bg-mr-dark relative border-t border-white/5 overflow-hidden">
      {/* Background elegant lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="h-full w-px bg-white absolute left-1/4"></div>
        <div className="h-full w-px bg-white absolute left-2/4"></div>
        <div className="h-full w-px bg-white absolute left-3/4"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 mb-20">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="sticky top-32"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-[1px] bg-mr-orange"></div>
                <span className="text-mr-orange font-semibold tracking-widest text-xs uppercase">O Padrão MR</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight mb-6">
                A engenharia por trás da nossa <span className="text-mr-gray">marca.</span>
              </h2>
              <p className="text-gray-400 leading-relaxed text-lg font-light">
                Não construímos apenas paredes. Edificamos confiança através de processos auditáveis, técnica apurada e um respeito inegociável pelo seu patrimônio.
              </p>
            </motion.div>
          </div>

          <div className="lg:w-2/3">
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative group"
                >
                  <span className="absolute -top-10 -left-4 text-7xl font-display font-bold text-white/[0.03] group-hover:text-mr-orange/10 transition-colors duration-500 z-0">
                    {feature.num}
                  </span>
                  <div className="relative z-10">
                    <feature.icon className="w-8 h-8 text-mr-orange mb-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                    <h3 className="text-xl font-bold text-white mb-4 font-display group-hover:text-mr-orange transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
