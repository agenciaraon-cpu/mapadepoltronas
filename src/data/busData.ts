export type TripLeg = 'ida' | 'volta';
export type DeckType = 'superior' | 'inferior';
export type SeatPosition = 'Janela' | 'Corredor' | 'Individual';

export interface SeatRecord {
  number: number;
  label: string;
  deck: DeckType;
  category: 'Semileito' | 'Leito';
  position: SeatPosition;
  ida: string | null;
  volta: string | null;
  changed: boolean;
}

export interface PassengerChange {
  passenger: string;
  idaText: string;
  voltaText: string;
  idaSeats: number[];
  voltaSeats: number[];
  type: 'troca' | 'novo';
}

export const TRIP_INFO = {
  brand: 'Dinho Tour',
  title: 'Posse de Lula + Caldas Novas e Hot Park',
  subtitle: 'Mapa de Poltronas — Ida e Volta',
};

const IDA_PASSENGERS: Record<number, string> = {
  // Andar de cima — Semileito
  1: 'Ilse',
  2: 'Andrade',
  3: 'Benjamim',
  4: 'Jacilma',
  7: 'Cris',
  8: 'Celinha',
  9: 'Angelo',
  15: 'Iraildes',
  17: 'Vilani',
  19: 'Jaqueline',
  20: 'Danila',
  21: 'Marcia',
  22: 'Sandoval',
  // Andar de baixo — Leito
  49: 'Valmir',
  50: 'Margareth',
  51: 'Gracieny',
  52: 'Sarah',
  53: 'Enzo',
  54: 'Sonia',
  55: 'Alvaro',
  56: 'Fausto',
  57: 'Cristiany',
  58: 'Amanda',
  59: 'Felipe',
  60: 'Sayonara',
};

const VOLTA_PASSENGERS: Record<number, string> = {
  // Andar de cima — Semileito
  1: 'Ilse',
  2: 'Andrade',
  3: 'Benjamim',
  4: 'Jacilma',
  5: 'Amanda',
  6: 'Felipe',
  7: 'Cris',
  8: 'Celinha',
  9: 'Angelo',
  11: 'Iraildes',
  13: 'Cris',
  14: 'Celinha',
  17: 'Vilani',
  19: 'Jaqueline',
  20: 'Danila',
  21: 'Marcia',
  22: 'Sandoval',
  31: 'Natali',
  32: 'Dinho',
  // Andar de baixo — Leito
  49: 'Valmir',
  50: 'Margareth',
  51: 'Dra. Michele',
  52: 'Sarah',
  53: 'Enzo',
  54: 'Sonia',
  55: 'Graciely',
  56: 'Sayonara',
  57: 'Cristiany',
  58: 'Alvaro',
  59: 'Fausto',
  60: 'Amanda/Felipe',
};

// Exact left & right seat pairs from the original layout image (Upper Deck)
export const UPPER_LEFT_ROWS: [number, number][] = [
  [1, 2],
  [5, 6],
  [9, 10],
  [13, 14],
  [15, 16],
  [17, 18],
  [21, 22],
  [25, 26],
  [29, 30],
  [33, 34],
  [37, 38],
  [41, 42],
  [45, 46],
  [47, 48],
];

// Right bank above stairs (aisle | window)
export const UPPER_RIGHT_TOP_ROWS: [number, number][] = [
  [4, 3],
  [8, 7],
  [12, 11],
];

// Right bank below DVD/Video + Geladeira (aisle | window)
export const UPPER_RIGHT_BOTTOM_ROWS: [number, number][] = [
  [20, 19],
  [24, 23],
  [28, 27],
  [32, 31],
  [36, 35],
  [40, 39],
  [44, 43],
];

// Lower deck 2+1 layout rows: [leftWindow, leftAisle, rightSingle]
export const LOWER_SEAT_ROWS: [number, number, number][] = [
  [49, 50, 51],
  [52, 53, 54],
  [55, 56, 57],
  [58, 59, 60],
];

const WINDOW_SEATS = new Set<number>([
  ...UPPER_LEFT_ROWS.map(([l]) => l),
  ...UPPER_RIGHT_TOP_ROWS.map(([, r]) => r),
  ...UPPER_RIGHT_BOTTOM_ROWS.map(([, r]) => r),
  49,
  52,
  55,
  58,
]);

const SINGLE_SEATS = new Set<number>([51, 54, 57, 60]);

export function formatSeatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}

