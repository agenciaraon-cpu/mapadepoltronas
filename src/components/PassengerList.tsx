import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_SEATS, DeckType, TripLeg, seatMatchesQuery } from '../data/busData';

interface PassengerListProps {
  activeLeg: TripLeg;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onJumpToSeat: (seatNumber: number, leg: TripLeg) => void;
}

type StatusFilter = 'ocupadas' | 'todas' | 'alteradas' | 'livres';
type DeckFilter = 'todos' | DeckType;

export const PassengerList: React.FC<PassengerListProps> = ({
  activeLeg,
  searchQuery,
  onSearchChange,
  onJumpToSeat,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ocupadas');
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('todos');

  const filteredSeats = useMemo(() => {
    return ALL_SEATS.filter((seat) => {
      if (deckFilter !== 'todos' && seat.deck !== deckFilter) return false;
      if (!seatMatchesQuery(seat, searchQuery)) return false;

      if (statusFilter === 'ocupadas') return Boolean(seat.ida || seat.volta);
      if (statusFilter === 'livres') return !seat.ida && !seat.volta;
      if (statusFilter === 'alteradas') return seat.changed;
      return true;
    });
  }, [deckFilter, searchQuery, statusFilter]);

  return (
    <section
      id="passageiros"
      aria-label="Lista de passageiros por poltrona"
      className="bg-white border border-[#D4DDEA] rounded-2xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-[#E6ECF5] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1F3A]">
              Lista completa por poltrona
            </h2>
            <p className="text-sm text-[#475569] mt-0.5">
              Compare passageiros da ida e da volta em cada assento.
            </p>
          </div>
          <span className="text-xs font-medium text-[#64748B] tabular-nums whitespace-nowrap">
            {filteredSeats.length} de 60 poltronas
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          {/* Status segmented control */}
          <div
            role="tablist"
            aria-label="Filtrar poltronas por situação"
            className="inline-flex items-center p-1 bg-[#F4F6FA] border border-[#E6ECF5] rounded-xl overflow-x-auto"
          >
            {(
              [
                ['ocupadas', 'Ocupadas'],
                ['alteradas', 'Alteradas'],
                ['livres', 'Livres'],
                ['todas', 'Todas'],
              ] as [StatusFilter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={statusFilter === value}
                onClick={() => setStatusFilter(value)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === value
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-[#475569] hover:text-[#0B1F3A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Deck filter */}
          <div
            role="tablist"
            aria-label="Filtrar por andar"
            className="inline-flex items-center p-1 bg-[#F4F6FA] border border-[#E6ECF5] rounded-xl"
          >
            {(
              [
                ['todos', 'Ambos andares'],
                ['superior', 'Superior'],
                ['inferior', 'Inferior'],
              ] as [DeckFilter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={deckFilter === value}
                onClick={() => setDeckFilter(value)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  deckFilter === value
                    ? 'bg-white text-[#0B1F3A] shadow-xs border border-[#D4DDEA]'
                    : 'text-[#475569] hover:text-[#0B1F3A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search input inside list */}
          <div className="relative lg:ml-auto lg:w-64">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filtrar nome ou nº..."
              aria-label="Filtrar lista por nome ou número de poltrona"
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0B1F3A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1F3A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 z-10">
            <tr className="bg-[#F4F6FA] border-b border-[#E6ECF5] text-xs font-semibold text-[#475569]">
              <th className="py-3 px-5">Poltrona</th>
              <th className="py-3 px-4 hidden sm:table-cell">Andar / Classe</th>
              <th className="py-3 px-4">Ida</th>
              <th className="py-3 px-5">Volta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF2F8] text-sm">
            {filteredSeats.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-10 px-5 text-center text-[#64748B]">
                  Nenhuma poltrona encontrada para este filtro.
                </td>
              </tr>
            ) : (
              filteredSeats.map((seat) => (
                <tr
                  key={seat.number}
                  onClick={() => onJumpToSeat(seat.number, activeLeg)}
                  className={`transition-colors cursor-pointer ${
                    seat.changed
                      ? 'bg-[#FFF7F2]/55 hover:bg-[#FFF7F2]'
                      : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  <td className="py-3 px-5 whitespace-nowrap">
                    <span className="font-display font-bold tabular-nums text-[#0B1F3A]">
                      {seat.label}
                    </span>
                    <span className="sm:hidden text-xs text-[#64748B] ml-2">
                      {seat.category}
                    </span>
                  </td>

                  <td className="py-3 px-4 hidden sm:table-cell text-xs text-[#475569] whitespace-nowrap">
                    {seat.deck === 'superior' ? 'Superior' : 'Inferior'}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    {seat.category}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    {seat.position}
                  </td>

                  <td
                    className={`py-3 px-4 ${
                      seat.ida ? 'font-medium text-[#0B1F3A]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {seat.ida ?? 'Livre'}
                  </td>

                  <td
                    className={`py-3 px-5 ${
                      seat.volta
                        ? seat.changed
                          ? 'font-bold text-[#D95316]'
                          : 'font-medium text-[#0B1F3A]'
                        : 'text-[#94A3B8]'
                    }`}
                  >
                    {seat.volta ?? 'Livre'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
