const labels = ['1 jun', '8 jun', '15 jun', '22 jun', '29 jun', 'hoje', '7 dias']

export const monitoredCount = 12
export const monthSavings = 84

export const products = [
  {
    id: 'arroz',
    name: 'Arroz branco tipo 1, 5kg',
    highlight: true,
    tone: '#fde8f2',
    trend: { type: 'ok', label: 'estável' },
    note: 'Bom Preço lidera com o menor valor. Hiper Nova Era segue como o mais caro entre os mercados observados.',
    insight:
      'O preço caiu cerca de R$ 7 em 30 dias. Se a tendência continuar, o pacote pode ficar abaixo de R$ 23 — vale criar um alerta.',
    markets: [
      { name: 'Bom Preço', price: 24.9 },
      { name: 'Mercadinho da Vila', price: 25.2 },
      { name: 'Supermercado Central', price: 28.1 },
      { name: 'Mercado Silva', price: 29.8 },
      { name: 'Hiper Nova Era', price: 32.4 },
    ],
    history: {
      labels,
      best: [31.8, 30.2, 28.7, 27.4, 26.1, 24.9, 23.4],
      average: [34.6, 33.8, 33.1, 32.4, 31.6, 30.8, 29.9],
    },
  },
  {
    id: 'oleo',
    name: 'Óleo de soja, 900ml',
    highlight: true,
    tone: '#fff1e4',
    trend: { type: 'up', label: '+ R$ 0,40' },
    note: 'O Mercadinho da Vila ainda tem o menor preço, mas a alta da semana já aparece na coleta.',
    insight:
      'A alta de R$ 0,40 veio na última leitura. Um alerta em R$ 7,00 avisa se o valor voltar ao patamar anterior.',
    markets: [
      { name: 'Mercadinho da Vila', price: 7.49 },
      { name: 'Bom Preço', price: 7.69 },
      { name: 'Mercado Silva', price: 7.99 },
      { name: 'Supermercado Central', price: 8.2 },
      { name: 'Hiper Nova Era', price: 8.49 },
    ],
    history: {
      labels,
      best: [6.89, 6.95, 7.05, 7.09, 7.2, 7.49, 7.55],
      average: [7.4, 7.48, 7.55, 7.62, 7.7, 7.9, 8.0],
    },
  },
  {
    id: 'cafe',
    name: 'Café torrado e moído, 500g',
    highlight: true,
    tone: '#f3e8ff',
    trend: { type: 'ok', label: 'menor preço' },
    note: 'O Supermercado Central está com o menor preço entre as lojas acompanhadas.',
    insight:
      'O café oscilou pouco no mês. O menor valor observado hoje é R$ 18,20 no Supermercado Central.',
    markets: [
      { name: 'Supermercado Central', price: 18.2 },
      { name: 'Bom Preço', price: 18.9 },
      { name: 'Mercadinho da Vila', price: 19.4 },
      { name: 'Mercado Silva', price: 20.1 },
      { name: 'Hiper Nova Era', price: 21.5 },
    ],
    history: {
      labels,
      best: [19.8, 19.4, 19.1, 18.8, 18.5, 18.2, 18.0],
      average: [21.4, 21.1, 20.8, 20.6, 20.3, 20.1, 19.8],
    },
  },
  {
    id: 'detergente',
    name: 'Detergente neutro, 500ml',
    highlight: true,
    tone: '#e7f8ee',
    trend: { type: 'ok', label: 'menor preço' },
    note: 'Mercado Silva concentra o menor preço da categoria de limpeza nesta coleta.',
    insight: 'O detergente permanece na faixa dos R$ 2. A diferença para a loja mais cara passa de R$ 0,70.',
    markets: [
      { name: 'Mercado Silva', price: 2.2 },
      { name: 'Bom Preço', price: 2.35 },
      { name: 'Mercadinho da Vila', price: 2.49 },
      { name: 'Supermercado Central', price: 2.69 },
      { name: 'Hiper Nova Era', price: 2.99 },
    ],
    history: {
      labels,
      best: [2.59, 2.49, 2.45, 2.39, 2.3, 2.2, 2.15],
      average: [2.9, 2.84, 2.8, 2.74, 2.68, 2.6, 2.54],
    },
  },
  {
    id: 'feijao',
    name: 'Feijão carioca, 1kg',
    highlight: false,
    tone: '#efe8ff',
    trend: { type: 'ok', label: 'estável' },
    note: 'Bom Preço e Mercadinho da Vila estão praticamente empatados.',
    insight: 'O feijão variou menos de R$ 0,30 no mês. Ainda não há uma queda forte o bastante para esperar.',
    markets: [
      { name: 'Bom Preço', price: 7.89 },
      { name: 'Mercadinho da Vila', price: 7.99 },
      { name: 'Supermercado Central', price: 8.49 },
      { name: 'Mercado Silva', price: 8.7 },
    ],
    history: {
      labels,
      best: [8.2, 8.1, 8.05, 7.98, 7.94, 7.89, 7.85],
      average: [8.7, 8.62, 8.55, 8.5, 8.44, 8.36, 8.3],
    },
  },
  {
    id: 'acucar',
    name: 'Açúcar cristal, 1kg',
    highlight: false,
    tone: '#fff4d6',
    trend: { type: 'up', label: '+ R$ 0,25' },
    note: 'A alta chegou primeiro no Hiper Nova Era e já aparece nas demais lojas.',
    insight: 'O açúcar subiu R$ 0,25 na última semana. O alerta ajuda a comprar se o preço recuar.',
    markets: [
      { name: 'Mercado Silva', price: 4.15 },
      { name: 'Bom Preço', price: 4.29 },
      { name: 'Supermercado Central', price: 4.49 },
      { name: 'Hiper Nova Era', price: 4.79 },
    ],
    history: {
      labels,
      best: [3.79, 3.85, 3.9, 3.9, 3.99, 4.15, 4.2],
      average: [4.2, 4.28, 4.33, 4.4, 4.48, 4.55, 4.6],
    },
  },
  {
    id: 'leite',
    name: 'Leite integral, 1L',
    highlight: false,
    tone: '#e8f1ff',
    trend: { type: 'ok', label: 'menor preço' },
    note: 'O litro mais barato está no Bom Preço.',
    insight: 'O leite ficou estável depois de uma queda no início do mês.',
    markets: [
      { name: 'Bom Preço', price: 4.69 },
      { name: 'Mercadinho da Vila', price: 4.89 },
      { name: 'Supermercado Central', price: 5.09 },
      { name: 'Hiper Nova Era', price: 5.29 },
    ],
    history: {
      labels,
      best: [5.19, 5.05, 4.95, 4.89, 4.79, 4.69, 4.65],
      average: [5.4, 5.32, 5.25, 5.18, 5.1, 5.02, 4.98],
    },
  },
  {
    id: 'macarrao',
    name: 'Macarrão espaguete, 500g',
    highlight: false,
    tone: '#ffe4ef',
    trend: { type: 'ok', label: 'estável' },
    note: 'A diferença entre o mais barato e o mais caro é pequena.',
    insight: 'O macarrão quase não se moveu nas últimas coletas. Qualquer loja próxima atende bem.',
    markets: [
      { name: 'Mercadinho da Vila', price: 3.49 },
      { name: 'Bom Preço', price: 3.59 },
      { name: 'Mercado Silva', price: 3.79 },
      { name: 'Supermercado Central', price: 3.99 },
    ],
    history: {
      labels,
      best: [3.59, 3.55, 3.55, 3.49, 3.49, 3.49, 3.45],
      average: [3.9, 3.86, 3.84, 3.8, 3.78, 3.74, 3.7],
    },
  },
]

