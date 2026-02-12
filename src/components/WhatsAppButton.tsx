import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const phoneNumbers = [
    { name: 'Ketilly', number: '5514998485829' },
    { name: 'Larissa', number: '5514997176817' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed right-6 bottom-6 z-40 transition-all duration-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition-colors"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle size={24} />
      </button>

      {isDropdownOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 w-56 animate-fade-in">
          <p className="text-sm text-gray-500 mb-3">Fale conosco pelo WhatsApp:</p>
          <div className="space-y-2">
            {phoneNumbers.map((contact, index) => (
              <a
                key={index}
                href={`https://wa.me/${contact.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2 px-4 text-left text-gray-700 hover:bg-green-50 rounded-md transition-colors"
              >
                {contact.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppButton;