// Categorias do guia. Cada uma tem cor, ícone e um emoji próprios: a cor nunca é o único sinal.
// "nome" é o rótulo completo; "curto" aparece nos botões da tela do mapa, em tom de conversa.
// Contrastes (WCAG 2.2, 1.4.3): texto branco sobre "cor" ≥ 4,5:1; "corEscuro" sobre o fundo escuro ≥ 4,5:1.
export const categorias = [
  {
    id: 'sabores',
    nome: 'Comer e beber',
    curto: 'Comer',
    emoji: '🍽️',
    icone: 'utensils',
    cor: '#C2410C',
    corEscuro: '#FDBA74',
    descricao: 'Restaurantes, lanchonetes, pizzarias, padarias, sorveterias, cafés e bares.',
  },
  {
    id: 'natureza',
    nome: 'Passeio e ar livre',
    curto: 'Passear',
    emoji: '🌳',
    icone: 'trees',
    cor: '#15803D',
    corEscuro: '#86EFAC',
    descricao: 'Rio do Peixe, praças, áreas de lazer, pesque-pagues e espaços ao ar livre.',
  },
  {
    id: 'esporte',
    nome: 'Esporte e jogo',
    curto: 'Jogar',
    emoji: '🎾',
    icone: 'trophy',
    cor: '#4D7C0F',
    corEscuro: '#BEF264',
    descricao: 'Quadras de pádel, estádios, ginásios, campos e clubes.',
  },
  {
    id: 'festas',
    nome: 'Festas e eventos',
    curto: 'Festejar',
    emoji: '🎉',
    icone: 'party-popper',
    cor: '#A21CAF',
    corEscuro: '#F0ABFC',
    descricao: 'Salões, centros de eventos e lugares que recebem festas, casamentos e confraternizações.',
  },
  {
    id: 'hospedagem',
    nome: 'Onde ficar',
    curto: 'Dormir',
    emoji: '🛏️',
    icone: 'bed-double',
    cor: '#1D4ED8',
    corEscuro: '#93C5FD',
    descricao: 'Hotéis, cabanas, glamping e hospedagem por temporada.',
  },
  {
    id: 'historia',
    nome: 'História e cultura',
    curto: 'História',
    emoji: '🏛️',
    icone: 'landmark',
    cor: '#BE123C',
    corEscuro: '#FDA4AF',
    descricao: 'Patrimônio, memória, museus, pontes e prédios que contam a história do município.',
  },
  {
    id: 'fe',
    nome: 'Fé e devoção',
    curto: 'Fé',
    emoji: '⛪',
    icone: 'church',
    cor: '#7C3AED',
    corEscuro: '#C4B5FD',
    descricao: 'Igrejas, capelas e lugares de devoção na cidade e no interior.',
  },
  {
    id: 'apoio',
    nome: 'Apoio ao visitante',
    curto: 'Apoio',
    emoji: 'ℹ️',
    icone: 'info',
    cor: '#0E7490',
    corEscuro: '#67E8F9',
    descricao: 'Rodoviária, serviços públicos e pontos de referência para quem chega.',
  },
] as const;

export type CategoriaId = (typeof categorias)[number]['id'];
export type Categoria = (typeof categorias)[number];

export const categoriaPorId = Object.fromEntries(categorias.map((c) => [c.id, c])) as Record<CategoriaId, Categoria>;