export const seedAlerts = [
  { id: 'a1', productId: 'oleo', productName: 'Óleo de soja, 900ml', targetPrice: 7, active: true },
  { id: 'a2', productId: 'cafe', productName: 'Café torrado e moído, 500g', targetPrice: 17.5, active: true },
  { id: 'a3', productId: 'detergente', productName: 'Detergente neutro, 500ml', targetPrice: 2, active: true },
  { id: 'a4', productId: 'feijao', productName: 'Feijão carioca, 1kg', targetPrice: 7.5, active: true },
  { id: 'a5', productId: 'acucar', productName: 'Açúcar cristal, 1kg', targetPrice: 3.9, active: true },
]

export const purchases = [
  { id: 'c1', date: '22 nov 2026', productId: 'arroz', store: 'Mercado Bom Preço', paid: 26.4 },
  { id: 'c2', date: '18 nov 2026', productId: 'cafe', store: 'Supermercado Central', paid: 19.9 },
  { id: 'c3', date: '11 nov 2026', productId: 'oleo', store: 'Mercadinho da Vila', paid: 7.09 },
  { id: 'c4', date: '02 nov 2026', productId: 'detergente', store: 'Mercado Silva', paid: 2.49 },
  { id: 'c5', date: '26 out 2026', productId: 'feijao', store: 'Mercado Bom Preço', paid: 8.2 },
]

