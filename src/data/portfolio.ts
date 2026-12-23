export type ProjectCategory =
  | 'Todos'
  | 'Sistemas & SaaS'
  | 'IA & Automação'
  | 'Sites & WhatsApp';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  accent: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  color: string;
  image: string;
  imageAlt: string;
}

export interface ProjectProof {
  id: string;
  title: string;
  clientType: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  mediaType: 'image' | 'video' | 'preview';
  mediaSrc?: string;
  secondaryImage?: string;
  liveUrl?: string;
  githubUrl?: string;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  results: string[];
  previewVariant?: 'posto' | 'fiscal' | 'iara';
}

export interface SpecialtySlide {
  id: string;
  label: string;
  role: string;
  headline: string;
  description: string;
  proof: string;
}

export const CONTACT = {
  brandFirst: 'Victor',
  brandSecond: 'Estevam',
  phoneArea: '(94)',
  phoneRest: '99663-3597',
  phoneDisplay: '(94) 99663-3597',
  whatsappNumber: '5594996633597',
  linkedinUrl: 'https://www.linkedin.com/in/victor-estevam-baia/',
  linkedinLabel: 'linkedin.com/in/victor-estevam-baia',
  githubUrl: 'https://github.com/cruyff21',
  location: 'Tucuruí, PA · Atendimento para todo o Brasil',
  avatarUrl: 'https://avatars.githubusercontent.com/u/106971816?v=4',
  quickTopics: [
    'Quero um sistema sob medida',
    'Automatizar rotinas / WhatsApp',
    'Site profissional para vendas',
    'Solução com IA para documentos',
  ],
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'gestao',
    title: 'Sistemas de Gestão',
    description:
      'Plataformas completas sob medida para agendamentos, controle financeiro, clientes e operação diária sem depender de cadernos ou planilhas.',
    accent: '#ff497c',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp & Fidelização',
    description:
      'Captação de clientes por QR Code, sorteios, atendimento automático e campanhas segmentadas direto no WhatsApp.',
    accent: '#a0ce4e',
  },
  {
    id: 'fiscal',
    title: 'Automação Fiscal',
    description:
      'Robôs que emitem notas, baixam certidões, leem anexos de e-mail e monitoram prazos de dezenas de empresas sem digitação manual.',
    accent: '#00bea3',
  },
  {
    id: 'ia',
    title: 'IA para Documentos',
    description:
      'Leitura e classificação automática de PDFs, boletos e guias com revisão humana rápida e até 99% de precisão.',
    accent: '#f1894c',
  },
  {
    id: 'sites',
    title: 'Sites que Vendem',
    description:
      'Páginas autorais, rápidas no celular e desenhadas do zero para transformar visitantes em pedidos de orçamento no WhatsApp.',
    accent: '#38bdf8',
  },
  {
    id: 'integracoes',
    title: 'Integrações Sob Medida',
    description:
      'Conecto o que sua empresa já usa — e-mail, WhatsApp, pagamentos Pix/cartão e portais — eliminando o retrabalho no meio.',
    accent: '#a855f7',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Conversamos direto pelo WhatsApp para entender onde sua empresa perde tempo ou vendas hoje e desenhar a solução mais objetiva.',
    color: '#ff497c',
    image: '/prints/process-01-diagnostico.jpg',
    imageAlt: 'Caderno de diagnóstico com desenho de fluxo e planejamento',
  },
  {
    number: '02',
    title: 'Protótipo',
    description:
      'Você aprova o visual e o fluxo de uso antes de colocar no ar, garantindo que tudo fique simples para sua equipe e seus clientes.',
    color: '#a0ce4e',
    image: '/prints/process-02-prototipo.jpg',
    imageAlt: 'Tablet com protótipo visual de interface e paleta de cores',
  },
  {
    number: '03',
    title: 'Construção',
    description:
      'Entregas semanais que você acompanha na prática — nada de sumir por meses e aparecer com algo diferente do combinado.',
    color: '#00bea3',
    image: '/prints/process-03-construcao.jpg',
    imageAlt: 'Notebook exibindo sistema em desenvolvimento e gráficos',
  },
  {
    number: '04',
    title: 'No ar & Suporte',
    description:
      'Coloco o sistema rodando na sua operação, oriento sua equipe e continuo disponível direto no WhatsApp para evoluções.',
    color: '#f1894c',
    image: '/prints/process-04-suporte.jpg',
    imageAlt: 'Painel de métricas ao vivo no notebook e celular em operação',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Sistemas & SaaS',
  'IA & Automação',
  'Sites & WhatsApp',
];