export function getSeatPosition(num: number): SeatPosition {
  if (SINGLE_SEATS.has(num)) return 'Individual';
  if (WINDOW_SEATS.has(num)) return 'Janela';
  return 'Corredor';
}

export const ALL_SEATS: SeatRecord[] = Array.from({ length: 60 }, (_, idx) => {
  const number = idx + 1;
  const deck: DeckType = number <= 48 ? 'superior' : 'inferior';
  const ida = IDA_PASSENGERS[number] ?? null;
  const volta = VOLTA_PASSENGERS[number] ?? null;
  return {
    number,
    label: formatSeatNumber(number),
    deck,
    category: deck === 'superior' ? 'Semileito' : 'Leito',
    position: getSeatPosition(number),
    ida,
    volta,
    changed: ida !== volta,
  };
});

export const SEAT_MAP: Record<number, SeatRecord> = ALL_SEATS.reduce(
  (acc, seat) => {
    acc[seat.number] = seat;
    return acc;
  },
  {} as Record<number, SeatRecord>
);

export const PASSENGER_CHANGES: PassengerChange[] = [
  {
    passenger: 'Amanda',
    idaText: '58',
    voltaText: '05 e 60',
    idaSeats: [58],
    voltaSeats: [5, 60],
    type: 'troca',
  },
  {
    passenger: 'Felipe',
    idaText: '59',
    voltaText: '06 e 60',
    idaSeats: [59],
    voltaSeats: [6, 60],
    type: 'troca',
  },
  {
    passenger: 'Iraildes',
    idaText: '15',
    voltaText: '11',
    idaSeats: [15],
    voltaSeats: [11],
    type: 'troca',
  },
  {
    passenger: 'Alvaro',
    idaText: '55',
    voltaText: '58',
    idaSeats: [55],
    voltaSeats: [58],
    type: 'troca',
  },
  {
    passenger: 'Fausto',
    idaText: '56',
    voltaText: '59',
    idaSeats: [56],
    voltaSeats: [59],
    type: 'troca',
  },
  {
    passenger: 'Sayonara',
    idaText: '60',
    voltaText: '56',
    idaSeats: [60],
    voltaSeats: [56],
    type: 'troca',
  },
  {
    passenger: 'Cris',
    idaText: '07',
    voltaText: '07 e 13',
    idaSeats: [7],
    voltaSeats: [7, 13],
    type: 'troca',
  },
  {
    passenger: 'Celinha',
    idaText: '08',
    voltaText: '08 e 14',
    idaSeats: [8],
    voltaSeats: [8, 14],
    type: 'troca',
  },
  {
    passenger: 'Gracieny / Graciely',
    idaText: '51',
    voltaText: '55',
    idaSeats: [51],
    voltaSeats: [55],
    type: 'troca',
  },
  {
    passenger: 'Natali',
    idaText: '—',
    voltaText: '31',
    idaSeats: [],
    voltaSeats: [31],
    type: 'novo',
  },
  {
    passenger: 'Dinho',
    idaText: '—',
    voltaText: '32',
    idaSeats: [],
    voltaSeats: [32],
    type: 'novo',
  },
  {
    passenger: 'Dra. Michele',
    idaText: '—',
    voltaText: '51',
    idaSeats: [],
    voltaSeats: [51],
    type: 'novo',
  },
];

export const BUS_AMENITIES = [
  'Ar-condicionado',
  'Sala VIP com sofá e mesa de jogos',
  'DVD / Vídeo nos dois ambientes',
  'Tomada 110V nos dois ambientes',
  'Banheiros (WC) nos dois andares',
  'Geladeira / Frigobar nos dois andares',
  'Água mineral e cafeteira',
  'Poltronas executivas com descanso para pernas',
  'Microfone e som individual',
];

export const BUS_OPTIONAL_AMENITIES = [
  'Mantas e travesseiros',
  'Wi-Fi (internet sem fio)',
  'Tomadas USB nas poltronas',
  'Vídeo turismo',
];

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function seatMatchesQuery(seat: SeatRecord, query: string): boolean {
  const normalized = normalizeText(query);
  if (!normalized) return true;

  const numMatch =
    seat.label.includes(normalized) ||
    String(seat.number) === normalized ||
    (normalized.replace(/^0+/, '') === String(seat.number) && /^\d+$/.test(normalized));

  const idaMatch = seat.ida ? normalizeText(seat.ida).includes(normalized) : false;
  const voltaMatch = seat.volta ? normalizeText(seat.volta).includes(normalized) : false;

  return numMatch || idaMatch || voltaMatch;
}
