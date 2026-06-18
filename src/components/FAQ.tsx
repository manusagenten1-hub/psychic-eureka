import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Como funciona o processo de orçamentação?",
    answer: "Nosso processo inicia com uma visita técnica detalhada. Analisamos o local, entendemos suas necessidades e elaboramos um orçamento preciso, com discriminação completa de materiais, mão de obra e prazos, garantindo total transparência sem surpresas no decorrer da obra."
  },
  {
    question: "Qual a garantia de cumprimento dos cronogramas?",
    answer: "Trabalhamos com gestão de projetos rigorosa. A cada contrato, definimos um cronograma físico-financeiro detalhado. O acompanhamento é diário, e você recebe relatórios frequentes. Nosso diferencial é entregar pontualmente, pois alocamos a equipe e os recursos exatos estipulados para a sua obra."
  },
  {
    question: "Quais são as condições de pagamento e financiamento?",
    answer: "Oferecemos flexibilidade. Os pagamentos geralmente são atrelados às medições de avanço da obra (cronograma físico-financeiro), proporcionando segurança para ambas as partes. Também auxiliamos e trabalhamos em conjunto com financiamentos bancários para construção e reforma."
  },
  {
    question: "A construtora fornece projetos ou apenas executa?",
    answer: "Atuamos tanto na execução de projetos de alto padrão fornecidos por arquitetos parceiros do cliente, quanto no modelo 'Turnkey' (Chave na Mão), onde nossa equipe cuida de absolutamente tudo: projetos arquitetônicos, estruturais, aprovações legais e execução completa da obra."
  },
  {
    question: "Como é feita a escolha e qualidade dos materiais?",
    answer: "Temos um padrão rigoroso. Todos os materiais estruturais e de acabamento seguem especificações técnicas de alto nível. Trabalhamos exclusivamente com marcas consagradas e certificadas, garantindo durabilidade, estética superior e valorização do seu patrimônio."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-32 bg-mr-dark relative overflow-hidden border-t border-white/5">
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-mr-orange/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-10 h-[1px] bg-mr-orange"></div>
            <span className="text-mr-orange font-semibold tracking-widest text-xs uppercase">Dúvidas Frequentes</span>
            <div className="w-10 h-[1px] bg-mr-orange"></div>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Transparência em cada etapa.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-light text-base md:text-lg"
          >
            Entenda nossos processos, garantias e como transformamos segurança em resultados.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`border border-white/10 rounded-sm overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-white/[0.04] border-mr-orange/40' : 'bg-mr-darker hover:border-white/20'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-display font-bold text-lg pr-8 transition-colors ${openIndex === index ? 'text-white' : 'text-gray-300'}`}>
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'border-mr-orange bg-mr-orange/20 text-mr-orange' : 'border-white/20 text-gray-400'}`}>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-gray-400 font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
