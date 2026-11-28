export type SpaceType = 'arbol' | 'balcon' | 'fachada' | 'vitrina';

export type LightColor = 'Blanco cálido' | 'Blanco frío' | 'Multicolor';

export type InstallationOption =
  | 'Yo lo cuelgo'
  | 'Con instalación'
  | 'Instalación y guardado';

export interface CalculatorInput {
  space: SpaceType;
  /** Height in meters (0.5 - 3.0) when space === 'arbol', or linear meters when space is balcon/fachada/vitrina */
  measure: number;
  color: LightColor;
  installation: InstallationOption;
}

export interface CalculatorResult {
  space: SpaceType;
  spaceLabel: string;
  measure: number;
  isTree: boolean;
  /** Only for Árbol: round(altura * 330) */
  lightsCount: number | null;
  /** Only for Balcón/Fachada/Vitrina: metros * 1.15 */
  metersWithSlack: number | null;
  /** Series of 10m / 100 lights */
  seriesCount: number;
  color: LightColor;
  installation: InstallationOption;
  basePrice: number;
  installationPrice: number;
  storagePrice: number;
  totalPrice: number;
  summaryLabel: string;
}

export const SPACE_META: Record<
  SpaceType,
  {
    id: SpaceType;
    label: string;
    shortLabel: string;
    unitLabel: string;
    min: number;
    max: number;
    step: number;
    defaultMeasure: number;
    baseDescription: string;
    startingPrice: number;
    outdoorSafe: boolean;
  }
> = {
  arbol: {
    id: 'arbol',
    label: 'Árbol',
    shortLabel: 'Árbol',
    unitLabel: 'Altura del árbol (m)',
    min: 0.5,
    max: 3.0,
    step: 0.1,
    defaultMeasure: 1.8,
    baseDescription: '$159.000 hasta 1,5 m (+$30.000 por cada 0,5 m adicional)',
    startingPrice: 159000,
    outdoorSafe: false,
  },
  balcon: {
    id: 'balcon',
    label: 'Balcón o ventana',
    shortLabel: 'Balcón o ventana',
    unitLabel: 'Metros a decorar (m)',
    min: 1,
    max: 25,
    step: 0.5,
    defaultMeasure: 5,
    baseDescription: '$119.000 hasta 5 m (+$20.000 por metro adicional)',
    startingPrice: 119000,
    outdoorSafe: true,
  },
  fachada: {
    id: 'fachada',
    label: 'Fachada',
    shortLabel: 'Fachada',
    unitLabel: 'Metros a decorar (m)',
    min: 5,
    max: 60,
    step: 1,
    defaultMeasure: 20,
    baseDescription: '$299.000 hasta 20 m (+$12.000 por metro adicional)',
    startingPrice: 299000,
    outdoorSafe: true,
  },
  vitrina: {
    id: 'vitrina',
    label: 'Vitrina',
    shortLabel: 'Vitrina',
    unitLabel: 'Metros a decorar (m)',
    min: 1,
    max: 25,
    step: 0.5,
    defaultMeasure: 5,
    baseDescription: '$189.000 hasta 5 m (+$25.000 por metro adicional)',
    startingPrice: 189000,
    outdoorSafe: true,
  },
};

export const LIGHT_COLORS: LightColor[] = [
  'Blanco cálido',
  'Blanco frío',
  'Multicolor',
];

export const INSTALLATION_OPTIONS: {
  value: InstallationOption;
  label: string;
  extraText: string;
  price: number;
}[] = [
  {
    value: 'Yo lo cuelgo',
    label: 'Yo lo cuelgo',
    extraText: 'Incluido · con guía y rotulado',
    price: 0,
  },
  {
    value: 'Con instalación',
    label: 'Con instalación',
    extraText: '+$80.000 en Bogotá',
    price: 80000,
  },
  {
    value: 'Instalación y guardado',
    label: 'Instalación y guardado',
    extraText: '+$130.000 (instalación + enero)',
    price: 130000,
  },
];

