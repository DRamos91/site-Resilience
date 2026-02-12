import React from 'react';
import { Activity } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="section-title">
          <h2>Sobre Nós</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="relative">
              <img 
                src="/imagens/imagemSobre.jpg"
                alt="Clínica Resilience" 
                className="rounded-lg shadow-md w-full h-auto object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
                <Activity size={48} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="animate-slide-up">
            <h3 className="text-gray-800 mb-4">Nossa História</h3>
            <p className="mb-4">
              A Clínica Resilience foi fundada pelas primas fisioterapeutas Larissa e Ketilly, 
              com a visão de criar um espaço onde as pessoas pudessem encontrar não apenas tratamento, 
              mas uma jornada completa de transformação e bem-estar através do movimento.
            </p>
            <p className="mb-4">
              O nome "Resilience" (Resiliência) reflete nossa filosofia: superação, recuperação, 
              resistência, e a capacidade de transformar experiências desafiadoras em aprendizados 
              e oportunidades de mudança, dando a volta por cima.
            </p>
            <h4 className="text-primary font-medium mb-2">Nossa Missão</h4>
            <p className="mb-6">
              Transformar vidas através do movimento, oferecendo tratamentos personalizados 
              e humanizados que não apenas aliviam dores, mas devolvem qualidade de vida 
              e promovem bem-estar integral.
            </p>
            <h4 className="text-primary font-medium mb-2">Nossos Valores</h4>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              <li>Atendimento humanizado e personalizado</li>
              <li>Comprometimento com resultados efetivos</li>
              <li>Aprimoramento contínuo e técnicas atualizadas</li>
              <li>Cuidado integral e visão holística</li>
              <li>Ética e transparência em todos os processos</li>
            </ul>
            <a href="#services" className="btn-primary">
              Conheça Nossos Serviços
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;