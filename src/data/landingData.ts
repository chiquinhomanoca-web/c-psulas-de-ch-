export interface PainPointItem {
  id: string;
  icon: 'help' | 'gift' | 'dollar' | 'coffee';
  beforeBold: string;
  bold: string;
  afterBold: string;
}

export interface BenefitItem {
  id: string;
  parts: Array<{text: string; bold?: boolean}>;
}

export interface BonusItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  text: string;
}

export interface WhatsAppSlide {
  id: string;
  type: 'image' | 'chat';
  image?: string;
  alt?: string;
  name?: string;
  time?: string;
  messages?: Array<{
    sender: 'client' | 'fer';
    text: string;
    time: string;
  }>;
}

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: 'rendimento',
    icon: 'help',
    beforeBold: 'Queres ',
    bold: 'ganhar um rendimento extra',
    afterBold: ' a partir da tua cozinha mas não sabes por onde começar?',
  },
  {
    id: 'frustrada',
    icon: 'gift',
    beforeBold: 'Ficas frustrada por oferecer ',
    bold: 'sempre o mesmo',
    afterBold: ' e não surpreender ninguém?',
  },
  {
    id: 'pastelaria',
    icon: 'dollar',
    beforeBold: 'Sentes que a pastelaria é ',
    bold: 'difícil e cara',
    afterBold: ' para começar?',
  },
  {
    id: 'sem-acucar',
    icon: 'coffee',
    beforeBold: 'Procuras algo artesanal e bonito para o chá, mas ',
    bold: 'sem açúcar',
    afterBold: '?',
  },
];

export const SHOWCASE_SLIDES = [
  {
    id: 'slide-1',
    image: '/assets/images/carousel-1.png',
    alt: 'Cápsulas de chá e café gourmet em formato de flores',
  },
  {
    id: 'slide-2',
    image: '/assets/images/hero-mockup.png',
    alt: 'Livro e versão digital Cápsulas de Autor',
  },
  {
    id: 'slide-3',
    image: '/assets/images/bundle-premium.png',
    alt: 'Bundle Premium completo com 4 bónus incluídos',
  },
  {
    id: 'slide-4',
    image: '/assets/images/bonus-1.png',
    alt: 'Bónus 1 Lista de Materiais para cápsulas gourmet',
  },
  {
    id: 'slide-5',
    image: '/assets/images/bonus-3.png',
    alt: 'Bónus 3 Desmoldagem, Fixação de Preços e Embalagem',
  },
  {
    id: 'slide-6',
    image: '/assets/images/bonus-4.png',
    alt: 'Bónus 4 Calculadora de Preços editável',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'passo-a-passo',
    parts: [
      {text: 'Vais aprender', bold: true},
      {text: ' a preparar cápsulas de chá e de café '},
      {text: 'passo a passo', bold: true},
      {text: ', a partir do zero.'},
    ],
  },
  {
    id: 'formas',
    parts: [
      {text: 'Vais poder', bold: true},
      {text: ' dar-lhes forma de '},
      {text: 'flores, ursinhos e borboletas', bold: true},
      {text: ' que surpreendem ao abrirem-se na chávena.'},
    ],
  },
  {
    id: 'decoracao',
    parts: [
      {text: 'Vais saber', bold: true},
      {text: ' decorá-las com '},
      {text: 'frutas, ervas e especiarias', bold: true},
      {text: ' para conseguir um acabamento de autora.'},
    ],
  },
  {
    id: 'encomenda',
    parts: [
      {text: 'Vais ter', bold: true},
      {text: ' um presente artesanal que também podes '},
      {text: 'oferecer por encomenda', bold: true},
      {text: '.'},
    ],
  },
];

