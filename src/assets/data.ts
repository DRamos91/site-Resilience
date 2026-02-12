import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export const navigationLinks = [
  { name: 'Início', href: '#home' },
  { name: 'Sobre', href: '#about' },
  { name: 'Serviços', href: '#services' },
  { name: 'Equipe', href: '#team' },
  { name: 'Contato', href: '#contact' },
];

export const contactInfo = [
  {
    icon: MapPin,
    title: 'Endereço',
    details: 'Rua Santa Rita, 334 - Vila Camargo, Bauru - SP',
    link: 'https://www.google.com/maps/place/R.+Santa+Rita,+3-+34+-+Vila+Camargo,+Bauru+-+SP,+17060-130/@-22.3122805,-49.082874,17z/data=!3m1!4b1!4m6!3m5!1s0x94bf67cb18fe1995:0x206fed5a3db919c2!8m2!3d-22.3122805!4d-49.0802937!16s%2Fg%2F11rg60l0ny?entry=ttu&g_ep=EgoyMDI1MDUyMS4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    icon: Phone,
    title: 'Telefone',
    details: [
      { name: 'Ketilly', number: '(14) 99848-5829' },
      { name: 'Larissa', number: '(14) 99717-6817' },
    ],
    link: 'tel:+5514998485829',
  },
  {
    icon: Clock,
    title: 'Horário',
    details: 'Segunda a Sexta: 7h às 19h\nSábado: 8h às 12h',
  },
  {
    icon: Mail,
    title: 'Email',
    details: 'resiliencefisio@gmail.com',
    link: 'mailto:resiliencefisio@gmail.com',
  },
];

export const rehabilitationServices = [
  {
    title: 'Fisioterapia',
    description: 'Tratamento personalizado para recuperação de lesões, dores crônicas e pós-operatório, com técnicas avançadas e abordagem humanizada.',
    image: 'https://img.freepik.com/fotos-gratis/mulher-praticando-exercicio-em-sessao-de-fisioterapia_23-2149115583.jpg?t=st=1748028651~exp=1748032251~hmac=45be7acc196fa4bedd2de73e83860e756e13cf12dcfe5be4cc2f0355f274132e&w=2000',
  },
  {
    title: 'Quiropraxia',
    description: 'Técnica de ajuste manual que proporciona alívio para dores na coluna, articulações e músculos, melhorando a mobilidade e qualidade de vida.',
    image: 'https://img.freepik.com/fotos-gratis/paciente-fazendo-reabilitacao-fisica-ajudado-por-terapeutas_23-2149227821.jpg?t=st=1748028351~exp=1748031951~hmac=8cd964e7ebd862a5551ecc9d97309b268f557b4ecf908d6f5d151b05d144b72a&w=2000',
  },
  {
    title: 'RTA (Reeducação Toracoabdominal)',
    description: 'Método especializado que reequilibra a respiração e postura, indicado para problemas respiratórios, posturais e dores crônicas.',
    image: 'https://static.wixstatic.com/media/44276f_40c113caca1f442aac081e950f067d3b~mv2.jpg/v1/crop/x_114,y_438,w_842,h_795/fill/w_419,h_396,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3.jpg',
  },
  {
    title: 'Bobath',
    description: 'Abordagem de reabilitação que melhora controle postural e movimento após lesões no Sistema Nervoso Central, usando inibição de padrões anormais, facilitação de movimentos funcionais e princípios de neuroplasticidade para promover autonomia.',
    image: 'https://i.ibb.co/j9sfwx10/Chat-GPT-Image-12-de-fev-de-2026-13-45-16.png',
  },
  {
    title: 'Dry Needling (Agulhamento a Seco)',
    description: 'Técnica eficaz para tratamento de pontos-gatilho musculares, proporcionando alívio rápido para dores agudas e crônicas.',
    image: 'https://images.pexels.com/photos/8325953/pexels-photo-8325953.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  }
];

export const pilatesServices = [
  {
    title: 'Pilates Solo (Mat Pilates)',
    description: 'Exercícios realizados no solo com acessórios que fortalecem o corpo como um todo, melhoram a postura e aumentam a flexibilidade.',
    image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    title: 'Pilates com Aparelhos',
    description: 'Treino completo em equipamentos especializados que proporcionam resistência progressiva, ideal para resultados mais intensos e específicos.',
    image: 'https://images.pexels.com/photos/6111617/pexels-photo-6111617.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    title: 'Pilates Clínico',
    description: 'Versão adaptada e terapêutica do método, focada na reabilitação e no tratamento de condições específicas de saúde.',
    image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    title: 'Pilates para Atletas',
    description: 'Programa especializado para melhorar performance esportiva, prevenir lesões e otimizar a recuperação em diversas modalidades.',
    image: 'https://images.pexels.com/photos/6111611/pexels-photo-6111611.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
];

export const teamMembers = [
  {
    name: 'Larissa',
    role: 'Fisioterapeuta & Co-fundadora',
    bio: 'Fisioterapeuta formada pela FIB (Faculdades Integradas de Bauru) com especializações em Método RTA, Conceito Bobath, Terapia Manual, Fisioterapia Intensiva (adulto, pediátrica e neonatal) e Pilates. Apaixonada por ajudar pessoas a superarem limitações físicas e encontrarem bem-estar através do movimento.',
    image: '/imagens/imagemLari.jpg',
    contact: '(14) 99717-6817',
  },
  {
    name: 'Ketilly',
    role: 'Fisioterapeuta & Co-fundadora',
    bio: 'Fisioterapeuta formada pela FIB (Faculdades Integradas de Bauru) com especializações em Método RTA, Terapia Manual, Fisioterapia Intensiva (adulto, pediátrica e neonatal) e Pilates. Dedicada a transformar vidas através de tratamentos personalizados e humanizados.',
    image: '/imagens/imagemKety.jpg',
    contact: '(14) 99848-5829',
  },
];