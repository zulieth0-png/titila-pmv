/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CatalogAndAudience } from './components/CatalogAndAudience';
import { ChatAsesor } from './components/ChatAsesor';
import { FaqAndFooter } from './components/FaqAndFooter';
import { Hero } from './components/Hero';
import { KitCalculator } from './components/KitCalculator';
import { Navbar } from './components/Navbar';
import { ProblemsAndSteps } from './components/ProblemsAndSteps';
import {
  KIT_SELECT_OPTIONS,
  ReservationForm,
  type ReservationRecord,
} from './components/ReservationForm';
import {
  formatCOP,
  type CalculatorResult,
  type CatalogItem,
  type InstallationOption,
} from './lib/calculator';

const STORAGE_KEY = 'titila_reservas_v1';

function loadReservations(): ReservationRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedKit, setSelectedKit] = useState<string>(KIT_SELECT_OPTIONS[1]);
  const [selectedInstallation, setSelectedInstallation] =
    useState<InstallationOption>('Yo lo cuelgo');
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadReservations(),
  );
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [reservations]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReserveFromCalculator = (result: CalculatorResult) => {
    setSelectedKit(result.summaryLabel);
    setSelectedInstallation(result.installation);
    scrollToSection('reserva');
  };

  const handleAddFromCatalog = (item: CatalogItem) => {
    const prefix = item.pricePrefix ? `${item.pricePrefix.toLowerCase()} ` : '';
    const label = `${item.name} (${prefix}${formatCOP(item.price)})`;
    setSelectedKit(label);
    setSelectedInstallation(item.defaultInstallation);
    scrollToSection('reserva');
  };

  const handleReserveFromChat = (
    kitLabel: string,
    installation?: InstallationOption,
  ) => {
    setSelectedKit(kitLabel);
    if (installation) {
      setSelectedInstallation(installation);
    }
    setChatOpen(false);
    scrollToSection('reserva');
  };

  const handleSaveReservation = (record: ReservationRecord) => {
    setReservations((prev) => [record, ...prev]);
  };

  const handleClearReservations = () => {
    setReservations([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#2B1B17]">
      <Navbar onRequestKit={() => scrollToSection('reserva')} />

      <main>
        <Hero
          onGoToCalculator={() => scrollToSection('arma-tu-kit')}
          onGoToHowItWorks={() => scrollToSection('como-funciona')}
        />

        <ProblemsAndSteps />

        <KitCalculator onReserveKit={handleReserveFromCalculator} />

        <CatalogAndAudience onAddToReservation={handleAddFromCatalog} />

        <ChatAsesor
          isOpen={chatOpen}
          onOpenChange={setChatOpen}
          onReserveKit={handleReserveFromChat}
        />

        <ReservationForm
          selectedKit={selectedKit}
          selectedInstallation={selectedInstallation}
          onKitChange={setSelectedKit}
          onInstallationChange={setSelectedInstallation}
          reservations={reservations}
          onSaveReservation={handleSaveReservation}
          onClearReservations={handleClearReservations}
        />

        <FaqAndFooter />
      </main>
    </div>
  );
}
