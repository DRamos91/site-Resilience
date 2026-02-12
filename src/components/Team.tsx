import React from 'react';
import { teamMembers } from '../assets/data';
import { Phone } from 'lucide-react';

const Team: React.FC = () => {
  return (
    <section id="team" className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="section-title">
          <h2>Nossa Equipe</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {teamMembers.map((member, index) => (
            <div key={index} className="card h-full flex flex-col md:flex-row">
              <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6 flex flex-col">
                <h3 className="text-2xl font-serif font-semibold mb-1">{member.name}</h3>
                <p className="text-primary mb-4">{member.role}</p>
                <p className="text-gray-600 mb-4 flex-grow">{member.bio}</p>
                <div className="mt-auto">
                  <div className="flex items-center">
                    
                  </div>
                  <a 
                    href={`https://wa.me/55${member.contact.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="mt-4 inline-flex items-center text-primary hover:text-primary-dark transition-colors"
                  >

                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;