export const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    badge: 'BÓNUS 1',
    title: 'Lista de materiais para as tuas cápsulas',
    description:
      'Vais deixar de andar às voltas sem saber o que comprar e vais ter tudo anotado para começar.',
    image: '/assets/images/bonus-1.png',
  },
  {
    id: 'bonus-2',
    badge: 'BÓNUS 2',
    title: 'Curso Cápsulas de Autor',
    description:
      'Se ler as receitas não for suficiente, vais poder reforçar cada técnica seguindo o curso.',
    image: '/assets/images/bonus-2.png',
  },
  {
    id: 'bonus-3',
    badge: 'BÓNUS 3',
    title: 'Desenformar e embalar as tuas cápsulas',
    description:
      'Vais deixar de ter medo que se partam ao desenformar e vais saber apresentá-las prontas para oferecer.',
    image: '/assets/images/bonus-3.png',
  },
  {
    id: 'bonus-4',
    badge: 'BÓNUS 4',
    title: 'Calculadora de preços para vender',
    description:
      'Vais deixar de cobrar ao calhas e vais saber que preço pôr em cada cápsula.',
    image: '/assets/images/bonus-4.png',
  },
];

export const REVIEWS_COL_LEFT_TOP: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Rita Sousa Almeida',
    text: 'O material é incrível, muito completo e fácil de seguir. Já fiz as minhas primeiras cápsulas e ficaram lindíssimas.',
  },
  {
    id: 'r2',
    name: 'Beatriz Costa Martins',
    text: 'Adorei a qualidade do material. As explicações são muito claras e deram-me a confiança que precisava para começar a criar e a vender.',
  },
  {
    id: 'r3',
    name: 'Inês Ribeiro Lopes',
    text: 'Antes e depois! Aprendi técnicas novas, ideias criativas e agora já tenho as minhas próprias criações para oferecer e também para o meu pequeno negócio.',
  },
  {
    id: 'r4',
    name: 'Sofia Castro Ferreira',
    text: 'Excelente! O material é muito prático, com receitas maravilhosas e conselhos muito úteis. Já estou a receber encomendas. Recomendo vivamente!',
  },
];

export const REVIEWS_COL_RIGHT_TOP: ReviewItem[] = [
  {
    id: 'r5',
    name: 'Ana Isabel Campos',
    text: 'Procurava uma forma de gerar rendimento a partir de casa, mas não sabia que produto oferecer. Com este material aprendi a criar cápsulas bonitas, montei o meu catálogo e, no primeiro mês, já tive as minhas primeiras vendas.',
  },
  {
    id: 'r6',
    name: 'Sónia Costa Ribeiro',
    text: 'Estava cansada de depender apenas do meu ordenado e queria um rendimento extra. As receitas, os designs e as estratégias de venda deram-me a confiança de que precisava. Hoje vendo as minhas cápsulas de chá e café e já tenho um rendimento extra consistente.',
  },
  {
    id: 'r7',
    name: 'Cláudia Ferreira Mendes',
    text: 'Tinha receio de que fosse difícil ou muito dispendioso começar, mas o material é super claro e traz soluções económicas. Em poucas semanas recuperei o meu investimento e agora é um pequeno negócio que me gera lucro real.',
  },
  {
    id: 'r8',
    name: 'Patrícia Almeida Santos',
    text: 'Queria um projecto criativo e rentável que pudesse fazer nos meus tempos livres. Com as técnicas, a apresentação e os conselhos de venda consegui criar a minha marca e hoje as minhas cápsulas são uma fonte de rendimento extra que me dá muita tranquilidade.',
  },
];

export const REVIEWS_COL_BOTTOM: ReviewItem[] = [
  {
    id: 'r9',
    name: 'Catarina Alves Pereira',
    text: 'Antes não sabia como fazer cápsulas bonitas e duradouras e frustrava-me porque não resultavam. Com o material aprendi passo a passo e agora crio desenhos lindíssimos com confiança.',
  },
  {
    id: 'r10',
    name: 'Rita Fernandes Martins',
    text: 'Queria empreender a partir de casa, mas não sabia por onde começar nem como vender. O guia deu-me as receitas, os materiais e estratégias muito claras para transformar a minha criatividade num rendimento real.',
  },
  {
    id: 'r11',
    name: 'Inês Correia Silva',
    text: 'Andava sempre à procura de ideias originais para oferecer em ocasiões especiais e não encontrava nada tão único. Com este material tenho um conjunto de designs lindíssimos que surpreendem e encantam.',
  },
  {
    id: 'r12',
    name: 'Andreia Costa Ribeiro',
    text: 'Adorava conseguir apresentações bonitas e profissionais. Com as ideias de embalagem e decoração que o material inclui, agora as minhas cápsulas ficam incríveis e os meus clientes adoram.',
  },
];

