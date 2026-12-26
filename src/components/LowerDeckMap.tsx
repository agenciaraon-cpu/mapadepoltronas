import React from 'react';
import {
  ArrowDownUp,
  Briefcase,
  MonitorPlay,
  Snowflake,
  Armchair,
  BedDouble,
} from 'lucide-react';
import { LOWER_SEAT_ROWS, SEAT_MAP, TripLeg, seatMatchesQuery } from '../data/busData';
import { SeatCell } from './SeatCell';

interface LowerDeckMapProps {
  leg: TripLeg;
  selectedSeat: number | null;
  highlightedOnlyChanges: boolean;
  searchQuery: string;
  onSelectSeat: (seatNumber: number) => void;
}

const SteeringWheelIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-5 h-5"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 14v7" />
    <path d="M4.5 9.5L10 11.5" />
    <path d="M19.5 9.5L14 11.5" />
  </svg>
);

const LuggageIcons: React.FC = () => (
  <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full max-w-[320px] mx-auto mb-2">
    {[0, 1, 2, 3].map((idx) => (
      <div key={idx} className="flex flex-col items-center gap-1.5">
        <div className="flex items-center justify-center w-8 h-7 rounded bg-[#0B1F3A]/90 text-white">
          <Briefcase className="w-4 h-4 text-[#F68148]" />
        </div>
        <div className="flex items-center justify-center w-8 h-7 rounded bg-[#0B1F3A]/75 text-white">
          <Briefcase className="w-3.5 h-3.5 text-[#E6ECF5]" />
        </div>
      </div>
    ))}
  </div>
);

