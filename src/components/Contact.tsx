import React, { useRef, useState } from 'react';
import { contactInfo } from '../assets/data';
import { Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<
    { type: 'success' | 'error'; text: string } | null
  >(null);

  // ✅ Trava anti-duplo envio (não depende de re-render)
  const sendingRef = useRef(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Evita submit duplicado (Enter + click / double click / etc.)
    if (sendingRef.current) return;
    sendingRef.current = true;

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      // Variáveis do seu template (batem com: {{name}}, {{email}}, {{phone}}, {{message}})
      const templateParams = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      };

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateAdminId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_ADMIN;
      const templateReplyId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_REPLY;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateAdminId || !templateReplyId || !publicKey) {
        throw new Error(
          'Variáveis do EmailJS não configuradas. Verifique o arquivo .env (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID_ADMIN, VITE_EMAILJS_TEMPLATE_ID_REPLY, VITE_EMAILJS_PUBLIC_KEY).'
        );
      }

      // 1) Envia para você (admin)
      await emailjs.send(serviceId, templateAdminId, templateParams, publicKey);

      // 2) Envia resposta automática para o cliente (auto-reply)
      await emailjs.send(serviceId, templateReplyId, templateParams, publicKey);

      setSubmitMessage({
        type: 'success',
        text: 'Mensagem enviada com sucesso! Entraremos em contato em breve.',
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (error: any) {
      console.error('Erro ao enviar com EmailJS:', error);

      const status = error?.status;
      const text = error?.text || error?.message || 'Erro desconhecido';

      setSubmitMessage({
        type: 'error',
        text: `Não foi possível enviar. (${status ?? 'sem status'}): ${text}`,
      });
    } finally {
      setIsSubmitting(false);

      // ✅ libera a trava após um pequeno delay para evitar double click imediato
      setTimeout(() => {
        sendingRef.current = false;
      }, 800);

      // Limpa mensagem após 5s
      setTimeout(() => {
        setSubmitMessage(null);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="section-title">
          <h2>Entre em Contato</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-semibold mb-6">
                Informações de Contato
              </h3>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex">
                    <div className="mr-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">{item.title}</h4>

                      {Array.isArray(item.details) ? (
                        <div className="text-gray-600 mt-1">
                          {item.details.map((detail, idx) => (
                            <p key={idx}>
                              <span className="font-medium">{detail.name}:</span>{' '}
                              <a
                                href={`https://wa.me/55${detail.number.replace(
                                  /\D/g,
                                  ''
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors"
                              >
                                {detail.number}
                              </a>
                            </p>
                          ))}
                        </div>
                      ) : item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-primary transition-colors mt-1 block"
                        >
                          {item.details}
                        </a>
                      ) : (
                        <p className="text-gray-600 mt-1 whitespace-pre-line">
                          {item.details}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-semibold mb-6">Envie uma Mensagem</h3>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Telefone/WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Enviando...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <Send size={18} className="mr-2" />
                      Enviar Mensagem
                    </span>
                  )}
                </button>

                {submitMessage && (
                  <div
                    className={`mt-4 p-3 rounded-md ${
                      submitMessage.type === 'success'
                        ? 'bg-green-50 text-green-800'
                        : 'bg-red-50 text-red-800'
                    }`}
                  >
                    {submitMessage.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-lg overflow-hidden shadow-md h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.0178130560216!2d-49.06098798255616!3d-22.33074148531471!2m3!1f0!2f0!3f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bf6766b7d94c2b%3A0xe6b3f835a0d2a73a!2sR.%20Santa%20Rita%2C%20334%20-%20Vila%20Camargo%2C%20Bauru%20-%20SP%2C%2017060-640!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Clínica Resilience"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;