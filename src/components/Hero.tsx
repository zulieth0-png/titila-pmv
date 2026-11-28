import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onGoToCalculator: () => void;
  onGoToHowItWorks: () => void;
}

const TWINKLE_LIGHTS = [
  { x: 6, y: 16, size: 10, delay: '0s', duration: '3.2s', color: '#C9A227' },
  { x: 14, y: 28, size: 7, delay: '0.7s', duration: '4.1s', color: '#E4C35A' },
  { x: 24, y: 12, size: 9, delay: '1.3s', duration: '3.7s', color: '#C9A227' },
  { x: 36, y: 24, size: 6, delay: '0.4s', duration: '4.4s', color: '#7A1F2B' },
  { x: 47, y: 14, size: 10, delay: '1.9s', duration: '3.3s', color: '#E4C35A' },
  { x: 58, y: 27, size: 8, delay: '0.9s', duration: '3.9s', color: '#C9A227' },
  { x: 69, y: 13, size: 11, delay: '1.5s', duration: '3.4s', color: '#E4C35A' },
  { x: 78, y: 26, size: 7, delay: '0.2s', duration: '4.2s', color: '#7A1F2B' },
  { x: 88, y: 15, size: 9, delay: '1.1s', duration: '3.5s', color: '#C9A227' },
  { x: 94, y: 31, size: 8, delay: '2.1s', duration: '3.8s', color: '#E4C35A' },
  { x: 11, y: 72, size: 8, delay: '1.2s', duration: '4.0s', color: '#C9A227' },
  { x: 29, y: 84, size: 7, delay: '0.6s', duration: '3.6s', color: '#E4C35A' },
  { x: 64, y: 82, size: 9, delay: '1.8s', duration: '3.4s', color: '#C9A227' },
  { x: 84, y: 74, size: 10, delay: '0.3s', duration: '4.3s', color: '#E4C35A' },
];

