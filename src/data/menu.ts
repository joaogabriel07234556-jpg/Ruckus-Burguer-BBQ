import { AddonOption, MenuCategory, MenuItem } from '../types/order';

/**
 * CATÁLOGO DEMONSTRATIVO EDITÁVEL — RUCKUS BURGUER & CHURRASCO
 * -----------------------------------------------------------------
 * IMPORTANTE: Conforme solicitado, nenhum produto, ingrediente ou valor real
 * foi inventado. Os itens abaixo são modelos demonstrativos claramente
 * identificados para permitir o uso completo do cardápio, filtros, adicionais
 * e envio de pedidos pelo WhatsApp.
 *
 * Para atualizar com o cardápio oficial da casa:
 * edite `MENU_ADDONS` e `MENU_ITEMS` mantendo a estrutura de cada objeto.
 */

export const MENU_NOTICE = {
  title: 'Cardápio demonstrativo editável',
  description:
    'Os nomes, descrições e valores abaixo são exemplos demonstrativos para testar o carrinho e o envio pelo WhatsApp até o cadastro oficial da casa em src/data/menu.ts.',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'hamburgueres', label: 'Hambúrgueres artesanais', shortLabel: 'Hambúrgueres' },
  { id: 'combos', label: 'Combos', shortLabel: 'Combos' },
  { id: 'batatas', label: 'Batatas e acompanhamentos', shortLabel: 'Batatas' },
  { id: 'churrasco', label: 'Churrasco', shortLabel: 'Churrasco' },
  { id: 'bebidas', label: 'Bebidas', shortLabel: 'Bebidas' },
  { id: 'sobremesas', label: 'Sobremesas', shortLabel: 'Sobremesas' },
];

export const BURGER_ADDONS: AddonOption[] = [
  { id: 'addon-burger-extra', name: 'Adicional demonstrativo 1 (ex.: Extra hambúrguer)', price: 10.0, isDemo: true },
  { id: 'addon-queijo-extra', name: 'Adicional demonstrativo 2 (ex.: Extra queijo)', price: 5.0, isDemo: true },
  { id: 'addon-bacon-extra', name: 'Adicional demonstrativo 3 (ex.: Extra bacon)', price: 6.0, isDemo: true },
  { id: 'addon-molho-casa', name: 'Adicional demonstrativo 4 (ex.: Molho extra)', price: 4.0, isDemo: true },
];

