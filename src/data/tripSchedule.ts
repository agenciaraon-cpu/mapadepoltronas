export interface ScheduleItem {
  time: string;
  description: string;
  status?: 'incluso' | 'nao-incluso' | 'opcional';
}

export interface TripDay {
  id: string;
  dayLabel: string;
  shortDate: string;
  fullDate: string;
  title: string;
  locationTag: string;
  items: ScheduleItem[];
  tips?: string;
  notes?: string;
}

export const DINHO_TOUR_LOGO =
  '/assets/aistudio/Imagem_do_ChatGPT_7_de_dez._de_2026__12_20_05_d80165d4.webp';

export const TRIP_BANNER_IMAGE =
  '/src/assets/images/banner_viagem_dinho_1798296132767.jpg';

export const TRIP_DATE_RANGE = '02 a 09 de Janeiro de 2027';

export const TRIP_QUOTE =
  'Viajar é a única compra que você faz, e te deixa mais rico!';

export const TRIP_CONTACTS = {
  phones: [
    { label: '(75) 99105-5716', wa: '5575991055716' },
    { label: '(75) 99929-9630', wa: '5575999299630' },
  ],
  instagram: '@dinhotour',
  facebook: 'Dinho Tour',
  tiktok: '@dinhocoite',
};

export const TRIP_HIGHLIGHTS = [
  {
    label: 'Período',
    value: '02 a 09 de Jan 2027',
    detail: 'Saída da Bahia (Salvador / Feira / Coité)',
  },
  {
    label: 'Hospedagem em Brasília',
    value: 'Brasília Tower Hotel',
    detail: 'By Castelo Itaipava · Check-in 04/01 às 14:30',
  },
  {
    label: 'Hospedagem em Caldas Novas',
    value: 'Lagoa Quente Hotel',
    detail: 'Check-in 06/01 às 19:00 · Jantar e sorteios',
  },
  {
    label: 'Hot Park (Opcional)',
    value: 'R$ 217,00',
    detail: 'Entrada não inclusa · Day Use em 08/01',
  },
];

