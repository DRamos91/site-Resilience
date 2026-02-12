import React from 'react';
import { Instagram, Facebook, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Resilience</h3>
            <p className="text-gray-300 mb-4">
              Transformando vidas através do movimento. Fisioterapia e Pilates em Bauru com atendimento humanizado e personalizado.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/resilience" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/resilience" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-primary transition-colors">Início</a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-primary transition-colors">Sobre Nós</a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-primary transition-colors">Serviços</a>
              </li>
              <li>
                <a href="#team" className="text-gray-300 hover:text-primary transition-colors">Equipe</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-primary transition-colors">Contato</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Rua Santa Rita, 334 - Vila Camargo, Bauru - SP
                </span>
              </li>
              <li className="flex items-start">
                <Phone size={20} className="mr-2 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Ketilly: (14) 99848-5829</p>
                  <p>Larissa: (14) 99717-6817</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400">
          <p>&copy; {currentYear} Resilience Fisioterapia e Pilates. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;