import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PASSENGER_CHANGES, TripLeg, formatSeatNumber } from '../data/busData';

interface ChangesTableProps {
  onJumpToSeat: (seatNumber: number, leg: TripLeg) => void;
}

export const ChangesTable: React.FC<ChangesTableProps> = ({ onJumpToSeat }) => {
  return (
    <section
      id="alteracoes"
      aria-label="Alterações entre ida e volta"
      className="bg-white border border-[#D4DDEA] rounded-2xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-[#E6ECF5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1F3A]">
            Alterações entre ida e volta
          </h2>
          <p className="text-sm text-[#475569] mt-0.5">
            Toque em qualquer poltrona para localizá-la imediatamente no mapa.
          </p>
        </div>
        <span className="text-xs font-medium text-[#64748B] tabular-nums whitespace-nowrap">
          {PASSENGER_CHANGES.length} registros identificados
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F4F6FA] border-b border-[#E6ECF5] text-xs font-semibold text-[#475569]">
              <th className="py-3 px-5">Passageiro</th>
              <th className="py-3 px-4">Ida</th>
              <th className="py-3 px-2 w-8" aria-hidden="true" />
              <th className="py-3 px-5">Volta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF2F8] text-sm">
            {PASSENGER_CHANGES.map((item) => (
              <tr
                key={item.passenger}
                className="hover:bg-[#F8FAFC] transition-colors"
              >
                <td className="py-3.5 px-5 font-semibold text-[#0B1F3A] whitespace-nowrap">
                  {item.passenger}
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  {item.idaSeats.length === 0 ? (
                    <span className="text-[#94A3B8] font-medium">—</span>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.idaSeats.map((seatNum) => (
                        <button
                          key={`ida-${item.passenger}-${seatNum}`}
                          type="button"
                          onClick={() => onJumpToSeat(seatNum, 'ida')}
                          className="inline-flex items-center px-2.5 py-1 text-xs font-bold tabular-nums rounded-md bg-[#E6ECF5] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors cursor-pointer"
                        >
                          {formatSeatNumber(seatNum)}
                        </button>
                      ))}
                    </div>
                  )}
                </td>

                <td className="py-3.5 px-2 text-center text-[#94A3B8]">
                  <ArrowRight className="w-4 h-4 inline-block" aria-hidden="true" />
                </td>

                <td className="py-3.5 px-5 whitespace-nowrap">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.voltaSeats.map((seatNum) => (
                      <button
                        key={`volta-${item.passenger}-${seatNum}`}
                        type="button"
                        onClick={() => onJumpToSeat(seatNum, 'volta')}
                        className="inline-flex items-center px-2.5 py-1 text-xs font-bold tabular-nums rounded-md bg-[#FFF7F2] border border-[#F26522]/40 text-[#D95316] hover:bg-[#F26522] hover:text-white transition-colors cursor-pointer"
                      >
                        {formatSeatNumber(seatNum)}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
