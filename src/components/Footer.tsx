import { HardHat, Instagram, Facebook } from 'lucide-react';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-mr-darker pt-16 md:pt-20 pb-8 md:pb-10 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="bg-mr-orange p-2 rounded-sm">
                <HardHat className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none text-white tracking-tight">MR</span>
                <span className="text-[10px] text-mr-gray font-semibold uppercase tracking-wider">Construtora</span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Soluções completas para construção, reforma e manutenção predial, entregando excelência e compromisso do início ao fim da obra.
            </p>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-mr-orange rounded-full"></span>
              Navegação
            </h4>
            <ul className="space-y-3">
              {['Diferenciais', 'Serviços', 'Sobre Nós', 'Portfólio'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-mr-orange text-sm font-medium transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-mr-orange rounded-full"></span>
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex flex-col gap-1">
                <span className="text-mr-gray text-xs uppercase tracking-wider font-semibold">WhatsApp & Telefone</span>
                <a href={WHATSAPP_LINK} className="text-white font-medium hover:text-mr-orange transition-colors">
                  {WHATSAPP_NUMBER}
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-mr-gray text-xs uppercase tracking-wider font-semibold">Email</span>
                <a href="#" className="text-white font-medium hover:text-mr-orange transition-colors">
                  contato@mrconstrutora.com.br
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-mr-gray text-xs uppercase tracking-wider font-semibold">Atendimento</span>
                <span className="text-gray-300 text-sm">Seg - Sex: 8h às 18h</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-mr-orange rounded-full"></span>
              Social
            </h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/mrempreiteiraeconstrutora?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-mr-orange text-gray-400 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/5 hover:bg-mr-orange text-gray-400 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col justify-center items-center gap-4">
          <p className="text-mr-gray text-xs text-center">
            &copy; {currentYear} MR Empreiteira e Construtora. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
