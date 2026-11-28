import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    question: '¿Ya puedo comprar?',
    answer:
      'No todavía. titila es un prototipo académico (PMV) desarrollado para medir el interés real de hogares y comercios en Bogotá. Puedes usar la calculadora y dejar tu reserva simulada sin costo.',
  },
  {
    question: '¿Clásico o a la medida?',
    answer:
      'El Kit Clásico (desde $59.900) ofrece una serie LED estándar de 10 m y 100 luces con 8 modos, control y temporizador, ideal para un espacio puntual. El Kit a la medida calcula la densidad exacta para tu árbol o los metros + 15% de holgura para balcones, fachadas o vitrinas.',
  },
  {
    question: '¿Cuánto cuesta instalar?',
    answer:
      'El servicio de instalación en Bogotá cuesta desde $80.000. Si también quieres que pasemos en enero a desmontar, revisar y guardar tu kit rotulado, el servicio de guardado cuesta $50.000 adicionales.',
  },
  {
    question: '¿Sirven para exterior?',
    answer:
      'Sí: los kits de fachada, balcón o ventana y vitrina están pensados para uso exterior bajo lluvia y clima de Bogotá. El kit de árbol está diseñado exclusivamente para interior.',
  },
  {
    question: '¿Qué pasa si un tramo se apaga?',
    answer:
      'Cada tramo de tu kit es independiente. Si una sección llega a fallar durante diciembre, la reemplazamos en temporada sin que tengas que desmontar ni botar toda la instalación.',
  },
];

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Preguntas frecuentes */}
      <section id="preguntas" className="bg-[#FAF6EF] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7A1F2B]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
              Respuestas claras antes de colgar la primera luz.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#2B1B17]/10 rounded-3xl border border-[#2B1B17]/10 bg-white">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="px-6 py-4 sm:px-8">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 py-1 text-left font-display text-base font-bold text-[#2B1B17] sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1F2B]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#7A1F2B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pb-2 text-sm leading-relaxed text-[#2B1B17]/80 sm:text-base">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pie */}
      <footer className="border-t border-[#2B1B17]/15 bg-[#2B1B17] py-12 text-[#FAF6EF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="font-display text-2xl font-black tracking-tight text-[#FAF6EF]">
                titila · Tu casa brilla, sin enredos.
              </p>
              <p className="mt-2 text-sm text-[#FAF6EF]/80">
                Prototipo académico (PMV) · Marketing Analytics · Universidad
                Central
              </p>
              <p className="mt-1 text-sm text-[#FAF6EF]/75">
                Prototipo académico de Zulieth Sánchez y Francisco González.
              </p>
            </div>

            <div className="text-sm text-[#FAF6EF]/85">
              <p>Bogotá, Colombia</p>
              <a
                href="mailto:zsanchezh@ucentral.edu.co"
                className="mt-1 inline-block font-semibold text-[#E4C35A] underline underline-offset-4 hover:text-[#FAF6EF]"
              >
                Contacto: zsanchezh@ucentral.edu.co
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
