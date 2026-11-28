import { CheckCircle2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  BOGOTA_LOCALIDADES,
  INSTALLATION_OPTIONS,
  type InstallationOption,
} from '../lib/calculator';

export interface ReservationRecord {
  id: string;
  nombre: string;
  correo: string;
  localidad: string;
  kit: string;
  instalacion: InstallationOption;
  autorizacionDatos: boolean;
  createdAt: string;
}

export const KIT_SELECT_OPTIONS = [
  'Kit Clásico Básico ($59.900)',
  'Kit Clásico Completo ($79.900)',
  'Kit Clásico Premium ($159.900)',
  'Kit Árbol a la medida (desde $159.000)',
  'Kit Balcón y ventana a la medida (desde $119.000)',
  'Kit Fachada a la medida (desde $299.000)',
  'Kit Vitrina a la medida (desde $189.000)',
];

interface ReservationFormProps {
  selectedKit: string;
  selectedInstallation: InstallationOption;
  onKitChange: (kit: string) => void;
  onInstallationChange: (inst: InstallationOption) => void;
  reservations: ReservationRecord[];
  onSaveReservation: (record: ReservationRecord) => void;
  onClearReservations: () => void;
}

export function ReservationForm({
  selectedKit,
  selectedInstallation,
  onKitChange,
  onInstallationChange,
  reservations,
  onSaveReservation,
  onClearReservations,
}: ReservationFormProps) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [localidad, setLocalidad] = useState('Chapinero');
  const [autorizacion, setAutorizacion] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const kitChoices = KIT_SELECT_OPTIONS.includes(selectedKit)
    ? KIT_SELECT_OPTIONS
    : [selectedKit, ...KIT_SELECT_OPTIONS];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nombre.trim();
    const cleanEmail = correo.trim();

    if (cleanName.length < 2) {
      setError('Por favor escribe tu nombre completo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    if (!localidad) {
      setError('Selecciona tu localidad en Bogotá.');
      return;
    }
    if (!autorizacion) {
      setError(
        'Debes marcar la autorización de tratamiento de datos para continuar.',
      );
      return;
    }

    setError(null);
    const record: ReservationRecord = {
      id: `TIT-${Math.floor(1000 + Math.random() * 9000)}`,
      nombre: cleanName,
      correo: cleanEmail,
      localidad,
      kit: selectedKit,
      instalacion: selectedInstallation,
      autorizacionDatos: true,
      createdAt: new Date().toLocaleString('es-CO'),
    };

    onSaveReservation(record);
    setConfirmed(record);
    setNombre('');
    setCorreo('');
    setAutorizacion(false);
  };

  return (
    <section
      id="reserva"
      className="border-b border-[#2B1B17]/10 bg-[#F2E9DB]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#7A1F2B]">
              Reserva sin pago previo
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2B1B17] text-balance sm:text-4xl">
              Aparta tu kit de prueba en Bogotá.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2B1B17]/75">
              Este formulario registra tu interés en nuestro prototipo académico
              (PMV) y guarda tu reserva localmente en tu navegador, sin cobros ni
              envío a pasarelas de pago.
            </p>

            {reservations.length > 0 && (
              <div
                data-testid="saved-reservations-box"
                className="mt-8 rounded-2xl border border-[#2B1B17]/12 bg-[#FAF6EF] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#2B1B17]">
                    Tus reservas guardadas ({reservations.length})
                  </h3>
                  <button
                    type="button"
                    onClick={onClearReservations}
                    aria-label="Borrar historial de reservas"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A1F2B] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Limpiar
                  </button>
                </div>
                <ul className="mt-3 space-y-3 text-xs">
                  {reservations.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#2B1B17]/10 bg-white p-3"
                    >
                      <div className="flex items-center justify-between font-bold text-[#7A1F2B]">
                        <span>{item.id}</span>
                        <span>{item.localidad}</span>
                      </div>
                      <p className="mt-1 font-semibold text-[#2B1B17]">
                        {item.nombre} · {item.instalacion}
                      </p>
                      <p className="mt-0.5 text-[#2B1B17]/75">{item.kit}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#2B1B17]/12 bg-[#FAF6EF] p-6 sm:p-8">
              {confirmed && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 rounded-2xl border border-[#2F7D5B]/30 bg-[#2F7D5B]/10 p-5 text-[#1B4D36]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-base font-extrabold">
                        ¡Reserva registrada! Referencia {confirmed.id}
                      </p>
                      <p className="mt-1 text-sm">
                        Gracias, {confirmed.nombre}. Guardamos tu solicitud para{' '}
                        <strong>{confirmed.localidad}</strong> ({confirmed.kit}
                        ). Como es un prototipo académico, no realizamos cobros
                        ni despachos reales.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserva-nombre"
                      className="block text-sm font-bold text-[#2B1B17]"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="reserva-nombre"
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej: Camila Rodríguez"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#2B1B17]/20 bg-white px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#2B1B17]/40 focus:border-[#7A1F2B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reserva-correo"
                      className="block text-sm font-bold text-[#2B1B17]"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="reserva-correo"
                      type="email"
                      required
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      placeholder="camila@correo.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#2B1B17]/20 bg-white px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#2B1B17]/40 focus:border-[#7A1F2B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserva-localidad"
                      className="block text-sm font-bold text-[#2B1B17]"
                    >
                      Localidad de Bogotá
                    </label>
                    <select
                      id="reserva-localidad"
                      value={localidad}
                      onChange={(e) => setLocalidad(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#2B1B17]/20 bg-white px-3.5 py-2.5 text-sm text-[#2B1B17] focus:border-[#7A1F2B] focus:outline-none"
                    >
                      {BOGOTA_LOCALIDADES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reserva-instalacion"
                      className="block text-sm font-bold text-[#2B1B17]"
                    >
                      Instalación y guardado
                    </label>
                    <select
                      id="reserva-instalacion"
                      value={selectedInstallation}
                      onChange={(e) =>
                        onInstallationChange(
                          e.target.value as InstallationOption,
                        )
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#2B1B17]/20 bg-white px-3.5 py-2.5 text-sm text-[#2B1B17] focus:border-[#7A1F2B] focus:outline-none"
                    >
                      {INSTALLATION_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label} ({opt.extraText})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reserva-kit"
                    className="block text-sm font-bold text-[#2B1B17]"
                  >
                    Kit seleccionado
                  </label>
                  <select
                    id="reserva-kit"
                    value={selectedKit}
                    onChange={(e) => onKitChange(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#2B1B17]/20 bg-white px-3.5 py-2.5 text-sm text-[#2B1B17] focus:border-[#7A1F2B] focus:outline-none"
                  >
                    {kitChoices.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#2B1B17]/10 bg-[#F2E9DB]/50 p-3.5">
                  <input
                    id="reserva-autorizacion"
                    type="checkbox"
                    checked={autorizacion}
                    onChange={(e) => setAutorizacion(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-[#2B1B17]/30 accent-[#7A1F2B]"
                  />
                  <label
                    htmlFor="reserva-autorizacion"
                    className="text-xs leading-relaxed text-[#2B1B17]/80"
                  >
                    Autorizo el uso de mis datos únicamente para fines
                    académicos del prototipo de Marketing Analytics (Universidad
                    Central). La información se guarda en mi navegador.
                  </label>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#7A1F2B]/30 bg-[#7A1F2B]/10 px-4 py-2.5 text-sm font-semibold text-[#7A1F2B]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#7A1F2B] px-6 py-3 text-base font-bold text-[#FAF6EF] transition-colors hover:bg-[#5E151F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
                >
                  Confirmar mi reserva
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