export const PROJECTS: ProjectProof[] = [
  {
    id: 'sportarenas',
    title: 'SportArenas',
    clientType: 'Arenas & Complexos Esportivos',
    category: 'Sistemas & SaaS',
    mediaType: 'image',
    mediaSrc: '/prints/sportarenas.png?v=2',
    secondaryImage: '/prints/sportarenas-full.png?v=2',
    liveUrl: 'https://sportarenas.com.br',
    badge: 'No ar · sportarenas.com.br',
    summary:
      'Agendamento online 24/7 com aplicativo próprio no subdomínio da arena, pagamentos via Pix e cartão com confirmação automática e painel completo de quadras, mensalistas e financeiro.',
    problem:
      'Donos de arenas sofriam com horários duplicados em cadernos e planilhas, furos de agenda e reservas perdidas no WhatsApp fora do horário comercial.',
    solution:
      'Cada arena ganha seu próprio link exclusivo para jogadores reservarem em segundos pelo celular com Pix/cartão via Asaas, integrado a um painel em tempo real de ocupação, mensalistas, promoções e receita.',
    results: [
      'Aplicativo próprio no subdomínio da arena para reservas 24/7 pelo celular',
      'Recebimento antecipado via Pix e cartão com confirmação automática (menos furos)',
      'Grade visual por quadra, controle de mensalistas, financeiro e ocupação por horário',
    ],
  },
  {
    id: 'iara-pdf',
    title: 'IAra PDF',
    clientType: 'Classificação Inteligente de Documentos',
    category: 'IA & Automação',
    mediaType: 'preview',
    previewVariant: 'iara',
    badge: 'Interativo · 99% de precisão',
    summary:
      'Plataforma com inteligência artificial que lê, identifica e organiza centenas de documentos em PDF automaticamente, com revisão humana em 1 clique.',
    problem:
      'Separar manualmente centenas de PDFs fiscais, guias e comprovantes por empresa consumia horas da equipe todos os dias e gerava arquivamento errado.',
    solution:
      'Sistema completo de leitura inteligente de PDFs com busca rápida, separação automática por empresa e tipo de documento, painel de métricas e revisão em 1 clique que ensina o sistema.',
    results: [
      'Acerto elevado para 99% na identificação automática de documentos',
      'Equipe só revisa exceções sinalizadas pelo próprio painel — e a IA aprende com a correção',
      'Busca instantânea por empresa, categoria, tipo de documento e competência',
    ],
  },
  {
    id: 'robotax-nfse',
    title: 'Robotax — Emissão Automática de NFS-e',
    clientType: 'Automação para Escritórios Contábeis',
    category: 'IA & Automação',
    mediaType: 'video',
    mediaSrc: '/prints/robotax-nfse.webm',
    badge: 'Vídeo real · Em produção',
    summary:
      'Automação fiscal em produção para emissão de NFS-e, geração de guias PGDAS-D/DAE e monitoramento de certidões para mais de 100 empresas.',
    problem:
      'Contadores perdiam horas acessando portais governamentais empresa por empresa para emitir notas de serviço, conferir pendências e gerar guias.',
    solution:
      'Fluxo centralizado onde o escritório emite notas fiscais e acompanha certidões, parcelamentos e prazos de toda a carteira em um único painel.',
    results: [
      'Emissão automatizada em segundos com visualização em tempo real',
      'Atendimento a mais de 100 empresas sem multiplicar trabalho manual',
      'Conferência fiscal preparada para novas regras tributárias',
    ],
  },
  {
    id: 'lp-andre',
    title: 'André Cortinas e Persianas',
    clientType: 'Site de Alto Padrão para Orçamentos',
    category: 'Sites & WhatsApp',
    mediaType: 'image',
    mediaSrc: '/prints/lp-andre.png',
    liveUrl: 'https://andrecortinas.pages.dev',
    githubUrl: 'https://github.com/cruyff21/lp-andr-',
    badge: 'No ar · andrecortinas.pages.dev',
    summary:
      'Site sob medida criado para valorizar o acabamento do serviço presencial e converter visitantes direto em pedidos de orçamento no WhatsApp.',
    problem:
      'Negócios com serviço excelente perdem clientes no digital quando dependem apenas de redes sociais soltas ou páginas genéricas.',
    solution:
      'Design autoral, vitrine clara de produtos sob medida, galeria visual e botões de orçamento com mensagem pronta no WhatsApp.',
    results: [
      'Primeira impressão de alto padrão alinhada ao valor do serviço',
      'Navegação rápida pensada para quem abre o link no celular',
      'Pedido de orçamento em 1 clique direto no WhatsApp do cliente',
    ],
  },
  {
    id: 'app-posto',
    title: 'App-Posto — Fidelização & WhatsApp',
    clientType: 'Postos de Combustível & Comércio Local',
    category: 'Sites & WhatsApp',
    mediaType: 'preview',
    previewVariant: 'posto',
    githubUrl: 'https://github.com/cruyff21/App-Posto',
    badge: 'QR Code + Campanhas WhatsApp',
    summary:
      'Sistema completo de captação na pista por QR Code individual de cada frentista, sorteios automatizados, painel de horários de pico e disparos no WhatsApp.',
    problem:
      'O posto atendia centenas de motoristas por dia sem construir uma base própria de contatos para divulgar promoções e fidelizar clientes.',
    solution:
      'Cada frentista possui seu QR Code; o cliente cadastra o WhatsApp em 10 segundos e o gestor acompanha o desempenho por funcionário e envia promoções em massa.',
    results: [
      'Cadastro instantâneo na pista sem precisar instalar aplicativo',
      'Dashboard com ranking por funcionário, dia e horário de pico',
      'Sorteios e campanhas promocionais disparadas direto pelo painel',
    ],
  },
  {
    id: 'automacao-email-sefa',
    title: 'Robô de Notas no E-mail & Certidões SEFA',
    clientType: 'Rotina Fiscal & Financeira',
    category: 'IA & Automação',
    mediaType: 'preview',
    previewVariant: 'fiscal',
    githubUrl: 'https://github.com/cruyff21/GmailAPI',
    badge: 'Execução automática 24h',
    summary:
      'Automação que lê e-mails de fornecedores, abre pacotes ZIP, separa notas fiscais por empresa automaticamente e baixa certidões na SEFA sem ação manual.',
    problem:
      'Anexos ZIP com notas de várias empresas misturadas exigiam triagem manual diária e geravam risco de perder documentos importantes.',
    solution:
      'Robô contínuo que identifica cada empresa pela chave da nota, valida o cadastro ativo, envia tudo organizado para o sistema e atualiza certidões negativas.',
    results: [
      'Fim da abertura manual de centenas de e-mails e arquivos ZIP',
      'Separação automática por CNPJ sem duplicar notas já enviadas',
      'Certidões e prazos monitorados automaticamente',
    ],
  },
];

