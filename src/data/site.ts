export const CLINIC_NAME = 'Cliningá';
export const WHATSAPP_NUMBER = '';
export const WHATSAPP_MESSAGE = 'Olá, gostaria de agendar uma consulta na Cliningá.';
export const PHONE_PRIMARY = '(44) 99107-1457';
export const PHONE_SECONDARY = '(44) 99976-2376';
export const ADDRESS = 'Av. Dr. Luiz Teixeira Mendes, 2136 - Zona 5, Maringá - PR, 87015-001';
export const HOURS = 'De segunda a sexta, das 08:00 às 18:00';
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/T2JPttxg2rh2r9WF9';
export const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.7036188974535!2d-51.9629506!3d-23.4350712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ecd71734087101%3A0xfcf50464c6d3c6f9!2sAv.%20Dr.%20Luiz%20Teixeira%20Mendes%2C%202136%20-%20Zona%2005%2C%20Maring%C3%A1%20-%20PR%2C%2087015-001!5e0!3m2!1spt-BR!2sbr!4v1798035366655!5m2!1spt-BR!2sbr';

export const phoneHref = (phone: string) => `tel:${phone.replace(/\D/g, '')}`;
export const whatsappUrl = (message = WHATSAPP_MESSAGE, number = WHATSAPP_NUMBER) => {
  const recipient = /^\d{10,15}$/.test(number) ? number : '';
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
};
export const WHATSAPP_URL = whatsappUrl();
export const CONTACT_URL = '#contato';

export const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Médicos', href: '#medicos' },
  { label: 'Contato', href: '#contato' },
];

export const SPECIALTIES = [
  {
    title: 'Ginecologia e Obstetrícia',
    description: 'Acompanhamento da saúde da mulher em suas diferentes fases, com escuta e cuidado individualizado.',
    icon: 'female',
  },
  {
    title: 'Psicanálise',
    description: 'Escuta clínica orientada pela psicanálise, com atenção à singularidade e à história de cada pessoa.',
    icon: 'mind',
  },
  {
    title: 'Exames Médicos',
    description: 'Estrutura preparada para exames médicos e atendimento cuidadoso em todas as etapas.',
    icon: 'clipboard',
  },
  {
    title: 'Gastroenterologia',
    description: 'Avaliação clínica especializada do sistema digestivo para investigação e acompanhamento médico.',
    icon: 'gastro',
  },
  {
    title: 'Nutrologia',
    description: 'Avaliação clínica do estado nutricional e acompanhamento individualizado conforme as necessidades do paciente.',
    icon: 'nutrition',
  },
  {
    title: 'Endoscopia (EDA) e Colonoscopia',
    description: 'Exames para avaliação do aparelho digestivo, realizados conforme solicitação e orientação médica.',
    icon: 'exam',
  },
] as const;

export const IMAGES = {
  hero: '/images/cliningo-hero.avif',
  cover: '/images/clininga-capa.webp',
  facade: '/images/clinic-hero.avif',
};

export const SOCIAL_LINKS: { label: string; url: string }[] = [];

export const SEO = {
  title: 'Cliningá | Clínica Médica em Maringá',
  description:
    'Clínica médica em Maringá com atendimento em ginecologia, obstetrícia, psicanálise, gastroenterologia, nutrologia, endoscopia e colonoscopia.',
  ogImage: IMAGES.hero,
};
