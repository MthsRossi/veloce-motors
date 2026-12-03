export type VehicleCategory = 'Todos' | 'Supercars' | 'GT Coupé' | 'SUVs de Luxo' | 'Elétricos GT';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  subtitle: string;
  category: Exclude<VehicleCategory, 'Todos'>;
  year: number;
  price: number;
  km: number;
  powerCv: number;
  zeroToHundred: string;
  topSpeed: string;
  engine: string;
  transmission: string;
  drivetrain: string;
  color: string;
  interior: string;
  badges: string[];
  image: string;
  featured?: boolean;
  description: string;
  highlights: string[];
}

export const VEHICLES: Vehicle[] = [
  {
    id: 'veloce-stradale-v12',
    brand: 'Ferrari',
    model: '812 Competizione Tailor Made',
    subtitle: 'V12 Aspirado • Edição Especial Nero Opaco',
    category: 'Supercars',
    year: 2025,
    price: 7850000,
    km: 420,
    powerCv: 830,
    zeroToHundred: '2,85 s',
    topSpeed: '340 km/h',
    engine: '6.5L V12 Aspirado',
    transmission: 'F1 DCT 7 marchas',
    drivetrain: 'Tração Traseira (RWD)',
    color: 'Nero Opaco Carbonio',
    interior: 'Alcantara Nero & Costura Rosso',
    badges: ['Exclusivo', 'Pronta Entrega'],
    image: '/images/hero-supercar.jpg',
    featured: true,
    description:
      'Exemplar único com pacote completo de fibra de carbono exposta, pinças Rosso Corsa e configuração Tailor Made com histórico integral em concessionária oficial.',
    highlights: [
      'Pacote externo e interno em fibra de carbono fosca',
      'Sistema de elevação frontal (Front Lifter)',
      'Bancos Racing em carbono com ajuste ergonômico',
      'PPF Full Body aplicado desde 0 km',
    ],
  },
  {
    id: 'porsche-911-gt3-rs',
    brand: 'Porsche',
    model: '911 GT3 RS Weissach',
    subtitle: 'Aerodinâmica Ativa DRS • Titanium Silver',
    category: 'GT Coupé',
    year: 2025,
    price: 3690000,
    km: 1180,
    powerCv: 525,
    zeroToHundred: '3,2 s',
    topSpeed: '296 km/h',
    engine: '4.0L Boxer 6 Aspirado',
    transmission: 'PDK 7 marchas',
    drivetrain: 'Tração Traseira (RWD)',
    color: 'GT Silver Metallic',
    interior: 'Couro Preto & Race-Tex',
    badges: ['Pacote Weissach', 'Certificado 180 pts'],
    image: '/images/car-gt-coupe.jpg',
    featured: true,
    description:
      'Engenharia de pista homologada para as ruas. Equipado com pacote Weissach, freios cerâmicos PCCB, gaiola em fibra de carbono e rodas forjadas em magnésio.',
    highlights: [
      'Freios Porsche Ceramic Composite Brake (PCCB)',
      'Rodas forjadas de magnésio acetinado',
      'Asa traseira ativa com sistema DRS',
      'Garantia de fábrica Porsche Approved',
    ],
  },
  {
    id: 'aston-dbx-707-stealth',
    brand: 'Aston Martin',
    model: 'DBX707 AMR Edition',
    subtitle: 'SUV de Alta Performance • Blindado Nível III-A',
    category: 'SUVs de Luxo',
    year: 2025,
    price: 3150000,
    km: 2400,
    powerCv: 707,
    zeroToHundred: '3,3 s',
    topSpeed: '310 km/h',
    engine: '4.0L V8 Biturbo',
    transmission: 'Automática 9 marchas',
    drivetrain: 'Tração Integral (AWD)',
    color: 'Satin Jet Black',
    interior: 'Couro Onyx & Bronze Acetinado',
    badges: ['Blindado III-A', '0 km disponível'],
    image: '/images/car-luxury-suv.jpg',
    featured: true,
    description:
      'O equilíbrio absoluto entre presença imponente, conforto executivo e desempenho de superesportivo. Blindagem ultraleve com vidros AGP B33 e acabamento artesanal.',
    highlights: [
      'Blindagem certificada Nível III-A com vidros AGP B33',
      'Sistema de áudio Bowers & Wilkins 1.600W',
      'Rodas forjadas 23" em Bronze Satin',
      'Suspensão pneumática adaptativa com controle ativo de rolagem',
    ],
  },
  {
    id: 'taycan-turbo-gt',
    brand: 'Porsche',
    model: 'Taycan Turbo GT Electric',
    subtitle: 'Hiper-Sedã 100% Elétrico • 1.034 CV Overboost',
    category: 'Elétricos GT',
    year: 2026,
    price: 2290000,
    km: 0,
    powerCv: 1034,
    zeroToHundred: '2,2 s',
    topSpeed: '305 km/h',
    engine: 'Dual Motor 800V + Inversor SiC',
    transmission: '2 velocidades traseira',
    drivetrain: 'Tração Integral (AWD)',
    color: 'Carrara Pearl White & Carbon',
    interior: 'Club Leather Grafite & Carbono',
    badges: ['0 km', '100% Elétrico'],
    image: '/images/car-electric-hyper.jpg',
    featured: true,
    description:
      'Aceleração instantânea e precisão cirúrgica com arquitetura de 800V, suspensão Porsche Active Ride e modo Attack que entrega mais de mil cavalos sob demanda.',
    highlights: [
      'Recarga ultrarrápida 10% a 80% em 18 minutos',
      'Suspensão ativa Porsche Active Ride',
      'Autonomia WLTP de até 555 km',
      'Wallbox residencial de 22 kW incluso na entrega',
    ],
  },
  {
    id: 'amg-gt-63-pro',
    brand: 'Mercedes-AMG',
    model: 'GT 63 S E Performance',
    subtitle: 'Coupé Híbrido Biturbo • F1 Technology',
    category: 'GT Coupé',
    year: 2025,
    price: 2480000,
    km: 1850,
    powerCv: 816,
    zeroToHundred: '2,8 s',
    topSpeed: '320 km/h',
    engine: '4.0L V8 Biturbo + Motor Elétrico',
    transmission: 'AMG Speedshift MCT 9G',
    drivetrain: '4MATIC+ Variável',
    color: 'Hightech Silver Magno',
    interior: 'Nappa Preto & Fibra de Carbono',
    badges: ['Híbrido Plug-in', 'Revisado'],
    image: '/images/car-gt-coupe.jpg',
    description:
      'O cupê mais rápido já produzido em Affalterbach. Tecnologia de bateria derivada da Fórmula 1 combinada ao lendário V8 biturbo montado à mão.',
    highlights: [
      'Eixo traseiro esterçante ativo de série',
      'Sistema Burmester High-End 3D Surround',
      'Escape AMG Performance com válvula variável',
      'Pacote AMG Night Exterior II',
    ],
  },
  {
    id: 'lamborghini-urus-se',
    brand: 'Lamborghini',
    model: 'Urus SE Hybrid Performante',
    subtitle: 'Super SUV Híbrido • Stealth Spec',
    category: 'SUVs de Luxo',
    year: 2026,
    price: 4290000,
    km: 650,
    powerCv: 800,
    zeroToHundred: '3,4 s',
    topSpeed: '312 km/h',
    engine: '4.0L V8 Biturbo + Elétrico',
    transmission: 'Automática 8 marchas',
    drivetrain: 'Tração Integral com Vetorização',
    color: 'Nero Nemesis Matte',
    interior: 'Alcantara Nero Ade & Detalhes Ouro',
    badges: ['Sob Encomenda / Pronta', 'Exclusivo'],
    image: '/images/car-luxury-suv.jpg',
    description:
      'O primeiro Super SUV híbrido plug-in de Sant’Agata Bolognese. 800 cavalos combinados, 11 modos de condução e estética Stealth Matte.',
    highlights: [
      'Acabamento Nero Nemesis Matte de fábrica',
      'Escape Akrapovič em titânio original',
      'Rodas Galanthus 23" em bronze forjado',
      'Pacote ADAS completo com visão noturna',
    ],
  },
];

export const formatBRL = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
};