export const restockCatalog = [
  {
    id: 'arroz-fardo',
    short: 'Arroz 10kg',
    title: 'Arroz branco tipo 1 (fardo com 10kg)',
    labels,
    trend: [51.4, 49.2, 47.6, 45.9, 44.2, 42.8, 42.2],
    suppliers: [
      { name: 'Distribuidora Preço+', short: 'Preço+', price: 42.2, updated: '2 dias atrás', delivery: 87, best: true },
      { name: 'Atacado Silva', short: 'Silva', price: 43.8, updated: '1 dia atrás', delivery: 88 },
      { name: 'Grupo & Cia Distribuição', short: 'Grupo & Cia', price: 44.9, updated: '3 dias atrás', delivery: 91 },
      { name: 'Central de Abastecimento ZF', short: 'Central ZF', price: 47, updated: '4 dias atrás', delivery: 75 },
    ],
  },
  {
    id: 'oleo-caixa',
    short: 'Óleo caixa',
    title: 'Óleo de soja 900ml (caixa com 20)',
    labels,
    trend: [78, 76.4, 75.1, 74.2, 73.4, 72.6, 71.9],
    suppliers: [
      { name: 'Atacado Silva', short: 'Silva', price: 71.9, updated: 'hoje', delivery: 90, best: true },
      { name: 'Distribuidora Preço+', short: 'Preço+', price: 73.5, updated: '1 dia atrás', delivery: 87 },
      { name: 'Grupo & Cia Distribuição', short: 'Grupo & Cia', price: 75, updated: '2 dias atrás', delivery: 84 },
      { name: 'Central de Abastecimento ZF', short: 'Central ZF', price: 79.4, updated: '5 dias atrás', delivery: 75 },
    ],
  },
]

export const supplierDirectory = [
  { name: 'Distribuidora Preço+', city: 'Recife', category: 'Mercearia', lead: '2 dias', delivery: '87%' },
  { name: 'Atacado Silva', city: 'Olinda', category: 'Mercearia e limpeza', lead: '1 dia', delivery: '88%' },
  { name: 'Grupo & Cia Distribuição', city: 'Jaboatão', category: 'Secos e molhados', lead: '3 dias', delivery: '91%' },
  { name: 'Central de Abastecimento ZF', city: 'Recife', category: 'Atacado geral', lead: '4 dias', delivery: '75%' },
  { name: 'Nordeste Alimentos', city: 'Paulista', category: 'Grãos', lead: '2 dias', delivery: '83%' },
]

export const shelfProducts = [
  { name: 'Arroz branco tipo 1, 5kg', shelfPrice: 24.9, cost: 21.1, supplier: 'Distribuidora Preço+' },
  { name: 'Óleo de soja, 900ml', shelfPrice: 7.99, cost: 6.4, supplier: 'Atacado Silva' },
  { name: 'Café torrado e moído, 500g', shelfPrice: 21.5, cost: 17.8, supplier: 'Grupo & Cia Distribuição' },
  { name: 'Detergente neutro, 500ml', shelfPrice: 2.79, cost: 1.9, supplier: 'Central de Abastecimento ZF' },
  { name: 'Feijão carioca, 1kg', shelfPrice: 8.49, cost: 6.7, supplier: 'Distribuidora Preço+' },
]

export const reportStats = [
  { label: 'Páginas coletadas', value: '1.284' },
  { label: 'Coletas concluídas', value: '96' },
  { label: 'Falhas de acesso', value: '7' },
  { label: 'Tempo médio', value: '4,2 min' },
]

export const crawlJobs = [
  { id: 'cj-1042', target: 'bompreco.com.br/arroz-5kg', status: 'success', when: 'hoje, 08:14' },
  { id: 'cj-1041', target: 'mercadinhodavila.com.br/oleo', status: 'running', when: 'hoje, 08:16' },
  { id: 'cj-1038', target: 'hipernovaera.com.br/mercearia', status: 'failed', when: 'ontem, 21:02', error: 'Tempo esgotado ao baixar a página' },
  { id: 'cj-1033', target: 'central.com.br/cafe-500g', status: 'pending', when: 'agendado para 09:00' },
  { id: 'cj-1027', target: 'mercadosilva.com.br/limpeza', status: 'success', when: 'ontem, 19:40' },
]