export function Hero({ onGoToCalculator, onGoToHowItWorks }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#2B1B17]/10 bg-[#FAF6EF]"
    >
      {/* Twinkling fairy lights backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 h-44 w-full opacity-35"
        >
          <path
            d="M0,45 Q200,115 400,55 T800,65 T1200,45"
            fill="none"
            stroke="#C9A227"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <path
            d="M0,95 Q260,35 540,98 T1080,68 L1200,88"
            fill="none"
            stroke="#7A1F2B"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </svg>

        {TWINKLE_LIGHTS.map((light, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full opacity-60"
            style={{
              left: `${light.x}%`,
              top: `${light.y}%`,
              width: `${light.size}px`,
              height: `${light.size}px`,
              backgroundColor: light.color,
              boxShadow: `0 0 ${light.size * 2}px ${light.color}`,
              ['--twinkle-delay' as string]: light.delay,
              ['--twinkle-duration' as string]: light.duration,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8 lg:pb-24">
        {/* Visible Academic Prototype Notice */}
        <div className="mb-10 border-b border-[#2B1B17]/10 pb-3 text-xs font-medium text-[#2B1B17]/75 sm:text-sm">
          Prototipo académico (PMV) · Marketing Analytics · Universidad Central
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Focal message & primary actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-semibold tracking-wide text-[#7A1F2B]">
              Temporada 2026 · Entregas en Bogotá
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#2B1B17] text-balance sm:text-5xl lg:text-[3.5rem]">
              Tu casa brilla, sin enredos.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#2B1B17]/80 sm:text-lg">
              Luces medidas para tu espacio, probadas antes del envío y listas
              para colgar. Instalación opcional en Bogotá y guardado en enero.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGoToCalculator}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#7A1F2B] px-6 py-3 text-base font-semibold text-[#FAF6EF] transition-colors hover:bg-[#5E151F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
              >
                Calcular mis luces
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGoToHowItWorks}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#2B1B17]/20 bg-[#FAF6EF] px-6 py-3 text-base font-semibold text-[#2B1B17] transition-colors hover:border-[#7A1F2B]/40 hover:bg-[#F2E9DB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
              >
                Ver cómo funciona
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[#2B1B17]/10 pt-6 max-w-lg">
              <div>
                <dt className="text-xs font-medium text-[#2B1B17]/65">
                  Medida exacta
                </dt>
                <dd className="mt-1 font-display text-lg font-extrabold text-[#2B1B17] tabular-nums">
                  +15% holgura
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#2B1B17]/65">
                  Pre-probadas
                </dt>
                <dd className="mt-1 font-display text-lg font-extrabold text-[#2B1B17]">
                  100% listas
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#2B1B17]/65">
                  Cobertura
                </dt>
                <dd className="mt-1 font-display text-lg font-extrabold text-[#2B1B17]">
                  20 localidades
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Bespoke warm SVG illustration of measured Christmas lighting */}
          <div className="flex items-stretch lg:col-span-5">
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#2B1B17]/10 bg-[#2B1B17] p-6 text-[#FAF6EF] sm:p-8">
              <div className="flex items-center justify-between text-xs text-[#FAF6EF]/75">
                <span>Kit rotulado titila</span>
                <span>Tramos independientes</span>
              </div>

              <svg
                viewBox="0 0 380 300"
                role="img"
                aria-label="Ilustración de un árbol y balcón bogotano iluminados con luces cálidas medidas sin enredos"
                className="my-4 w-full flex-1"
              >
                {/* Night window / balcony silhouette */}
                <rect
                  x="22"
                  y="24"
                  width="336"
                  height="252"
                  rx="20"
                  fill="#3A231E"
                  stroke="#C9A227"
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                />
                {/* Window frame */}
                <rect
                  x="44"
                  y="44"
                  width="144"
                  height="175"
                  rx="10"
                  fill="#231411"
                  stroke="#FAF6EF"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                />
                {/* Garland on balcony/window top */}
                <path
                  d="M44,56 Q80,82 116,56 T188,56"
                  fill="none"
                  stroke="#C9A227"
                  strokeWidth="2.5"
                />
                {[58, 78, 98, 118, 138, 158, 174].map((cx, i) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy={i % 2 === 0 ? 64 : 71}
                    r="4.2"
                    fill={i % 3 === 0 ? '#FAF6EF' : '#E4C35A'}
                  />
                ))}

                {/* Stylized Christmas Tree */}
                <polygon points="274,52 214,148 334,148" fill="#4E2A25" />
                <polygon points="274,98 198,202 350,202" fill="#5D3029" />
                <polygon points="274,144 184,248 364,248" fill="#7A1F2B" />
                <rect
                  x="262"
                  y="248"
                  width="24"
                  height="22"
                  rx="4"
                  fill="#8B5A3C"
                />
                {/* Tree topper star */}
                <circle cx="274" cy="44" r="9" fill="#C9A227" />
                <circle cx="274" cy="44" r="16" fill="#C9A227" opacity="0.22" />

                {/* Spiral measured light string on tree */}
                <path
                  d="M252,88 Q274,104 298,94 M232,134 Q274,158 318,138 M210,188 Q274,216 338,192 M194,234 Q274,262 354,234"
                  fill="none"
                  stroke="#E4C35A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {[
                  [254, 90],
                  [275, 98],
                  [296, 94],
                  [236, 136],
                  [262, 148],
                  [290, 147],
                  [314, 139],
                  [214, 190],
                  [246, 202],
                  [278, 205],
                  [310, 200],
                  [334, 193],
                  [202, 236],
                  [236, 248],
                  [274, 251],
                  [312, 247],
                  [346, 236],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="7"
                      fill="#C9A227"
                      opacity="0.25"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="3.2"
                      fill={idx % 2 === 0 ? '#F9E79F' : '#FFFFFF'}
                    />
                  </g>
                ))}

                {/* Tidy numbered spool badge inside SVG */}
                <rect
                  x="52"
                  y="148"
                  width="128"
                  height="52"
                  rx="10"
                  fill="#FAF6EF"
                />
                <text
                  x="64"
                  y="170"
                  fill="#7A1F2B"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="Nunito, sans-serif"
                >
                  TRAMO 01 · LISTO
                </text>
                <text
                  x="64"
                  y="187"
                  fill="#2B1B17"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                >
                  10 m · Probado 100%
                </text>
              </svg>

              <p className="text-xs leading-relaxed text-[#FAF6EF]/80">
                Cada serie llega enrollada en orden, con etiqueta de inicio y
                ganchos incluidos para colgar en minutos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
