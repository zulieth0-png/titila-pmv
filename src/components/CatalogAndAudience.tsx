import { Building2, Check, Home, Sparkles, Store } from 'lucide-react';
import {
  CATALOG_CLASSIC,
  CATALOG_CUSTOM,
  formatCOP,
  type CatalogItem,
} from '../lib/calculator';

interface CatalogAndAudienceProps {
  onAddToReservation: (item: CatalogItem) => void;
}

const AUDIENCES = [
  {
    title: 'Familias',
    quote: 'Solo cuélgalo',
    description:
      'Sin tardes perdidas desenredando nudos ni comprando cables extra de afán en el centro.',
    icon: Home,
  },
  {
    title: 'Pequeños negocios',
    quote: 'Tu vitrina también vende en diciembre',
    description:
      'Iluminación pareja y con temporizador automático para destacar tu local en horarios comerciales.',
    icon: Store,
  },
  {
    title: 'Conjuntos residenciales',
    quote: 'Cotización clara, instalación incluida',
    description:
      'Presupuesto transparente por metros de fachada, montaje programado y guardado organizado en enero.',
    icon: Building2,
  },
  {
    title: 'Jóvenes en apartamento pequeño',
    quote: 'Poco espacio, mucho brillo',
    description:
      'Medidas compactas desde 0,5 m o balcones pequeños que transforman el ambiente sin cajas gigantes.',
    icon: Sparkles,
  },
];

export function CatalogAndAudience({
  onAddToReservation,
}: CatalogAndAudienceProps) {
  return (
    <>
      {/* Catálogo */}
      <section
        id="catalogo"
        className="border-b border-[#2B1B17]/10 bg-[#FAF6EF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7A1F2B]">Catálogo</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
              Kits listos y soluciones a la medida.
            </h2>
            <p className="mt-3 text-base text-[#2B1B17]/75">
              Escoge nuestro Kit Clásico (serie LED 10 m, 100 luces, 8 modos,
              control y temporizador) o reserva un kit calculado para tu
              espacio.
            </p>
          </div>

          {/* Kit Clásico */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-bold text-[#2B1B17]">
              Kit Clásico · Serie LED 10 m (100 luces, 8 modos, control y
              temporizador)
            </h3>

            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {CATALOG_CLASSIC.map((item) => {
                const isFeatured = item.id === 'clasico-completo';
                return (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                      isFeatured
                        ? 'border-[#7A1F2B] bg-[#F2E9DB]/70'
                        : 'border-[#2B1B17]/12 bg-[#FAF6EF]'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#7A1F2B]">
                          {item.subtitle}
                        </p>
                        {isFeatured && (
                          <span className="text-xs font-bold text-[#7A1F2B]">
                            Más elegido
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2 font-display text-xl font-extrabold text-[#2B1B17]">
                        {item.name}
                      </h4>

                      <p className="mt-3 font-display text-3xl font-black text-[#2B1B17] tabular-nums">
                        {formatCOP(item.price)}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#2B1B17]/80">
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1F2B]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToReservation(item)}
                      className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B] ${
                        isFeatured
                          ? 'bg-[#7A1F2B] text-[#FAF6EF] hover:bg-[#5E151F]'
                          : 'border border-[#7A1F2B] text-[#7A1F2B] hover:bg-[#7A1F2B] hover:text-[#FAF6EF]'
                      }`}
                    >
                      Añadir a mi reserva
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Kits a la medida */}
          <div className="mt-14">
            <h3 className="font-display text-xl font-bold text-[#2B1B17]">
              Kits a la medida según tu espacio
            </h3>

            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CATALOG_CUSTOM.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#2B1B17]/12 bg-[#FAF6EF] p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#7A1F2B]">
                      {item.subtitle}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-extrabold text-[#2B1B17]">
                      {item.name}
                    </h4>
                    <p className="mt-3 text-sm text-[#2B1B17]/70">
                      {item.pricePrefix}{' '}
                      <span className="font-display text-2xl font-black text-[#2B1B17] tabular-nums">
                        {formatCOP(item.price)}
                      </span>
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#2B1B17]/75">
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A227]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToReservation(item)}
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#2B1B17]/20 bg-[#F2E9DB]/60 px-4 py-2.5 text-sm font-semibold text-[#2B1B17] transition-colors hover:border-[#7A1F2B] hover:bg-[#7A1F2B] hover:text-[#FAF6EF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
                  >
                    Añadir a mi reserva
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Para quién es */}
      <section className="border-b border-[#2B1B17]/10 bg-[#F2E9DB]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7A1F2B]">Para quién es</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
              Pensado para la forma en que vives diciembre en Bogotá.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#2B1B17]/10 bg-[#FAF6EF] p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#7A1F2B]/10 text-[#7A1F2B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#2B1B17]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#7A1F2B]">
                    “{item.quote}”
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2B1B17]/75">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