export const TRIP_SCHEDULE: TripDay[] = [
  {
    id: 'dia-1',
    dayLabel: '1º Dia',
    shortDate: '02/01',
    fullDate: 'Sábado, 02 de Janeiro de 2027',
    title: 'Natal Coité e viagem para Brasília',
    locationTag: 'Salvador · Feira · Coité',
    items: [
      {
        time: '14:00',
        description: 'Embarque em Salvador — Local: Salvador Shopping',
      },
      {
        time: '16:00',
        description: 'Embarque em Feira de Santana — Local: Rodoviária',
      },
      {
        time: '18:00',
        description: 'Chegada em Conceição do Coité e recepção pela equipe Dinho Tour',
      },
      {
        time: '19:00',
        description: 'City tour pela Avenida do Natal Coité para fotos e vídeos',
      },
      {
        time: '20:00',
        description: 'Assistir apresentação da Truff do Natal Coité',
      },
      {
        time: '22:00',
        description: 'Jantar',
        status: 'nao-incluso',
      },
      {
        time: '23:00',
        description: 'Viagem com destino a Brasília',
      },
      {
        time: '00:00',
        description: 'Silêncio — pernoite no ônibus',
      },
    ],
    notes: 'Trajes confortáveis para a viagem e agasalho para a noite.',
  },
  {
    id: 'dia-2',
    dayLabel: '2º Dia',
    shortDate: '03/01',
    fullDate: 'Domingo, 03 de Janeiro de 2027',
    title: 'Continuação da viagem para Brasília',
    locationTag: 'Em trânsito · BA',
    items: [
      {
        time: '06h00',
        description: 'Previsto — Café da manhã em Seabra',
        status: 'nao-incluso',
      },
      {
        time: '09:00',
        description: 'Serviço de bordo da Dinho Tour',
        status: 'incluso',
      },
      {
        time: '13:00',
        description: 'Previsto — Almoço em Bom Jesus da Lapa',
        status: 'nao-incluso',
      },
      {
        time: '20:00',
        description: 'Jantar em local a definir',
        status: 'nao-incluso',
      },
      {
        time: '22:00',
        description: 'Serviço de bordo',
        status: 'incluso',
      },
      {
        time: '23:00',
        description: 'Silêncio — pernoite no ônibus',
      },
    ],
    notes: 'Trajes confortáveis para a viagem e agasalho para a noite.',
  },
  {
    id: 'dia-3',
    dayLabel: '3º Dia',
    shortDate: '04/01',
    fullDate: 'Segunda-feira, 04 de Janeiro de 2027',
    title: 'Chegada e hospedagem em Brasília',
    locationTag: 'Brasília — DF',
    items: [
      {
        time: '07h00',
        description: 'Café da manhã na estrada',
        status: 'nao-incluso',
      },
      {
        time: '12:30',
        description: 'Almoço na estrada',
        status: 'nao-incluso',
      },
      {
        time: '14:30',
        description: 'Check-in no Brasília Tower Hotel by Castelo Itaipava em Brasília',
      },
      {
        time: '20:00',
        description: 'Jantar no shopping em Brasília',
        status: 'nao-incluso',
      },
      {
        time: '22:00',
        description: 'Repouso — pernoite no hotel',
      },
    ],
    notes: 'Trajes confortáveis para a viagem e agasalho para a noite.',
  },
  {
    id: 'dia-4',
    dayLabel: '4º Dia',
    shortDate: '05/01',
    fullDate: 'Terça-feira, 05 de Janeiro de 2027',
    title: 'Assistir à Posse de Lula',
    locationTag: 'Esplanada dos Ministérios',
    items: [
      {
        time: '08h00',
        description: 'Café da manhã',
        status: 'incluso',
      },
      {
        time: '09h00',
        description: 'Ir para a Esplanada dos Ministérios — encontro com a militância',
      },
      {
        time: 'Manhã',
        description: 'Confraternização com a militância do Brasil na Esplanada',
      },
      {
        time: '12h00',
        description: 'Almoço',
        status: 'nao-incluso',
      },
      {
        time: 'Tarde',
        description: 'Assistir à Posse de Lula — a maior liderança política do mundo (Lula Tetra)',
      },
      {
        time: '19h00',
        description: 'Retorno para o hotel',
      },
      {
        time: '20h00',
        description: 'Jantar em local a definir',
        status: 'nao-incluso',
      },
      {
        time: '22h00',
        description: 'Pernoite no hotel',
      },
    ],
    tips: 'Trajes confortáveis, protetores, chapéus, água e muita animação.',
  },
  {
    id: 'dia-5',
    dayLabel: '5º Dia',
    shortDate: '06/01',
    fullDate: 'Quarta-feira, 06 de Janeiro de 2027',
    title: 'Compras em Goiânia + viagem para Caldas Novas',
    locationTag: 'Brasília · Goiânia · Caldas Novas',
    items: [
      {
        time: '07h00',
        description: 'Café da manhã e check-out (descer com as malas)',
        status: 'incluso',
      },
      {
        time: '08h00',
        description: 'Viagem para Goiânia',
      },
      {
        time: '11:00',
        description: 'City tour de compras em Goiânia',
      },
      {
        time: '13h00',
        description: 'Almoço em local a definir',
        status: 'nao-incluso',
      },
      {
        time: '16h00',
        description: 'Viagem para Caldas Novas',
      },
      {
        time: '19:00',
        description: 'Check-in no Lagoa Quente Hotel',
      },
      {
        time: '20:00',
        description: 'Jantar de confraternização e sorteios de brindes da Dinho Tour',
        status: 'incluso',
      },
    ],
    tips: 'Trajes a gosto. Bebidas à parte.',
  },
  {
    id: 'dia-6',
    dayLabel: '6º Dia',
    shortDate: '07/01',
    fullDate: 'Quinta-feira, 07 de Janeiro de 2027',
    title: 'Day Use no Lagoa Termas Parque',
    locationTag: 'Caldas Novas — GO',
    items: [
      {
        time: '08h00',
        description: 'Café da manhã',
        status: 'incluso',
      },
      {
        time: '09h00',
        description: 'Abertura do Lagoa Termas Parque (acesso incluso)',
        status: 'incluso',
      },
      {
        time: 'Manhã',
        description: 'Curtir as atrações do Lagoa Termas Parque',
      },
      {
        time: '12h00',
        description: 'Almoço',
        status: 'nao-incluso',
      },
      {
        time: 'Tarde',
        description: 'Curtir as atrações termais do Lagoa Termas Parque',
      },
      {
        time: '17h00',
        description: 'Retorno para o hotel',
      },
      {
        time: '19h00',
        description: 'Saída para a night no centro de Caldas Novas',
        status: 'opcional',
      },
      {
        time: '20h00',
        description: 'Jantar',
        status: 'nao-incluso',
      },
      {
        time: '22h00',
        description: 'Retorno para o hotel',
      },
    ],
    tips: 'Trajes de banho para o parque, protetor solar, chapéu, óculos, etc.',
  },
  {
    id: 'dia-8',
    dayLabel: '8º Dia*',
    shortDate: '08/01',
    fullDate: 'Sexta-feira, 08 de Janeiro de 2027',
    title: 'Viagem para Rio Quente + Hot Park',
    locationTag: 'Rio Quente — GO',
    items: [
      {
        time: '07:30',
        description: 'Café da manhã',
        status: 'incluso',
      },
      {
        time: '08:30',
        description: 'Viagem para Rio Quente',
      },
      {
        time: '09:30',
        description: 'Entrada no Hot Park — valor R$ 217,00',
        status: 'opcional',
      },
      {
        time: 'Manhã',
        description: 'Day use no Hot Park',
      },
      {
        time: 'Tarde',
        description: 'Day use no Hot Park',
      },
      {
        time: '17:00',
        description: 'Retorno para Caldas Novas',
      },
    ],
    tips: 'Trajes de banho para o Hot Park, protetores, óculos, chapéus, etc.',
    notes: 'Entrada do Hot Park (R$ 217,00) é opcional e não inclusa no pacote. (*Numeração conforme programação oficial.)',
  },
  {
    id: 'dia-9',
    dayLabel: '9º Dia*',
    shortDate: '09/01',
    fullDate: 'Sábado, 09 de Janeiro de 2027',
    title: 'City tour em Brasília e retorno para a Bahia',
    locationTag: 'Caldas Novas · Brasília · Bahia',
    items: [
      {
        time: '07h00',
        description: 'Café da manhã e check-out (descer com as malas)',
        status: 'incluso',
      },
      {
        time: '07h30',
        description: 'Viagem para Brasília',
      },
      {
        time: '12h00',
        description: 'Almoço',
        status: 'nao-incluso',
      },
      {
        time: 'Tarde',
        description: 'City tour em Brasília',
      },
      {
        time: '18h00',
        description: 'Retorno para a Bahia',
      },
    ],
    notes: 'Protetor solar, óculos, chapéus e agasalho para a viagem.',
  },
];
