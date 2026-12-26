import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { SeatRecord, TripLeg } from '../data/busData';

interface SeatCellProps {
  seat: SeatRecord;
  leg: TripLeg;
  selectedSeat: number | null;
  highlightedOnlyChanges: boolean;
  isSearchMatch: boolean;
  hasActiveSearch: boolean;
  onSelect: (seatNumber: number) => void;
  size?: 'standard' | 'leito';
}

export const SeatCell: React.FC<SeatCellProps> = ({
  seat,
  leg,
  selectedSeat,
  highlightedOnlyChanges,
  isSearchMatch,
  hasActiveSearch,
  onSelect,
  size = 'standard',
}) => {
  const passenger = leg === 'ida' ? seat.ida : seat.volta;
  const isOccupied = Boolean(passenger);
  const isSelected = selectedSeat === seat.number;
  const isDimmedBySearch = hasActiveSearch && !isSearchMatch;
  const isDimmedByChangeFilter = highlightedOnlyChanges && !seat.changed;
  const isDimmed = isDimmedBySearch || isDimmedByChangeFilter;

  const isLeito = size === 'leito';

  let containerClass = '';
  if (isSelected) {
    containerClass =
      'bg-[#F26522] border-[#D95316] text-white ring-2 ring-[#F26522]/40 ring-offset-1 shadow-sm seat-highlight-pulse z-10';
  } else if (hasActiveSearch && isSearchMatch) {
    containerClass =
      'bg-[#FFF7F2] border-[#F26522] text-[#0B1F3A] ring-2 ring-[#F26522]/50 shadow-sm z-10';
  } else if (highlightedOnlyChanges && seat.changed) {
    containerClass =
      'bg-[#FFF7F2] border-[#F26522] text-[#0B1F3A] hover:bg-[#FDECE2] shadow-xs';
  } else if (isOccupied) {
    containerClass =
      'bg-[#0B1F3A] border-[#0B1F3A] text-white hover:bg-[#122E54]';
  } else {
    containerClass =
      'bg-white border-dashed border-[#B9C6D8] text-[#64748B] hover:border-[#0B1F3A]/50 hover:bg-[#F4F6FA]';
  }

  return (
    <button
      type="button"
      id={`seat-${seat.number}`}
      onClick={() => onSelect(seat.number)}
      aria-label={`Poltrona ${seat.label}, ${seat.category}, ${seat.position}, ${
        passenger ? `ocupada por ${passenger}` : 'livre'
      }${seat.changed ? ', com alteração entre ida e volta' : ''}`}
      className={`group relative flex flex-col justify-between w-full text-left border rounded-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-1 ${
        isLeito ? 'min-h-[60px] p-2' : 'min-h-[52px] px-1.5 py-1.5'
      } ${containerClass} ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
    >
      <div className="flex items-center justify-between gap-1 w-full">
        <span
          className={`font-display tabular-nums leading-none font-bold ${
            isLeito ? 'text-[12px]' : 'text-[11px]'
          } ${
            isSelected
              ? 'text-white'
              : isOccupied && !(hasActiveSearch && isSearchMatch) && !(highlightedOnlyChanges && seat.changed)
                ? 'text-[#F68148]'
                : isOccupied
                  ? 'text-[#D95316]'
                  : 'text-[#64748B]'
          }`}
        >
          {seat.label}
        </span>

        {seat.changed && (
          <span
            title="Alteração entre ida e volta"
            className={`inline-flex items-center justify-center shrink-0 ${
              isSelected ? 'text-white' : 'text-[#F26522]'
            }`}
          >
            <ArrowLeftRight className="w-3 h-3" strokeWidth={2.4} />
          </span>
        )}
      </div>

      <div
        className={`w-full leading-[1.15] break-words ${
          isLeito ? 'text-[12px] sm:text-[13px]' : 'text-[10.5px] sm:text-[11.5px]'
        } ${
          isOccupied
            ? isSelected
              ? 'font-bold text-white'
              : hasActiveSearch && isSearchMatch
                ? 'font-bold text-[#0B1F3A]'
                : highlightedOnlyChanges && seat.changed
                  ? 'font-bold text-[#0B1F3A]'
                  : 'font-semibold text-white'
            : 'font-normal text-[#94A3B8]'
        }`}
      >
        {passenger ?? 'Livre'}
      </div>
    </button>
  );
};