export const SIDE_ADDONS: AddonOption[] = [
  { id: 'addon-molho-acompanhamento', name: 'Molho extra demonstrativo', price: 4.0, isDemo: true },
  { id: 'addon-cobertura-demo', name: 'Cobertura extra demonstrativa', price: 7.0, isDemo: true },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Hambúrgueres artesanais
  {
    id: 'demo-burger-casa',
    category: 'hamburgueres',
    name: 'Hambúrguer Artesanal Modelo 01',
    description:
      'Item demonstrativo editável. Substitua pela descrição oficial de pão, blend bovino, queijos e molho da casa.',
    price: 32.0,
    image: '/src/assets/images/menu_burger_artesanal_1797172218653.jpg',
    imageAlt: 'Foto ilustrativa de hambúrguer artesanal em prato escuro',
    visualType: 'photo',
    addons: BURGER_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },
  {
    id: 'demo-burger-duplo',
    category: 'hamburgueres',
    name: 'Hambúrguer Duplo na Brasa Modelo 02',
    description:
      'Item demonstrativo editável para lanche duplo. Cadastre aqui os cortes, queijos e acompanhamentos oficiais do cardápio.',
    price: 39.0,
    image: '/src/assets/images/hero_ruckus_burger_1797172218118.jpg',
    imageAlt: 'Foto ilustrativa de hambúrguer duplo artesanal com cheddar',
    visualType: 'photo',
    addons: BURGER_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },
  {
    id: 'demo-burger-veggie',
    category: 'hamburgueres',
    name: 'Opção Vegetariana Modelo 03',
    description:
      'Espaço reservado para a opção vegetariana oficial da casa. Edite ingredientes, peso e preço real em src/data/menu.ts.',
    price: 30.0,
    image: '/src/assets/images/menu_burger_artesanal_1797172218653.jpg',
    imageAlt: 'Foto ilustrativa de hambúrguer artesanal vegetariano',
    visualType: 'photo',
    addons: [
      { id: 'addon-queijo-veg', name: 'Adicional demonstrativo (ex.: Queijo extra)', price: 5.0, isDemo: true },
      { id: 'addon-molho-veg', name: 'Adicional demonstrativo (ex.: Molho extra)', price: 4.0, isDemo: true },
    ],
    tag: 'Opção vegetariana · Editável',
    isDemo: true,
  },
  {
    id: 'demo-burger-kids',
    category: 'hamburgueres',
    name: 'Menu Infantil Modelo 04',
    description:
      'Espaço reservado para o lanche infantil oficial da Ruckus. Personalize com a composição e o valor real do cardápio.',
    price: 24.0,
    image: '/src/assets/images/menu_burger_artesanal_1797172218653.jpg',
    imageAlt: 'Foto ilustrativa de hambúrguer do menu infantil',
    visualType: 'photo',
    addons: [
      { id: 'addon-queijo-kids', name: 'Adicional demonstrativo (ex.: Queijo extra)', price: 4.0, isDemo: true },
    ],
    tag: 'Menu infantil · Editável',
    isDemo: true,
  },

  // 2. Combos
  {
    id: 'demo-combo-individual',
    category: 'combos',
    name: 'Combo Individual Modelo 01',
    description:
      'Item demonstrativo editável (ex.: Hambúrguer + Acompanhamento + Bebida). Ajuste itens inclusos e preço oficial.',
    price: 46.0,
    image: '/src/assets/images/menu_combo_burger_1797172218423.jpg',
    imageAlt: 'Foto ilustrativa de combo com hambúrguer artesanal, batatas e bebida',
    visualType: 'photo',
    addons: BURGER_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },
  {
    id: 'demo-combo-compartilhar',
    category: 'combos',
    name: 'Combo para Compartilhar Modelo 02',
    description:
      'Item demonstrativo editável para pedidos em dupla ou família. Atualize os itens participantes e o valor oficial.',
    price: 84.0,
    image: '/src/assets/images/menu_combo_burger_1797172218423.jpg',
    imageAlt: 'Foto ilustrativa de combo para compartilhar',
    visualType: 'photo',
    addons: BURGER_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },

  // 3. Batatas e acompanhamentos
  {
    id: 'demo-batata-individual',
    category: 'batatas',
    name: 'Batatas Fritas Modelo 01',
    description:
      'Item demonstrativo editável para porção de batatas. Informe gramatura, temperos e molhos inclusos no arquivo de dados.',
    price: 18.0,
    image: '/src/assets/images/menu_batatas_fritas_1797172218325.jpg',
    imageAlt: 'Foto ilustrativa de batatas rústicas crocantes com molhos',
    visualType: 'photo',
    addons: SIDE_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },
  {
    id: 'demo-batata-especial',
    category: 'batatas',
    name: 'Porção de Acompanhamento Modelo 02',
    description:
      'Item demonstrativo editável para porção especial ou compartilhável. Personalize descrição, adicionais e valor.',
    price: 28.0,
    image: '/src/assets/images/menu_batatas_fritas_1797172218325.jpg',
    imageAlt: 'Foto ilustrativa de porção especial de batatas com molhos',
    visualType: 'photo',
    addons: SIDE_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },

  // 4. Churrasco
  {
    id: 'demo-churrasco-corte',
    category: 'churrasco',
    name: 'Corte na Brasa Modelo 01',
    description:
      'Item demonstrativo editável para porção de churrasco na brasa. Substitua pelo corte, peso e acompanhamentos reais.',
    price: 58.0,
    image: '/src/assets/images/menu_churrasco_brasa_1797172218278.jpg',
    imageAlt: 'Foto ilustrativa de corte de churrasco na brasa em tábua escura',
    visualType: 'photo',
    addons: SIDE_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },
  {
    id: 'demo-churrasco-tabua',
    category: 'churrasco',
    name: 'Tábua de Churrasco Modelo 02',
    description:
      'Item demonstrativo editável para porção completa de churrasco. Cadastre os cortes e guarnições oficiais da casa.',
    price: 89.0,
    image: '/src/assets/images/menu_churrasco_brasa_1797172218278.jpg',
    imageAlt: 'Foto ilustrativa de tábua de churrasco na brasa',
    visualType: 'photo',
    addons: SIDE_ADDONS,
    tag: 'Modelo editável',
    isDemo: true,
  },

  // 5. Bebidas
  {
    id: 'demo-bebida-lata',
    category: 'bebidas',
    name: 'Bebida Gelada Modelo 01',
    description:
      'Item demonstrativo editável (ex.: Refrigerante 350ml ou água). Cadastre sabores, marcas e preços reais disponíveis.',
    price: 7.0,
    imageAlt: 'Ilustração editorial de bebida gelada da Ruckus',
    visualType: 'beverage-graphic',
    tag: 'Modelo editável',
    isDemo: true,
  },
  {
    id: 'demo-bebida-suco',
    category: 'bebidas',
    name: 'Bebida Especial Modelo 02',
    description:
      'Item demonstrativo editável (ex.: Suco, bebida 600ml/1L ou artesanal). Informe opções e valores no arquivo do cardápio.',
    price: 12.0,
    imageAlt: 'Ilustração editorial de bebida especial da Ruckus',
    visualType: 'beverage-graphic',
    tag: 'Modelo editável',
    isDemo: true,
  },

  // 6. Sobremesas
  {
    id: 'demo-sobremesa-casa',
    category: 'sobremesas',
    name: 'Sobremesa da Casa Modelo 01',
    description:
      'Item demonstrativo editável para sobremesa artesanal. Atualize com os doces e valores oficiais da Ruckus.',
    price: 22.0,
    image: '/src/assets/images/menu_sobremesa_artesanal_1797172218364.jpg',
    imageAlt: 'Foto ilustrativa de sobremesa artesanal servida com sorvete',
    visualType: 'photo',
    tag: 'Modelo editável',
    isDemo: true,
  },
];
