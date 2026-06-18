import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export default function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="bg-white text-mr-dark px-4 py-2 rounded-lg shadow-2xl relative mr-2 hidden md:block"
      >
        <p className="text-sm font-medium">Olá! Como podemos ajudar?</p>
        <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white rotate-45"></div>
      </motion.div>
      
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.4)] hover:scale-110 transition-transform duration-300"
      >
        <span className="absolute inset-0 w-full h-full bg-[#25D366] rounded-full animate-ping opacity-40"></span>
        <MessageCircle className="w-8 h-8 relative z-10" />
      </a>
    </motion.div>
  );
}