export const jobStatusLabel = {
  pending: 'Pendente',
  running: 'Em coleta',
  success: 'Concluído',
  failed: 'Falhou',
}

export const seedSites = [
  {
    id: 's1',
    url: 'https://bompreco.com.br',
    domain: 'bompreco.com.br',
    active: true,
    lastStatus: 'ok',
    lastChecked: 'hoje, 08:14',
  },
  {
    id: 's2',
    url: 'https://mercadinhodavila.com.br',
    domain: 'mercadinhodavila.com.br',
    active: true,
    lastStatus: 'duvida',
    lastChecked: 'hoje, 08:20',
  },
  {
    id: 's3',
    url: 'https://hipernovaera.com.br',
    domain: 'hipernovaera.com.br',
    active: true,
    lastStatus: 'erro',
    lastChecked: 'ontem, 21:02',
  },
  {
    id: 's4',
    url: 'https://mercadosilva.com.br',
    domain: 'mercadosilva.com.br',
    active: false,
    lastStatus: 'ok',
    lastChecked: 'há 3 dias',
  },
  {
    id: 's5',
    url: 'https://central.com.br',
    domain: 'central.com.br',
    active: true,
    lastStatus: 'duvida',
    lastChecked: 'hoje, 09:05',
  },
]

export const siteStatusLabel = {
  ok: 'Coletando',
  duvida: 'Com dúvida',
  erro: 'Com erro',
  novo: 'Aguardando coleta',
}

export const seedDoubts = [
  {
    id: 'd1',
    site: 'mercadinhodavila.com.br',
    url: 'https://mercadinhodavila.com.br/arroz-branco-5kg',
    question: 'A página mostra dois preços. Qual valor o crawler deve guardar?',
    options: [
      { id: 'promo', label: 'R$ 24,90 — preço promocional' },
      { id: 'regular', label: 'R$ 29,90 — preço cheio' },
    ],
    status: 'open',
    choice: null,
  },
  {
    id: 'd2',
    site: 'bompreco.com.br',
    url: 'https://bompreco.com.br/ofertas',
    question: 'Esse endereço parece uma vitrine, não um produto. O crawler deve entrar?',
    options: [
      { id: 'follow', label: 'Sim, seguir e coletar os produtos da vitrine' },
      { id: 'skip', label: 'Não, ignorar este endereço' },
    ],
    status: 'open',
    choice: null,
  },
  {
    id: 'd3',
    site: 'central.com.br',
    url: 'https://central.com.br/p/8821',
    question: 'O título da página não bate com o nome do card. Qual nome usar?',
    options: [
      { id: 'title', label: 'Café torrado e moído 500g — título da página' },
      { id: 'card', label: 'Café tradicional 500g — nome do card' },
    ],
    status: 'open',
    choice: null,
  },
]

export const seedErrors = [
  {
    id: 'e1',
    site: 'hipernovaera.com.br',
    url: 'https://hipernovaera.com.br/mercearia',
    type: 'timeout',
    message: 'Tempo esgotado ao baixar a página',
    when: 'ontem, 21:02',
    retry: false,
  },
  {
    id: 'e2',
    site: 'hipernovaera.com.br',
    url: 'https://hipernovaera.com.br/busca',
    type: 'bloqueio',
    message: 'O robots.txt não permite esta pasta',
    when: 'ontem, 21:03',
    retry: false,
  },
  {
    id: 'e3',
    site: 'lojaexemplo.com.br',
    url: 'https://lojaexemplo.com.br/produto/44',
    type: 'http',
    message: 'A loja respondeu 404 — página não encontrada',
    when: 'hoje, 07:41',
    retry: false,
  },
  {
    id: 'e4',
    site: 'atacadosilva.com.br',
    url: 'https://atacadosilva.com.br/oleo',
    type: 'rede',
    message: 'Falha de conexão antes de receber o HTML',
    when: 'hoje, 09:12',
    retry: false,
  },
]

export const errorTypeLabel = {
  timeout: 'Tempo esgotado',
  bloqueio: 'Bloqueio',
  http: 'Página inválida',
  rede: 'Falha de rede',
}
