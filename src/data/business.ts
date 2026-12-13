/**
 * CONFIGURAÇÃO CENTRAL DA RUCKUS BURGUER & CHURRASCO
 * -------------------------------------------------
 * Edite facilmente telefone, endereços, horários confirmados e redes sociais neste arquivo.
 */

export interface StoreUnit {
  id: string;
  name: string;
  neighborhood: string;
  streetAddress: string;
  cityState: string;
  mapsQuery: string;
  mapsUrl: string;
  features: string[];
  hoursNote: string;
}

export const BUSINESS_INFO = {
  brandName: 'Ruckus Burguer & BBQ',
  shortName: 'Ruckus',
  logoUrl: '/assets/aistudio/unnamed_dfefa172.png',
  city: 'Alfenas-MG',
  whatsappDisplay: '(35) 91017-8854',
  /** Formato internacional exigido para wa.me (Código País 55 + DDD 35 + Número) */
  whatsappInternational: '5535910178854',
  operatingDays: 'Terça a domingo',
  /** Exiba horários exatos apenas quando forem confirmados pelo restaurante */
  operatingHoursStatus: 'Horários específicos a confirmar pelo WhatsApp',
  googleRating: {
    score: '4,8',
    reviewCount: 127,
    sourceLabel: 'Avaliação no Google',
  },
  hero: {
    kicker: 'Alfenas-MG · Delivery e Retirada · Terça a Domingo',
    headline: 'Hambúrguer artesanal e churrasco feitos na brasa.',
    subheadline:
      'Sabor marcante, cortes selecionados e preparo artesanal para você pedir no delivery, retirar no balcão ou aproveitar em nossas duas unidades em Alfenas.',
    primaryCta: 'FAÇA SEU PEDIDO',
    secondaryCta: 'VER CARDÁPIO',
    heroImage: '/src/assets/images/hero_ruckus_burger_1797172218118.jpg',
    heroImageAlt:
      'Hambúrguer artesanal duplo na brasa com queijo cheddar derretido e pão brioche da Ruckus Burguer & BBQ',
  },
  about: {
    title: 'Brasa acesa, carne de verdade e receita artesanal em Alfenas.',
    paragraphs: [
      'A Ruckus Burguer & BBQ nasceu para unir o rigor do churrasco na brasa com a personalidade da hamburgueria urbana artesanal. Cada pedido é preparado na hora para entregar suculência, textura e ponto exato.',
      'Com duas unidades em Alfenas-MG, recebemos famílias, casais e grupos de amigos em ambiente presencial com mesas ao ar livre — além de atendimento ágil para retirada no balcão e entrega na sua casa.',
    ],
    highlights: [
      {
        label: 'Delivery e Retirada',
        detail: 'Pedido organizado direto para nosso WhatsApp oficial.',
      },
      {
        label: 'Atendimento Presencial',
        detail: 'Espaço acolhedor com mesas ao ar livre em Alfenas.',
      },
      {
        label: 'Para Todos os Paladares',
        detail: 'Opções vegetarianas e menu infantil disponíveis.',
      },
    ],
  },
  commercialAmenities: [
    {
      title: 'Delivery e Retirada',
      description: 'Peça pelo cardápio digital e escolha receber em casa ou retirar no balcão.',
    },
    {
      title: 'Atendimento Presencial',
      description: 'Recepção de terça a domingo em nossas duas unidades de Alfenas-MG.',
    },
    {
      title: 'Mesas ao Ar Livre',
      description: 'Área externa confortável para curtir seu hambúrguer ou churrasco sem pressa.',
    },
    {
      title: 'Opções Vegetarianas',
      description: 'Alternativas artesanais preparadas especialmente para quem não consome carne.',
    },
    {
      title: 'Menu Infantil',
      description: 'Porções e lanches pensados no tamanho e no paladar das crianças.',
    },
    {
      title: 'Terça a Domingo',
      description: 'Funcionamento de terça a domingo. Confirme o horário do dia no WhatsApp.',
    },
  ],
  socialLinks: {
    /** Substitua pelos links exatos dos perfis oficiais quando desejar */
    instagram: {
      label: 'Instagram',
      handle: '@ruckusburguer',
      url: 'https://www.instagram.com/',
      isPlaceholderLink: true,
    },
    facebook: {
      label: 'Facebook',
      handle: 'Ruckus Burguer & BBQ',
      url: 'https://www.facebook.com/',
      isPlaceholderLink: true,
    },
  },
} as const;

export const STORE_UNITS: StoreUnit[] = [
  {
    id: 'unidade-sao-lucas',
    name: 'Unidade Jardim São Lucas III',
    neighborhood: 'Jardim São Lucas III',
    streetAddress: 'Avenida São José, 299',
    cityState: 'Alfenas-MG',
    mapsQuery: 'Avenida São José, 299, Jardim São Lucas III, Alfenas - MG',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+S%C3%A3o+Jos%C3%A9,+299,+Jardim+S%C3%A3o+Lucas+III,+Alfenas+-+MG',
    features: ['Atendimento presencial', 'Mesas ao ar livre', 'Retirada e Delivery'],
    hoursNote: 'Terça a domingo · Horário a confirmar',
  },
  {
    id: 'unidade-afonso-pena',
    name: 'Unidade Avenida Afonso Pena',
    neighborhood: 'Centro / Afonso Pena',
    streetAddress: 'Avenida Afonso Pena, 735',
    cityState: 'Alfenas-MG',
    mapsQuery: 'Avenida Afonso Pena, 735, Alfenas - MG',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+Afonso+Pena,+735,+Alfenas+-+MG',
    features: ['Atendimento presencial', 'Mesas ao ar livre', 'Retirada e Delivery'],
    hoursNote: 'Terça a domingo · Horário a confirmar',
  },
];
