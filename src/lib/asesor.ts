import {
  calculateKit,
  formatCOP,
  formatNumberCO,
  type InstallationOption,
  type LightColor,
  type SpaceType,
} from './calculator';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AsesorReplyResult {
  reply: string;
  isBasicMode: boolean;
}

export interface KitRecommendation {
  kitLabel: string;
  installation?: InstallationOption;
}

const KIT_LABELS = {
  clasicoBasico: 'Kit Clásico Básico ($59.900)',
  clasicoCompleto: 'Kit Clásico Completo ($79.900)',
  clasicoPremium: 'Kit Clásico Premium ($159.900)',
  arbol: 'Kit Árbol a la medida (desde $159.000)',
  balcon: 'Kit Balcón y ventana a la medida (desde $119.000)',
  fachada: 'Kit Fachada a la medida (desde $299.000)',
  vitrina: 'Kit Vitrina a la medida (desde $189.000)',
} as const;

const MAX_API_MESSAGES = 20;
const MAX_API_CONTENT_LENGTH = 500;

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function detectSpace(normalized: string): SpaceType | null {
  if (/\b(arbol|arbolito|pino)\b/.test(normalized)) return 'arbol';
  if (/\b(balcon|ventana|terraza|baranda)\b/.test(normalized)) return 'balcon';
  if (/\b(fachada|frente|casa|conjunto|edificio)\b/.test(normalized))
    return 'fachada';
  if (/\b(vitrina|local|tienda|negocio|escaparate)\b/.test(normalized))
    return 'vitrina';
  return null;
}

