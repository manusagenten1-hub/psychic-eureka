import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Carlos Figueiredo",
    role: "CEO - Residencial Alphaville",
    text: "A MR elevou o padrão da nossa incorporação. Uma entrega pautada no rigor técnico, transparência financeira e um nível de acabamento que não se encontra frequentemente."
  },
  {
    name: "Mariana Silva",
    role: "Investidora Imobiliária",
    text: "Minhas experiências anteriores com grandes reformas sempre foram desgastantes. Com a MR, o cronograma foi seguido à risca e a obra mantida impecável. Uma gestão verdadeiramente premium."
  },
  {
    name: "Dr. Roberto Mendes",
    role: "Diretor da Clínica Ortopédica C.M.",
    text: "Construíram nossa nova clínica do zero, atendendo rigorosas normas da vigilância sanitária. Profissionalismo absoluto desde o primeiro dia até a entrega das chaves."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-mr-dark relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -left-40 top-20 w-96 h-96 bg-mr-orange/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white"
          >
            Chancelado por grandes marcas.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="bg-white/[0.02] p-10 border border-white/10 rounded-sm hover:border-mr-orange/30 transition-colors group relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-mr-orange/20 group-hover:text-mr-orange/40 transition-colors" />
              
              <div className="mb-8">
                <p className="text-gray-300 leading-relaxed font-light text-lg">
                  "{testimonial.text}"
                </p>
              </div>
              
              <div className="mt-auto">
                <p className="font-display font-bold text-white text-lg">{testimonial.name}</p>
                <p className="text-xs text-mr-gray uppercase tracking-widest font-medium mt-1">{testimonial.role}</p>
              </div>
              
              {/* Interactive glow effect on hover via CSS before/after could be added here, but preserving DOM clean */}
              <div className="absolute inset-0 bg-gradient-to-tr from-mr-orange/0 via-mr-orange/0 to-mr-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