export const SPECIALTIES: SpecialtySlide[] = [
  {
    id: 'victor',
    label: 'Victor Estevam',
    role: 'Especialista',
    headline: 'Soluções diretas ao ponto, sem burocracia e sem intermediários.',
    description:
      'Eu não entrego apenas código — eu entro no gargalo real da sua operação, desenho um sistema simples de usar e acompanho até funcionar no dia a dia da equipe.',
    proof: 'Contato direto comigo do diagnóstico ao suporte no WhatsApp.',
  },
  {
    id: 'saas',
    label: 'Sistemas & SaaS',
    role: 'SportArenas · Painéis',
    headline: 'Produtos digitais prontos para escalar com seus clientes.',
    description:
      'De plataformas de agendamento com Pix integrado até painéis administrativos completos no celular e computador.',
    proof: 'Projetos reais em produção atendendo dezenas de empresas e clientes.',
  },
  {
    id: 'automacao',
    label: 'IA & Automação',
    role: 'IAra PDF · Robotax · SEFA',
    headline: 'Menos trabalho manual repetitivo, mais velocidade e controle.',
    description:
      'Leitura inteligente de PDFs, emissão automática de notas e guias fiscais, e robôs que trabalham 24h por dia sem esquecer prazos.',
    proof: '99% de precisão na classificação de documentos e rotinas 100% rastreáveis.',
  },
  {
    id: 'whatsapp',
    label: 'Sites & WhatsApp',
    role: 'André Cortinas · App-Posto',
    headline: 'Presença profissional feita para gerar conversa e venda.',
    description:
      'Landing pages autorais para atrair pedidos de orçamento e sistemas de fidelização que transformam movimento presencial em recompra no WhatsApp.',
    proof: 'Experiência rápida no celular, onde seus clientes realmente abrem seu link.',
  },
];
