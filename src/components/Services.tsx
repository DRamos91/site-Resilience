import React, { useState } from 'react';
import { rehabilitationServices, pilatesServices } from '../assets/data';
import { CheckCircle } from 'lucide-react';

const ServiceCard: React.FC<{
  title: string;
  description: string;
  image: string;
}> = ({ title, description, image }) => {
  return (
    <div className="card group h-full">
      <div className="relative overflow-hidden h-48">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rehabilitation' | 'pilates'>('rehabilitation');

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <div className="section-title">
          <h2>Nossos Serviços</h2>
        </div>

        {/* Service Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              className={`px-6 py-3 text-sm font-medium rounded-l-lg focus:z-10 focus:ring-2 transition-colors ${
                activeTab === 'rehabilitation'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-900 hover:bg-primary hover:text-white'
              }`}
              onClick={() => setActiveTab('rehabilitation')}
            >
              Reabilitação
            </button>
            <button
              type="button"
              className={`px-6 py-3 text-sm font-medium rounded-r-lg focus:z-10 focus:ring-2 transition-colors ${
                activeTab === 'pilates'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-900 hover:bg-primary hover:text-white'
              }`}
              onClick={() => setActiveTab('pilates')}
            >
              Pilates
            </button>
          </div>
        </div>

        {/* Rehabilitation Services */}
        <div className={activeTab === 'rehabilitation' ? 'block' : 'hidden'}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {rehabilitationServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>     

        </div>

        {/* Pilates Services */}
        <div className={activeTab === 'pilates' ? 'block' : 'hidden'}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pilatesServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg mb-4">
            Interessado em algum de nossos serviços?
          </p>
          <a href="#contact" className="btn-primary">
            Agende uma Avaliação
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;