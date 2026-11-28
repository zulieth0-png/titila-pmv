import { Check, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  calculateKit,
  formatCOP,
  formatNumberCO,
  INSTALLATION_OPTIONS,
  LIGHT_COLORS,
  SPACE_META,
  type CalculatorResult,
  type InstallationOption,
  type LightColor,
  type SpaceType,
} from '../lib/calculator';

interface KitCalculatorProps {
  onReserveKit: (result: CalculatorResult) => void;
}

const SPACE_ORDER: SpaceType[] = ['arbol', 'balcon', 'fachada', 'vitrina'];

const COLOR_SWATCHES: Record<LightColor, string> = {
  'Blanco cálido': 'bg-[#F5D06B]',
  'Blanco frío': 'bg-[#E5F2FF]',
  Multicolor: 'bg-gradient-to-r from-[#7A1F2B] via-[#C9A227] to-[#2F7D5B]',
};

export function KitCalculator({ onReserveKit }: KitCalculatorProps) {
  const [space, setSpace] = useState<SpaceType>('arbol');
  const [measure, setMeasure] = useState<number>(SPACE_META.arbol.defaultMeasure);
  const [color, setColor] = useState<LightColor>('Blanco cálido');
  const [installation, setInstallation] =
    useState<InstallationOption>('Yo lo cuelgo');

  const meta = SPACE_META[space];

  const result = useMemo(
    () => calculateKit({ space, measure, color, installation }),
    [space, measure, color, installation],
  );

  const handleSpaceChange = (nextSpace: SpaceType) => {
    setSpace(nextSpace);
    setMeasure(SPACE_META[nextSpace].defaultMeasure);
  };

  return (
    <section
      id="arma-tu-kit"
      className="border-b border-[#2B1B17]/10 bg-[#F2E9DB]/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#7A1F2B]">
            Calculadora Arma tu kit
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
            Calcula las luces exactas para tu espacio.
          </h2>
          <p className="mt-3 text-base text-[#2B1B17]/75">
            Ajusta tu espacio, medida, tono de luz y servicio para conocer
            cuántas series necesitas y el valor estimado en pesos colombianos.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Controls column */}
          <div className="space-y-8 rounded-3xl border border-[#2B1B17]/10 bg-[#FAF6EF] p-6 sm:p-8 lg:col-span-7">
            {/* 1. Space selector */}
            <div>
              <span className="block text-sm font-bold text-[#2B1B17]">
                1. ¿Qué espacio vas a iluminar?
              </span>
              <div
                role="group"
                aria-label="Tipo de espacio"
                className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {SPACE_ORDER.map((key) => {
                  const item = SPACE_META[key];
                  const active = space === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSpaceChange(key)}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-2.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B] ${
                        active
                          ? 'border-[#7A1F2B] bg-[#7A1F2B] text-[#FAF6EF]'
                          : 'border-[#2B1B17]/15 bg-[#FAF6EF] text-[#2B1B17] hover:bg-[#F2E9DB]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#2B1B17]/70">
                Tarifa base: {meta.baseDescription} ·{' '}
                {meta.outdoorSafe ? 'Apto para exterior' : 'Uso interior'}
              </p>
            </div>

            {/* 2. Measure input */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="kit-measure-range"
                  className="text-sm font-bold text-[#2B1B17]"
                >
                  2. {meta.unitLabel}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="kit-measure-number"
                    type="number"
                    aria-label={meta.unitLabel}
                    min={meta.min}
                    max={meta.max}
                    step={meta.step}
                    value={measure}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      if (!Number.isNaN(val)) {
                        setMeasure(val);
                      }
                    }}
                    onBlur={() => setMeasure(result.measure)}
                    className="w-20 rounded-lg border border-[#2B1B17]/20 bg-white px-2.5 py-1.5 text-right text-sm font-bold text-[#2B1B17] tabular-nums focus:border-[#7A1F2B] focus:outline-none"
                  />
                  <span className="text-sm font-medium text-[#2B1B17]/70">
                    m
                  </span>
                </div>
              </div>

              <input
                id="kit-measure-range"
                type="range"
                min={meta.min}
                max={meta.max}
                step={meta.step}
                value={result.measure}
                onChange={(e) => setMeasure(Number.parseFloat(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#2B1B17]/15 accent-[#7A1F2B]"
              />
              <div className="mt-1.5 flex justify-between text-xs text-[#2B1B17]/60 tabular-nums">
                <span>{formatNumberCO(meta.min)} m</span>
                <span>{formatNumberCO(meta.max)} m</span>
              </div>
            </div>

            {/* 3. Light color */}
            <div>
              <span className="block text-sm font-bold text-[#2B1B17]">
                3. Tono de luz
              </span>
              <div
                role="group"
                aria-label="Color de luz"
                className="mt-3 grid gap-3 sm:grid-cols-3"
              >
                {LIGHT_COLORS.map((c) => {
                  const active = color === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B] ${
                        active
                          ? 'border-[#7A1F2B] bg-[#7A1F2B]/10 text-[#7A1F2B]'
                          : 'border-[#2B1B17]/15 bg-[#FAF6EF] text-[#2B1B17] hover:bg-[#F2E9DB]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 rounded-full border border-[#2B1B17]/20 ${COLOR_SWATCHES[c]}`}
                      />
                      <span>{c}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Installation option */}
            <div>
              <span className="block text-sm font-bold text-[#2B1B17]">
                4. Instalación y guardado en enero
              </span>
              <div
                role="group"
                aria-label="Modalidad de instalación"
                className="mt-3 grid gap-3 sm:grid-cols-3"
              >
                {INSTALLATION_OPTIONS.map((opt) => {
                  const active = installation === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setInstallation(opt.value)}
                      aria-pressed={active}
                      className={`flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B] ${
                        active
                          ? 'border-[#7A1F2B] bg-[#7A1F2B] text-[#FAF6EF]'
                          : 'border-[#2B1B17]/15 bg-[#FAF6EF] text-[#2B1B17] hover:bg-[#F2E9DB]'
                      }`}
                    >
                      <span className="text-sm font-bold">{opt.label}</span>
                      <span
                        className={`mt-1 text-xs ${
                          active ? 'text-[#FAF6EF]/85' : 'text-[#2B1B17]/65'
                        }`}
                      >
                        {opt.extraText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Summary Card */}
          <aside
            aria-label="Resumen de tu kit calculado"
            className="rounded-3xl border border-[#2B1B17]/15 bg-[#2B1B17] p-6 text-[#FAF6EF] sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[#FAF6EF]/15 pb-4">
              <div>
                <p className="text-xs font-medium text-[#E4C35A]">
                  Resumen de tu kit
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold">
                  {result.spaceLabel} · {formatNumberCO(result.measure)} m
                </h3>
              </div>
              <Sparkles className="h-6 w-6 text-[#C9A227]" aria-hidden="true" />
            </div>

            <dl className="mt-6 space-y-4 text-sm">
              {result.isTree ? (
                <div className="flex items-center justify-between">
                  <dt className="text-[#FAF6EF]/75">Luces recomendadas</dt>
                  <dd className="font-bold tabular-nums">
                    {result.lightsCount} luces LED
                  </dd>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <dt className="text-[#FAF6EF]/75">
                    Metros con holgura (+15%)
                  </dt>
                  <dd className="font-bold tabular-nums">
                    {formatNumberCO(result.metersWithSlack ?? 0)} m
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between">
                <dt className="text-[#FAF6EF]/75">
                  {result.isTree ? 'Series (100 luces c/u)' : 'Series de 10 m'}
                </dt>
                <dd className="font-bold tabular-nums">
                  {result.seriesCount}{' '}
                  {result.seriesCount === 1 ? 'serie' : 'series'}
                </dd>
              </div>

              <div className="flex items-center justify-between">
                <dt className="text-[#FAF6EF]/75">Color seleccionado</dt>
                <dd className="font-bold">{result.color}</dd>
              </div>

              <div className="flex items-center justify-between">
                <dt className="text-[#FAF6EF]/75">Servicio</dt>
                <dd className="font-bold">{result.installation}</dd>
              </div>

              <div className="border-t border-[#FAF6EF]/15 pt-4 space-y-2 text-xs text-[#FAF6EF]/80">
                <div className="flex items-center justify-between">
                  <span>Kit a la medida</span>
                  <span className="tabular-nums">
                    {formatCOP(result.basePrice)}
                  </span>
                </div>
                {result.installationPrice > 0 && (
                  <div className="flex items-center justify-between">
                    <span>Instalación en Bogotá</span>
                    <span className="tabular-nums">
                      +{formatCOP(result.installationPrice)}
                    </span>
                  </div>
                )}
                {result.storagePrice > 0 && (
                  <div className="flex items-center justify-between">
                    <span>Guardado en enero</span>
                    <span className="tabular-nums">
                      +{formatCOP(result.storagePrice)}
                    </span>
                  </div>
                )}
              </div>
            </dl>

            <div className="mt-6 rounded-2xl bg-[#FAF6EF]/10 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#FAF6EF]/85">
                  Precio estimado
                </span>
                <span
                  data-testid="calculator-total-price"
                  className="font-display text-3xl font-black text-[#E4C35A] tabular-nums"
                >
                  {formatCOP(result.totalPrice)}
                </span>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-xs text-[#FAF6EF]/80">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[#C9A227]" />
                <span>Tramos probados antes del despacho y rotulados</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[#C9A227]" />
                <span>Reemplazo de tramos independientes en temporada</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onReserveKit(result)}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#C9A227] px-5 py-3 text-base font-bold text-[#2B1B17] transition-colors hover:bg-[#D9B53E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C35A]"
            >
              Reservar este kit
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