export const LowerDeckMap: React.FC<LowerDeckMapProps> = ({
  leg,
  selectedSeat,
  highlightedOnlyChanges,
  searchQuery,
  onSelectSeat,
}) => {
  const hasActiveSearch = searchQuery.trim().length > 0;
  const lowerSeats = Array.from({ length: 12 }, (_, i) => SEAT_MAP[49 + i]);
  const occupiedCount = lowerSeats.filter((s) => (leg === 'ida' ? s.ida : s.volta)).length;

  const renderSeat = (num: number) => {
    const seat = SEAT_MAP[num];
    return (
      <SeatCell
        seat={seat}
        leg={leg}
        selectedSeat={selectedSeat}
        highlightedOnlyChanges={highlightedOnlyChanges}
        isSearchMatch={seatMatchesQuery(seat, searchQuery)}
        hasActiveSearch={hasActiveSearch}
        onSelect={onSelectSeat}
        size="leito"
      />
    );
  };

  return (
    <section
      aria-label="Andar Inferior — Leito"
      className="flex flex-col bg-white border border-[#D4DDEA] rounded-2xl overflow-hidden"
    >
      {/* Deck Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-[#0B1F3A] text-white">
        <div className="min-w-0">
          <h2 className="font-display text-base sm:text-lg font-bold leading-tight">
            Andar Inferior — Leito
          </h2>
          <p className="text-xs text-[#C7D4E8] mt-0.5 tabular-nums">
            Poltronas 49 a 60 · {occupiedCount} ocupadas · {12 - occupiedCount} livres
          </p>
        </div>
        <span className="text-xs font-medium text-[#F68148] whitespace-nowrap shrink-0">
          2 + 1
        </span>
      </div>

      {/* Bus Shell */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        {/* Front direction indicator */}
        <div className="flex items-center justify-between px-3 py-1.5 mb-2 bg-[#F4F6FA] border border-[#DCE4EF] rounded-t-2xl text-[11px] font-semibold text-[#0B1F3A]">
          <span>Janela</span>
          <span className="tracking-wide text-[#F26522]">▲ Frente do Ônibus</span>
          <span>Janela</span>
        </div>

        <div className="flex flex-col flex-1 justify-between bg-[#F8FAFC] border border-[#D4DDEA] rounded-b-xl overflow-hidden">
          {/* 1. CAB / MOTORISTA */}
          <div className="flex items-center justify-between gap-3 px-3 py-3 bg-[#0B1F3A] text-white border-b-2 border-[#F26522]">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 border border-white/25 text-[#F68148]">
                <SteeringWheelIcon />
              </div>
              <div>
                <div className="font-display text-xs sm:text-[13px] font-bold tracking-wide">
                  MOTORISTA
                </div>
                <div className="text-[10.5px] text-[#C7D4E8]">Cabine dianteira</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div
                title="Banco auxiliar"
                className="flex items-center justify-center w-8 h-8 rounded bg-white/10 border border-white/20 text-[#E6ECF5]"
              >
                <Armchair className="w-4 h-4" />
              </div>
              <div
                title="Banco guia"
                className="flex items-center justify-center w-8 h-8 rounded bg-white/10 border border-white/20 text-[#E6ECF5]"
              >
                <Armchair className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 2. SALA VIP: SOFÁ | MESA DE JOGOS | CAMA DO MOTORISTA */}
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,0.95fr)] gap-1.5 p-2.5 pb-1.5">
            {/* Sofá */}
            <div className="flex flex-col items-center justify-center p-2.5 bg-white border border-[#0B1F3A]/35 rounded-md min-h-[116px]">
              <Armchair className="w-5 h-5 text-[#0B1F3A] mb-1.5" />
              <span className="font-display text-xs font-bold text-[#0B1F3A] tracking-wide">
                SOFÁ
              </span>
              <span className="text-[10px] text-[#64748B] mt-0.5">Sala VIP</span>
            </div>

            {/* Mesa de Jogos in corridor */}
            <div className="flex flex-col items-center justify-center p-2 bg-[#E6ECF5] border border-[#F26522]/60 rounded-md min-h-[116px]">
              <div className="px-2 py-3 rounded bg-[#F26522] text-white text-center w-full">
                <span className="font-display text-[11px] font-bold leading-tight block">
                  MESA DE
                  <br />
                  JOGOS
                </span>
              </div>
            </div>

            {/* Cama do Motorista */}
            <div className="flex flex-col items-center justify-center p-2.5 bg-white border border-[#0B1F3A]/35 rounded-md min-h-[116px]">
              <BedDouble className="w-5 h-5 text-[#0B1F3A] mb-1.5" />
              <span className="font-display text-[10.5px] sm:text-[11px] font-bold text-[#0B1F3A] text-center leading-tight">
                CAMA DO
                <br />
                MOTORISTA
              </span>
            </div>
          </div>

          {/* 3. DVD/VIDEO + GELADEIRA + WC (left) | CORREDOR (mid) | ESCADA + PORTA (right) */}
          <div className="grid grid-cols-[minmax(0,1.25fr)_40px_minmax(0,0.95fr)] gap-x-1.5 gap-y-1.5 px-2.5 pb-1.5 items-stretch">
            {/* Left amenities block */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 px-2 py-1.5 bg-[#EEF2F8] border border-[#0B1F3A]/30 rounded-md">
                <div className="flex items-center gap-1 text-[#0B1F3A]">
                  <MonitorPlay className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                  <span className="font-display text-[10px] font-bold leading-none">
                    DVD / VÍDEO
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[#0B1F3A]">
                  <Snowflake className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[10px] font-semibold leading-none">Geladeira</span>
                </div>
              </div>

              <div className="flex items-center justify-between px-3 py-2.5 bg-[#122E54] border border-[#0B1F3A] rounded-md text-white">
                <div className="flex flex-col leading-tight">
                  <span className="font-display text-sm font-extrabold">WC</span>
                  <span className="text-[10px] text-[#C7D4E8]">Banheiro</span>
                </div>
                <span className="text-[10.5px] font-semibold tracking-wider text-[#F68148] uppercase">
                  Toilet
                </span>
              </div>

              <div className="flex items-center justify-center gap-1.5 px-2 py-1 bg-[#EEF2F8] border border-[#DCE4EF] rounded text-[#0B1F3A]">
                <MonitorPlay className="w-3.5 h-3.5 text-[#F26522]" />
                <span className="font-display text-[10.5px] font-bold tracking-wide">
                  DVD / VÍDEO
                </span>
              </div>
            </div>

            {/* Center corridor connecting Sala VIP to passenger aisle */}
            <div className="flex items-center justify-center bg-[#E6ECF5] rounded-sm">
              <div className="w-[58%] h-[72%] bg-[#0B1F3A]/85 hatch-floor rounded-[2px]" />
            </div>

            {/* Right: ESCADA + Entrada / Porta */}
            <div className="flex flex-col justify-between gap-1.5">
              <div className="flex flex-col items-center justify-center flex-1 px-2 py-2 bg-[#F26522] border border-[#D95316] rounded-md text-white">
                <ArrowDownUp className="w-4 h-4 mb-1" />
                <span className="font-display text-xs font-bold tracking-wide">
                  ESCADA
                </span>
              </div>
              <div className="flex items-center justify-center px-2 py-2 bg-[#FFF7F2] border border-dashed border-[#F26522] rounded-md text-[#D95316] text-[10.5px] font-bold text-center leading-tight">
                Porta de Embarque
              </div>
            </div>
          </div>

          {/* 4. POLTRONAS LEITO 49 a 60 (2 + 1) */}
          <div className="px-2.5 pt-1 pb-2 flex flex-col gap-1.5">
            {LOWER_SEAT_ROWS.map(([leftWin, leftAisle, rightSingle], rowIdx) => (
              <div
                key={`lower-row-${leftWin}`}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_40px_minmax(0,1fr)] gap-x-1.5 items-stretch"
              >
                <div>{renderSeat(leftWin)}</div>
                <div>{renderSeat(leftAisle)}</div>
                <div className="flex items-center justify-center bg-[#E6ECF5]">
                  {(rowIdx === 1 || rowIdx === 2) && (
                    <div className="w-[58%] h-[74%] bg-[#0B1F3A]/85 hatch-floor rounded-[2px]" />
                  )}
                </div>
                <div>{renderSeat(rightSingle)}</div>
              </div>
            ))}
          </div>

          {/* 5. PORTA DO BAGAGEIRO + BAGAGEIRO */}
          <div className="mt-1 px-2.5 pb-2.5 pt-2 border-t border-[#D4DDEA] bg-[#EEF2F8]">
            <div className="flex items-center justify-end mb-2">
              <span className="text-[10.5px] font-bold tracking-wide text-[#0B1F3A] bg-white px-2.5 py-1 rounded border border-[#C6D2E3]">
                PORTA DO BAGAGEIRO →
              </span>
            </div>
            <div className="p-3 bg-white border border-[#C6D2E3] rounded-lg text-center">
              <LuggageIcons />
              <div className="font-display text-sm font-extrabold tracking-widest text-[#0B1F3A]">
                BAGAGEIRO
              </div>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                Compartimento traseiro de bagagens
              </p>
            </div>
          </div>
        </div>

        {/* Rear direction label */}
        <div className="mt-2 text-center text-[11px] font-medium text-[#64748B]">
          Traseira do ônibus
        </div>
      </div>
    </section>
  );
};
