import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, ArrowUpRight, X } from 'lucide-react';

const projects = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
    title: "Residência Alphaville",
    category: "Construção do Zero - Alto Padrão",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
    title: "Retrofit Corporativo",
    category: "Modernização",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80",
    title: "Interiores Premium",
    category: "Acabamentos Finos",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    title: "Casa de Campo",
    category: "Construção Sustentável",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80",
    title: "Living Room Moderno",
    category: "Reforma Estrutural",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80",
    title: "Cobertura Duplex",
    category: "Reforma de Alto Padrão",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
    title: "Escritório Sede",
    category: "Projeto Comercial",
    span: "md:col-span-2 md:row-span-1",
  }
];

export default function Portfolio() {
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-mr-darker relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-[1px] bg-mr-orange"></div>
              <span className="text-mr-orange font-semibold tracking-widest text-xs uppercase">Nosso Portfólio</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white"
            >
              Obras assinadas pela excelência.
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={() => setShowAll(!showAll)}
            className="group flex items-center gap-2 text-white font-medium hover:text-mr-orange transition-colors"
          >
            {showAll ? "Ver menos projetos" : "Ver catálogo completo"}
            <div className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-mr-orange/20 transition-all ${showAll ? 'rotate-180' : ''}`}>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </motion.button>
        </div>

        {/* Bento Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {visibleProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onClick={() => setSelectedImage(project.img)}
              className={`group relative overflow-hidden bg-mr-dark rounded-sm cursor-pointer ${project.span}`}
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Overlay gradients */}
              <div className="absolute inset-0 bg-mr-darker/20 group-hover:bg-mr-darker/10 transition-colors duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-mr-darker/90 via-mr-darker/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-mr-orange text-xs font-semibold tracking-widest uppercase mb-3 drop-shadow-md">
                  {project.category}
                </p>
                <div className="flex justify-between items-end">
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white drop-shadow-lg">
                    {project.title}
                  </h3>
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-mr-orange transition-colors duration-500 border border-white/20">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <button 
                className="absolute top-6 right-6 text-white hover:text-mr-orange transition-colors z-50 p-2"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-10 h-10" />
              </button>
              
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                src={selectedImage}
                alt="Projeto Ampliado"
                className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