export const INSTALLATION_PRICE = 80000;
export const STORAGE_PRICE = 50000;

export function formatCOP(value: number): string {
  const rounded = Math.round(value);
  return '$' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatNumberCO(value: number, decimals = 1): string {
  const rounded = Number(value.toFixed(decimals));
  return rounded.toString().replace('.', ',');
}

export function clampMeasure(space: SpaceType, raw: number): number {
  const meta = SPACE_META[space];
  if (!Number.isFinite(raw)) return meta.defaultMeasure;
  return Math.min(meta.max, Math.max(meta.min, Number(raw.toFixed(2))));
}

export function calculateKit(input: CalculatorInput): CalculatorResult {
  const meta = SPACE_META[input.space];
  const measure = clampMeasure(input.space, input.measure);

  let lightsCount: number | null = null;
  let metersWithSlack: number | null = null;
  let seriesCount = 1;
  let basePrice = meta.startingPrice;

  if (input.space === 'arbol') {
    lightsCount = Math.round(measure * 330);
    seriesCount = Math.max(1, Math.ceil(lightsCount / 100));
    const extraHalfMeters =
      measure > 1.5
        ? Math.ceil(Number(((measure - 1.5) / 0.5).toFixed(4)))
        : 0;
    basePrice = 159000 + extraHalfMeters * 30000;
  } else {
    metersWithSlack = Number((measure * 1.15).toFixed(2));
    seriesCount = Math.max(
      1,
      Math.ceil(Number((metersWithSlack / 10).toFixed(4))),
    );

    if (input.space === 'balcon') {
      const extraMeters =
        measure > 5 ? Math.ceil(Number((measure - 5).toFixed(4))) : 0;
      basePrice = 119000 + extraMeters * 20000;
    } else if (input.space === 'fachada') {
      const extraMeters =
        measure > 20 ? Math.ceil(Number((measure - 20).toFixed(4))) : 0;
      basePrice = 299000 + extraMeters * 12000;
    } else {
      const extraMeters =
        measure > 5 ? Math.ceil(Number((measure - 5).toFixed(4))) : 0;
      basePrice = 189000 + extraMeters * 25000;
    }
  }

  const hasInstallation =
    input.installation === 'Con instalación' ||
    input.installation === 'Instalación y guardado';
  const hasStorage = input.installation === 'Instalación y guardado';

  const installationPrice = hasInstallation ? INSTALLATION_PRICE : 0;
  const storagePrice = hasStorage ? STORAGE_PRICE : 0;
  const totalPrice = basePrice + installationPrice + storagePrice;

  const measureText =
    input.space === 'arbol'
      ? `${formatNumberCO(measure)} m de altura (${lightsCount} luces, ${seriesCount} ${seriesCount === 1 ? 'serie' : 'series'})`
      : `${formatNumberCO(measure)} m (${formatNumberCO(metersWithSlack ?? 0)} m con holgura, ${seriesCount} ${seriesCount === 1 ? 'serie' : 'series'} de 10 m)`;

  const summaryLabel = `Kit a la medida · ${meta.label} · ${measureText} · ${input.color} · ${formatCOP(totalPrice)}`;

  return {
    space: input.space,
    spaceLabel: meta.label,
    measure,
    isTree: input.space === 'arbol',
    lightsCount,
    metersWithSlack,
    seriesCount,
    color: input.color,
    installation: input.installation,
    basePrice,
    installationPrice,
    storagePrice,
    totalPrice,
    summaryLabel,
  };
}

export interface CatalogItem {
  id: string;
  category: 'clasico' | 'medida';
  name: string;
  subtitle: string;
  price: number;
  pricePrefix?: string;
  features: string[];
  defaultInstallation: InstallationOption;
  space?: SpaceType;
}

export const CATALOG_CLASSIC: CatalogItem[] = [
  {
    id: 'clasico-basico',
    category: 'clasico',
    name: 'Kit Clásico Básico',
    subtitle: 'Serie LED 10 m · 100 luces',
    price: 59900,
    features: [
      '1 serie LED de 10 m (100 luces)',
      '8 modos de iluminación',
      'Control y temporizador integrado',
      'Probada y rotulada antes del envío',
    ],
    defaultInstallation: 'Yo lo cuelgo',
  },
  {
    id: 'clasico-completo',
    category: 'clasico',
    name: 'Kit Clásico Completo',
    subtitle: 'Con extensión y ganchos',
    price: 79900,
    features: [
      'Serie LED de 10 m (100 luces, 8 modos)',
      'Control, temporizador y extensión de 3 m',
      'Set de ganchos para colgar sin dañar',
      'Guía rápida de montaje paso a paso',
    ],
    defaultInstallation: 'Yo lo cuelgo',
  },
  {
    id: 'clasico-premium',
    category: 'clasico',
    name: 'Kit Clásico Premium',
    subtitle: 'Con instalación en Bogotá',
    price: 159900,
    features: [
      'Todo el paquete Completo (serie + extensión + ganchos)',
      'Instalación profesional agendada en Bogotá',
      'Revisión de conexiones y prueba en sitio',
      'Respaldo de reemplazo en temporada',
    ],
    defaultInstallation: 'Con instalación',
  },
];

export const CATALOG_CUSTOM: CatalogItem[] = [
  {
    id: 'medida-arbol',
    category: 'medida',
    name: 'Kit Árbol a la medida',
    subtitle: 'Interior · altura de 0,5 m a 3 m',
    price: 159000,
    pricePrefix: 'Desde',
    features: [
      'Cálculo exacto (330 luces por metro)',
      'Tramos enumerados de punta a base',
      'Blanco cálido, frío o multicolor',
    ],
    defaultInstallation: 'Yo lo cuelgo',
    space: 'arbol',
  },
  {
    id: 'medida-balcon',
    category: 'medida',
    name: 'Kit Balcón y ventana',
    subtitle: 'Exterior · barandas y marcos',
    price: 119000,
    pricePrefix: 'Desde',
    features: [
      '+15% de holgura para esquinas y amarres',
      'Apto para lluvia y sereno de Bogotá',
      'Sujetadores discretos sin perforar',
    ],
    defaultInstallation: 'Yo lo cuelgo',
    space: 'balcon',
  },
  {
    id: 'medida-fachada',
    category: 'medida',
    name: 'Kit Fachada',
    subtitle: 'Exterior · casas y conjuntos',
    price: 299000,
    pricePrefix: 'Desde',
    features: [
      'Cobertura base de hasta 20 metros',
      'Tramos independientes de fácil relevo',
      'Opción con instalación y guardado en enero',
    ],
    defaultInstallation: 'Con instalación',
    space: 'fachada',
  },
  {
    id: 'medida-vitrina',
    category: 'medida',
    name: 'Kit Vitrina',
    subtitle: 'Comercios · marcos y exhibidores',
    price: 189000,
    pricePrefix: 'Desde',
    features: [
      'Temporizador automático de encendido diario',
      'Acabado limpio sin cables colgando',
      'Pensado para atraer clientes en diciembre',
    ],
    defaultInstallation: 'Yo lo cuelgo',
    space: 'vitrina',
  },
];

export const BOGOTA_LOCALIDADES: string[] = [
  'Usaquén',
  'Chapinero',
  'Santa Fe',
  'San Cristóbal',
  'Usme',
  'Tunjuelito',
  'Bosa',
  'Kennedy',
  'Fontibón',
  'Engativá',
  'Suba',
  'Barrios Unidos',
  'Teusaquillo',
  'Los Mártires',
  'Antonio Nariño',
  'Puente Aranda',
  'La Candelaria',
  'Rafael Uribe Uribe',
  'Ciudad Bolívar',
  'Sumapaz',
  'Fuera de Bogotá',
];
