const PROBLEMS = [
  {
    title: 'El nudo de cada año',
    description:
      'Abres la caja de diciembre y pierdes la tarde entera desenredando cables torcidos que se dañan al jalarlos.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <path
          d="M10 30c4-12 12 8 16-4s6-12 12-4c-4 10-14 2-18 12s-6 6-10-4Z"
          fill="none"
          stroke="#7A1F2B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="21" r="2.5" fill="#C9A227" />
        <circle cx="33" cy="26" r="2.5" fill="#C9A227" />
      </svg>
    ),
  },
  {
    title: 'Un tramo apagado',
    description:
      'Cuelgas todo el árbol o el balcón y al conectarlo notas que la mitad de la serie murió y toca volver a empezar.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <path
          d="M8 24h32"
          stroke="#2B1B17"
          strokeOpacity="0.25"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="14" cy="24" r="4" fill="#C9A227" />
        <circle cx="24" cy="24" r="4" fill="#C9A227" />
        <circle
          cx="34"
          cy="24"
          r="4"
          fill="none"
          stroke="#7A1F2B"
          strokeWidth="2.5"
        />
        <path
          d="M31 15l6 18"
          stroke="#7A1F2B"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: '¿Cuántos metros eran?',
    description:
      'Compras luces al ojo: si te faltan queda el espacio a medias; si te sobran terminas escondiendo rollos detrás del sofá.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <rect
          x="8"
          y="16"
          width="32"
          height="16"
          rx="4"
          fill="none"
          stroke="#7A1F2B"
          strokeWidth="2.5"
        />
        <path
          d="M15 16v6M21 16v4M27 16v6M33 16v4"
          stroke="#C9A227"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Extensiones por todas partes',
    description:
      'Cables naranjas cruzando la sala, tomas saturadas y cinta adhesiva que termina despegándose a mitad de mes.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <rect
          x="10"
          y="18"
          width="28"
          height="12"
          rx="6"
          fill="none"
          stroke="#7A1F2B"
          strokeWidth="2.5"
        />
        <circle cx="18" cy="24" r="2" fill="#2B1B17" />
        <circle cx="24" cy="24" r="2" fill="#2B1B17" />
        <circle cx="30" cy="24" r="2" fill="#C9A227" />
        <path
          d="M6 24h4M38 24h4"
          stroke="#7A1F2B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Cuéntanos tu espacio',
    description:
      'Elige árbol, balcón, fachada o vitrina e ingresa la medida aproximada en nuestra calculadora.',
  },
  {
    number: '02',
    title: 'Armamos tu kit (probado y rotulado)',
    description:
      'Seleccionamos las series exactas con 15% de holgura, probamos cada tramo y lo marcamos en orden de montaje.',
  },
  {
    number: '03',
    title: 'Cuelga o agenda instalación',
    description:
      'Recibe tu caja en Bogotá lista para colgar en minutos, o deja que nuestro equipo instale por ti.',
  },
  {
    number: '04',
    title: 'En enero lo guardamos',
    description:
      'Si eliges guardado, en enero pasamos, desmontamos, revisamos y guardamos tus luces rotuladas para el siguiente año.',
  },
];

export function ProblemsAndSteps() {
  return (
    <>
      {/* Problemas */}
      <section className="border-b border-[#2B1B17]/10 bg-[#F2E9DB]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7A1F2B]">
              El problema de siempre
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
              Diciembre empieza con una caja de cables.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((problem) => (
              <article
                key={problem.title}
                className="flex flex-col justify-between rounded-2xl border border-[#2B1B17]/10 bg-[#FAF6EF] p-6"
              >
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2E9DB]">
                    {problem.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#2B1B17]">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2B1B17]/75">
                    {problem.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section
        id="como-funciona"
        className="border-b border-[#2B1B17]/10 bg-[#FAF6EF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7A1F2B]">
              Cómo funciona
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
              De la medida a tu casa encendida en 4 pasos.
            </h2>
          </div>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col rounded-2xl border border-[#2B1B17]/10 bg-[#FAF6EF] p-6"
              >
                <span className="font-display text-2xl font-black text-[#C9A227] tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#2B1B17]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2B1B17]/75">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
