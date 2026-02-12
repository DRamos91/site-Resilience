import React from 'react';
import { ChevronDown } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center"
    >
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-gray-900/40"></div>
      </div>

      <div className="container-custom relative z-10 py-20 md:py-0">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-white mb-6">
            Resilience <span className="text-primary">Fisioterapia</span> e <span className="text-primary">Pilates</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            "Seu corpo é seu maior bem, ele guarda e reflete sua alma. Cuide dele como se fosse uma pedra preciosa e nós o lapidaremos."
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="btn-primary">
              Agende sua Avaliação
            </a>
            <a href="#services" className="btn-outline text-white border-white hover:border-primary">
              Nossos Serviços
            </a>
          </div>
        </div>
      </div>

      <a 
        href="#about" 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
        aria-label="Rolar para baixo"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
};

export default Home;