export const WHATSAPP_SLIDES: WhatsAppSlide[] = [
  {
    id: 'wa-1',
    type: 'image',
    image: '/assets/images/whatsapp-1.png',
    alt: 'Testemunho de Sofia Oliveira Santos no WhatsApp',
  },
  {
    id: 'wa-2',
    type: 'image',
    image: '/assets/aistudio/D1_d22d3898.PNG',
    alt: 'Testemunho de Catarina Sousa no WhatsApp',
  },
  {
    id: 'wa-3',
    type: 'image',
    image: '/assets/aistudio/D2_12d46726.PNG',
    alt: 'Testemunho de Ana Sofia Almeida no WhatsApp',
  },
  {
    id: 'wa-4',
    type: 'chat',
    name: 'Mariana Duarte Lima',
    time: '14:42',
    messages: [
      {
        sender: 'client',
        text: 'Olá! Só para dizer que fiz a minha primeira encomenda de 12 caixinhas de chá floral e vendi tudo no mesmo dia!',
        time: '14:38',
      },
      {
        sender: 'client',
        text: 'A calculadora de preços ajudou-me imenso a saber quanto cobrar sem ter prejuízo.',
        time: '14:39',
      },
      {
        sender: 'fer',
        text: 'Que notícia maravilhosa, Mariana! Muitos parabéns pelo teu primeiro lote vendido!',
        time: '14:41',
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso de experiência em pastelaria para começar?',
    answer:
      'Não precisas de qualquer experiência prévia. O guia explica cada passo do zero, com medidas exatas, ingredientes fáceis de encontrar e apoio em vídeo no Bónus 2 para conseguires resultados bonitos logo na primeira tentativa.',
  },
  {
    id: 'faq-2',
    question: 'O que inclui exatamente?',
    answer:
      'Recebes o guia principal Cápsulas de Autor (chá e café gourmet sem açúcar) mais 4 bónus gratuitos: Lista de Materiais, Curso em Vídeo, Guia de Desmoldagem, Fixação de Preços e Embalagem, e a Calculadora de Preços editável.',
  },
  {
    id: 'faq-3',
    question: 'Vou ter de comprar muitas coisas antes de começar?',
    answer:
      'Não. Podes começar com utensílios simples que já tens na tua cozinha e apenas alguns moldes básicos de silicone. Na Lista de Materiais (Bónus 1) indicamos opções económicas e acessíveis.',
  },
  {
    id: 'faq-4',
    question: 'Serve-me se só quiser fazê-las para oferecer?',
    answer:
      'Sim! As receitas e os acabamentos com flores, ervas, frutas e especiarias foram pensados tanto para criares presentes artesanais inesquecíveis como para quem deseja vender por encomenda.',
  },
  {
    id: 'faq-5',
    question: 'E se se partirem ao desenformar?',
    answer:
      'No Bónus 3 tens o método completo de desmoldagem e fixação das cápsulas, com os pontos certos de textura, temperatura e repouso para saírem inteiras e perfeitas sem se partirem.',
  },
  {
    id: 'faq-6',
    question: 'Se quiser vendê-las, como sei quanto cobrar?',
    answer:
      'Com a Calculadora de Preços em Excel (Bónus 4) basta inserires o custo dos ingredientes e a tua margem de lucro para saberes automaticamente o preço ideal por cápsula e por caixa.',
  },
];