function extractMeasure(normalized: string): number | null {
  const match = normalized.match(/(\d+(?:[.,]\d+)?)/);
  if (!match) return null;
  const parsed = Number.parseFloat(match[1].replace(',', '.'));
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

function detectColor(normalized: string): LightColor {
  if (/\b(frio|fria|blanco frio)\b/.test(normalized)) return 'Blanco frío';
  if (/\b(multi|multicolor|colores)\b/.test(normalized)) return 'Multicolor';
  return 'Blanco cálido';
}

function detectInstallation(normalized: string): InstallationOption {
  const wantsStorage = /\b(guardado|guardar|enero|bodega|recoger)\b/.test(
    normalized,
  );
  const wantsInstall = /\b(instalacion|instalar|instalen|colgar|cuelguen|montaje)\b/.test(
    normalized,
  );

  if (wantsStorage && wantsInstall) return 'Instalación y guardado';
  if (wantsStorage) return 'Instalación y guardado';
  if (wantsInstall) return 'Con instalación';
  return 'Yo lo cuelgo';
}

export function buildRuleReply(mensajes: ChatMessage[]): string {
  const lastUser = [...mensajes].reverse().find((m) => m.role === 'user');
  if (!lastUser || !lastUser.content.trim()) {
    return '¡Hola! Soy el Asesor Arma tu kit de titila. Cuéntame qué espacio quieres iluminar (árbol, balcón, fachada o vitrina) y cuántos metros mide, y te calculo el kit al instante.';
  }

  const normalized = normalizeText(lastUser.content);
  const space = detectSpace(normalized);
  const measure = extractMeasure(normalized);

  // Rule 1: Space + Number -> calculate using the exact calculator formulas
  if (space && measure !== null) {
    const color = detectColor(normalized);
    const installation = detectInstallation(normalized);
    const result = calculateKit({
      space,
      measure,
      color,
      installation,
    });

    if (result.isTree) {
      const clampedNote =
        measure !== result.measure
          ? ` (ajustado al rango de 0,5 m a 3 m de nuestro calculador)`
          : '';
      return [
        `Para un **árbol de ${formatNumberCO(result.measure)} m**${clampedNote}, te recomendamos:`,
        `• **${result.lightsCount} luces LED** (${result.seriesCount} ${result.seriesCount === 1 ? 'serie' : 'series'} de 100 luces) en tono **${result.color}**.`,
        `• Modalidad: **${result.installation}**.`,
        `• **Precio estimado: ${formatCOP(result.totalPrice)}** (kit base ${formatCOP(result.basePrice)}${result.installationPrice > 0 ? ` + instalación ${formatCOP(result.installationPrice)}` : ''}${result.storagePrice > 0 ? ` + guardado ${formatCOP(result.storagePrice)}` : ''}).`,
        `Puedes ajustarlo en la calculadora Arma tu kit o reservarlo abajo en el formulario.`,
      ].join('\n');
    }

    return [
      `Para una **${result.spaceLabel.toLowerCase()} de ${formatNumberCO(result.measure)} m**, calculamos:`,
      `• **${formatNumberCO(result.metersWithSlack ?? 0)} m con holgura (+15%)** → **${result.seriesCount} ${result.seriesCount === 1 ? 'serie' : 'series'} de 10 m** en tono **${result.color}**.`,
      `• Modalidad: **${result.installation}**.`,
      `• **Precio estimado: ${formatCOP(result.totalPrice)}** (kit base ${formatCOP(result.basePrice)}${result.installationPrice > 0 ? ` + instalación ${formatCOP(result.installationPrice)}` : ''}${result.storagePrice > 0 ? ` + guardado ${formatCOP(result.storagePrice)}` : ''}).`,
      `Recuerda que los kits de balcón, fachada y vitrina sí son aptos para exterior en Bogotá.`,
    ].join('\n');
  }

  // Space mentioned without number
  if (space && measure === null) {
    if (space === 'arbol') {
      return 'Para calcular tu kit de **árbol** (desde $159.000 hasta 1,5 m), dime la altura en metros entre 0,5 m y 3 m. Por ejemplo: "Árbol de 2 m".';
    }
    if (space === 'balcon') {
      return 'Para calcular tu kit de **balcón o ventana** (desde $119.000 hasta 5 m), cuéntame cuántos metros lineales vas a decorar. Por ejemplo: "Balcón de 7 m".';
    }
    if (space === 'fachada') {
      return 'Para calcular tu kit de **fachada** (desde $299.000 hasta 20 m), dime cuántos metros tiene el frente. Por ejemplo: "Fachada de 24 m con instalación".';
    }
    return 'Para calcular tu kit de **vitrina** (desde $189.000 hasta 5 m), cuéntame cuántos metros tiene el marco o exhibidor. Por ejemplo: "Vitrina de 6 m".';
  }

  // Rule 2: Guarantee / broken section / outdoor / buying FAQ
  if (/\b(garantia|apaga|apago|daña|dana|tramo|falla|reemplazo)\b/.test(normalized)) {
    return 'Cada tramo de nuestros kits es independiente: si una sección se apaga durante diciembre, la reemplazamos en temporada para que no tengas que botar ni desenredar toda la serie.';
  }

  if (/\b(exterior|lluvia|agua|intemperie|adentro|interior)\b/.test(normalized)) {
    return 'Los kits para **fachada, balcón/ventana y vitrina** están diseñados para exterior en Bogotá. El **kit de árbol** es exclusivamente para interior.';
  }

  if (/\b(comprar|pago|pagar|prototipo|real|venta|reservar|reserva)\b/.test(normalized)) {
    return 'Este es un **prototipo académico (PMV)** de Marketing Analytics en la Universidad Central para medir interés en Bogotá. Aún no procesamos pagos en línea, pero puedes dejar tu reserva en el formulario para apartar tu kit simulado.';
  }

  // Rule 3: Installation & storage
  if (/\b(instalacion|instalar|colgar|guardado|guardar|enero|desmonte)\b/.test(normalized)) {
    return [
      'En Bogotá ofrecemos dos servicios opcionales:',
      '• **Instalación profesional:** +$80.000 (agendada en tu localidad).',
      '• **Guardado organizado en enero:** +$50.000 (desmontamos, probamos y guardamos tu kit rotulado para el próximo diciembre).',
      'Si prefieres hacerlo por tu cuenta, todos los kits incluyen guía y tramos rotulados para colgar sin enredos.',
    ].join('\n');
  }

  // Rule 4: Prices / catalog
  if (/\b(precio|precios|cuanto|cuesta|vale|costo|catalogo|clasico|basico|completo|premium|barato|economico)\b/.test(normalized)) {
    return [
      'Estos son nuestros precios de referencia en Bogotá:',
      '• **Kit Clásico** (serie LED 10 m, 100 luces, 8 modos, control y temporizador): Básico **$59.900**, Completo (con extensión y ganchos) **$79.900**, Premium (con instalación) **$159.900**.',
      '• **Kits a la medida:** Árbol desde **$159.000**, Balcón y ventana desde **$119.000**, Vitrina desde **$189.000**, Fachada desde **$299.000**.',
      '• **Adicionales:** Instalación **+$80.000** · Guardado en enero **+$50.000**.',
    ].join('\n');
  }

  return 'Puedo calcular tu kit exacto si me dices el espacio y la medida (por ejemplo: "Árbol de 2 m con instalación" o "Balcón de 6 m"). También puedo contarte sobre precios del Kit Clásico, instalación en Bogotá, guardado en enero o garantía por tramos.';
}

function detectInstallationMention(normalized: string): InstallationOption | undefined {
  if (
    /\bmodalidad:\s*\*?\*?instalacion y guardado\b/.test(normalized) ||
    /\binstalacion y guardado\b/.test(normalized) ||
    (/\bcon instalacion\b/.test(normalized) && /\bguardado\b/.test(normalized))
  ) {
    return 'Instalación y guardado';
  }

  if (
    /\bmodalidad:\s*\*?\*?con instalacion\b/.test(normalized) ||
    /\bcon instalacion\b/.test(normalized) ||
    /\bincluye instalacion\b/.test(normalized)
  ) {
    return 'Con instalación';
  }

  if (
    /\bmodalidad:\s*\*?\*?yo lo cuelgo\b/.test(normalized) ||
    /\byo lo cuelgo\b/.test(normalized) ||
    /\bsin instalacion\b/.test(normalized) ||
    /\blo cuelgas tu\b/.test(normalized)
  ) {
    return 'Yo lo cuelgo';
  }

  return undefined;
}

function matchRecommendedKitLabels(normalized: string): string[] {
  const matches: string[] = [];

  if (
    /\bkit\s+clasico\s+basico\b/.test(normalized) ||
    (/\bclasico\b/.test(normalized) && /\bbasico\b/.test(normalized)) ||
    /\$59\.?900\b/.test(normalized)
  ) {
    matches.push(KIT_LABELS.clasicoBasico);
  }

  if (
    /\bkit\s+clasico\s+completo\b/.test(normalized) ||
    (/\bclasico\b/.test(normalized) && /\bcompleto\b/.test(normalized)) ||
    /\$79\.?900\b/.test(normalized)
  ) {
    matches.push(KIT_LABELS.clasicoCompleto);
  }

  if (
    /\bkit\s+clasico\s+premium\b/.test(normalized) ||
    (/\bclasico\b/.test(normalized) && /\bpremium\b/.test(normalized)) ||
    /\$159\.?900\b/.test(normalized)
  ) {
    matches.push(KIT_LABELS.clasicoPremium);
  }

  if (
    /\bkit\s+(?:de\s+)?arbol\b/.test(normalized) ||
    /\bpara\s+un\s+arbol\b/.test(normalized) ||
    /\barbol\s+de\s+\d/.test(normalized)
  ) {
    matches.push(KIT_LABELS.arbol);
  }

  if (
    /\bkit\s+(?:de\s+)?balcon\b/.test(normalized) ||
    /\bpara\s+(?:un|una)\s+balcon\b/.test(normalized) ||
    /\b(?:balcon|ventana)(?:\s+o\s+ventana)?\s+de\s+\d/.test(normalized)
  ) {
    matches.push(KIT_LABELS.balcon);
  }

  if (
    /\bkit\s+(?:de\s+)?fachada\b/.test(normalized) ||
    /\bpara\s+(?:un|una)\s+fachada\b/.test(normalized) ||
    /\bfachada\s+de\s+\d/.test(normalized)
  ) {
    matches.push(KIT_LABELS.fachada);
  }

  if (
    /\bkit\s+(?:de\s+)?vitrina\b/.test(normalized) ||
    /\bpara\s+(?:un|una)\s+vitrina\b/.test(normalized) ||
    /\bvitrina\s+de\s+\d/.test(normalized)
  ) {
    matches.push(KIT_LABELS.vitrina);
  }

  return matches;
}

/**
 * Detecta si un mensaje del asistente recomienda un kit concreto de Titila y deduce la modalidad de instalación.
 */
export function extractKitRecommendation(
  text: string,
): KitRecommendation | null {
  const clean = text.replace(/\*\*/g, '').trim();
  if (!clean) return null;

  const normalized = normalizeText(clean);

  // Evitar falsos positivos con saludo inicial, solicitud de medidas o listados generales de catálogo
  if (
    normalized.includes('soy el asesor arma tu kit') ||
    normalized.includes('para calcular tu kit de') ||
    normalized.includes('precios de referencia') ||
    normalized.includes('ofrecemos dos servicios opcionales')
  ) {
    return null;
  }

  const uniquePrices = new Set(normalized.match(/\$\s*\d{2,3}(?:\.\d{3})+/g) ?? []);
  if (uniquePrices.size >= 3 && !normalized.includes('precio estimado')) {
    return null;
  }

  const hasConcretePrice = /\$\s*\d{2,3}(?:\.\d{3})+/.test(normalized);
  const hasRecommendationSignal =
    /\b(te recomendamos|te recomiendo|recomendamos|recomendado|precio estimado|calculamos|tu mejor opcion|ideal para|incluye instalacion)\b/.test(
      normalized,
    );

  if (!hasConcretePrice && !hasRecommendationSignal) {
    return null;
  }

  const isQuestion =
    clean.includes('?') ||
    /\bcual\s+(?:prefieres|eliges|te\s+(?:gusta|interesa|conviene))\b/.test(
      normalized,
    );

  // Si es una pregunta comparativa entre múltiples kits o precios sin recomendación explícita, no disparar botón
  if (
    !hasRecommendationSignal &&
    (/\bo\s+(?:el\s+)?kit\b/.test(normalized) ||
      (uniquePrices.size >= 2 && isQuestion))
  ) {
    return null;
  }

  const matchedKits = matchRecommendedKitLabels(normalized);
  if (matchedKits.length === 0) return null;
  if (matchedKits.length >= 2 && !hasRecommendationSignal) {
    return null;
  }

  const kitLabel = matchedKits[0];

  const installation =
    detectInstallationMention(normalized) ??
    (kitLabel === KIT_LABELS.clasicoPremium ? 'Con instalación' : undefined);

  return installation ? { kitLabel, installation } : { kitLabel };
}

/**
 * Consulta `/api/chat` con respaldo automático al motor de reglas local si falla o no hay mensajes de usuario.
 */
export async function getReplyWithMode(
  mensajes: ChatMessage[],
): Promise<AsesorReplyResult> {
  const payloadMessages = mensajes
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, MAX_API_CONTENT_LENGTH),
    }))
    .filter((m) => m.content.length > 0)
    .slice(-MAX_API_MESSAGES);

  const hasUserMessage = payloadMessages.some((m) => m.role === 'user');
  if (!hasUserMessage) {
    return {
      reply: buildRuleReply(mensajes),
      isBasicMode: true,
    };
  }

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: payloadMessages }),
    });

    if (!response.ok) {
      return {
        reply: buildRuleReply(mensajes),
        isBasicMode: true,
      };
    }

    const data = (await response.json()) as { reply?: unknown };
    if (typeof data?.reply === 'string' && data.reply.trim().length > 0) {
      return {
        reply: data.reply.trim(),
        isBasicMode: false,
      };
    }
  } catch {
    // Respaldo automático al motor de reglas local
  }

  return {
    reply: buildRuleReply(mensajes),
    isBasicMode: true,
  };
}

/**
 * Obtiene la respuesta del asesor; en modo respaldo antepone el aviso de modo básico.
 */
export async function getReply(mensajes: ChatMessage[]): Promise<string> {
  const { reply, isBasicMode } = await getReplyWithMode(mensajes);
  if (isBasicMode) {
    return `Estoy en modo básico.\n\n${reply}`;
  }
  return reply;
}
