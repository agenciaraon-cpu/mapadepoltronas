import React from 'react';
import { MonitorPlay, Snowflake, ArrowDownUp } from 'lucide-react';
import {
  SEAT_MAP,
  TripLeg,
  UPPER_LEFT_ROWS,
  UPPER_RIGHT_BOTTOM_ROWS,
  UPPER_RIGHT_TOP_ROWS,
  seatMatchesQuery,
} from '../data/busData';
import { SeatCell } from './SeatCell';

interface UpperDeckMapProps {
  leg: TripLeg;
  selectedSeat: number | null;
  highlightedOnlyChanges: boolean;
  searchQuery: string;
  onSelectSeat: (seatNumber: number) => void;
}

const AisleBlock: React.FC<{ hasHatch?: boolean }> = ({ hasHatch = false }) => (
  <div className="relative flex items-center justify-center w-full h-full bg-[#E6ECF5]">
    {hasHatch && (
      <div className="w-[62%] h-[78%] rounded-[2px] bg-[#0B1F3A]/85 hatch-floor" />
    )}
  </div>
);

export const UpperDeckMap: React.FC<UpperDeckMapProps> = ({
  leg,
  selectedSeat,
  highlightedOnlyChanges,
  searchQuery,
  onSelectSeat,
}) => {
  const hasActiveSearch = searchQuery.trim().length > 0;
  const upperSeats = Array.from({ length: 48 }, (_, i) => SEAT_MAP[i + 1]);
  const occupiedCount = upperSeats.filter((s) => (leg === 'ida' ? s.ida : s.volta)).length;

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
        size="standard"
      />
    );
  };

  // Row index helpers (0-based across 14 rows total)
  // 0..2  : top right pairs (04/03, 08/07, 12/11)
  // 3     : ESCADA (cols 3-5)
  // 4..5  : DVD/VIDEO + GELADEIRA (cols 4-5)
  // 6..12 : bottom right pairs (20/19 .. 44/43)
  // 13    : rear GELADEIRA + WC/TOILET (cols 3-5)
  const hatchedRows = new Set([1, 4, 5, 8, 10]);

  return (
    <section
      aria-label="Andar Superior — Semileito"
      className="flex flex-col bg-white border border-[#D4DDEA] rounded-2xl overflow-hidden"
    >
      {/* Deck Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-[#0B1F3A] text-white">
        <div className="min-w-0">
          <h2 className="font-display text-base sm:text-lg font-bold leading-tight">
            Andar Superior — Semileito
          </h2>
          <p className="text-xs text-[#C7D4E8] mt-0.5 tabular-nums">
            Poltronas 01 a 48 · {occupiedCount} ocupadas · {48 - occupiedCount} livres
          </p>
        </div>
        <span className="text-xs font-medium text-[#F68148] whitespace-nowrap shrink-0">
          2 + 2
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

        {/* Exact 5-column × 14-row grid mirroring the original diagram */}
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_28px_minmax(0,1fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_36px_minmax(0,1fr)_minmax(0,1fr)] gap-x-1 gap-y-1.5 p-2 sm:p-2.5 bg-[#F8FAFC] border border-[#D4DDEA] rounded-b-xl">
          {UPPER_LEFT_ROWS.map(([leftNum, rightNum], rowIndex) => {
            const topRight = rowIndex < 3 ? UPPER_RIGHT_TOP_ROWS[rowIndex] : null;
            const bottomRight =
              rowIndex >= 6 && rowIndex <= 12
                ? UPPER_RIGHT_BOTTOM_ROWS[rowIndex - 6]
                : null;

            return (
              <React.Fragment key={`upper-row-${rowIndex}`}>
                {/* Left Bank (cols 1-2) */}
                <div>{renderSeat(leftNum)}</div>
                <div>{renderSeat(rightNum)}</div>

                {/* Center Aisle + Special Right Structures */}
                {rowIndex === 3 ? (
                  /* ESCADA spanning cols 3–5 matching original layout */
                  <div className="col-span-3 flex items-center justify-between px-2.5 py-1.5 bg-[#F26522] text-white rounded-md border border-[#D95316] min-h-[52px]">
                    <div className="flex items-center gap-1.5 mx-auto">
                      <ArrowDownUp className="w-4 h-4 shrink-0" />
                      <span className="font-display text-xs sm:text-[13px] font-bold tracking-wide">
                        ESCADA
                      </span>
                    </div>
                  </div>
                ) : rowIndex === 4 ? (
                  <>
                    <AisleBlock hasHatch={hatchedRows.has(rowIndex)} />
                    {/* DVD/VIDEO + GELADEIRA spanning cols 4–5 and rows 5–6 */}
                    <div className="col-span-2 row-span-2 flex flex-col justify-between p-2 bg-[#EEF2F8] border border-[#0B1F3A]/30 rounded-md min-h-[110px]">
                      <div className="flex items-center justify-center gap-1.5 text-[#0B1F3A]">
                        <MonitorPlay className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                        <span className="font-display text-[11px] font-bold leading-tight text-center">
                          DVD / VÍDEO
                        </span>
                      </div>
                      <div className="flex items-center gap-2 px-2 py-2 bg-white border border-[#C6D2E3] rounded">
                        <Snowflake className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                        <span className="text-[10.5px] font-semibold text-[#0B1F3A] leading-tight">
                          Geladeira / Frigobar
                        </span>
                      </div>
                      <div className="h-1 w-full bg-[#F26522]/85 rounded-full" />
                    </div>
                  </>
                ) : rowIndex === 5 ? (
                  <AisleBlock hasHatch={hatchedRows.has(rowIndex)} />
                ) : rowIndex === 13 ? (
                  /* Rear Row: GELADEIRA + WC / TOILET aligned with 47/48 */
                  <div className="col-span-3 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] gap-1.5 min-h-[52px]">
                    <div className="flex flex-col items-center justify-center px-1 py-1 bg-white border border-[#0B1F3A]/35 rounded-md text-[#0B1F3A]">
                      <Snowflake className="w-3.5 h-3.5 text-[#0B1F3A] mb-0.5" />
                      <span className="text-[9.5px] sm:text-[10px] font-bold leading-none text-center">
                        Geladeira
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-2 px-2 py-1 bg-[#122E54] border border-[#0B1F3A] rounded-md text-white">
                      <div className="flex flex-col items-center leading-tight">
                        <span className="font-display text-xs font-extrabold tracking-wide">
                          WC
                        </span>
                        <span className="text-[9.5px] text-[#C7D4E8] font-medium">
                          Toilet
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <AisleBlock hasHatch={hatchedRows.has(rowIndex)} />
                    {topRight && (
                      <>
                        <div>{renderSeat(topRight[0])}</div>
                        <div>{renderSeat(topRight[1])}</div>
                      </>
                    )}
                    {bottomRight && (
                      <>
                        <div>{renderSeat(bottomRight[0])}</div>
                        <div>{renderSeat(bottomRight[1])}</div>
                      </>
                    )}
                  </>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Rear direction label */}
        <div className="mt-2 text-center text-[11px] font-medium text-[#64748B]">
          Traseira do ônibus
        </div>
      </div>
    </section>
  );
};
