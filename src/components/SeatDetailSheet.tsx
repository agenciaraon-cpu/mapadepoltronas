import React, { useEffect } from 'react';
import { ArrowLeftRight, Check, Link2, X } from 'lucide-react';
import { SeatRecord, TripLeg } from '../data/busData';

interface SeatDetailSheetProps {
  seat: SeatRecord | null;
  activeLeg: TripLeg;
  onClose: () => void;
  onSwitchLeg: (leg: TripLeg) => void;
  onCopySeatLink: (seatNumber: number, leg: TripLeg) => void;
  copiedSeat: number | null;
}

export const SeatDetailSheet: React.FC<SeatDetailSheetProps> = ({
  seat,
  activeLeg,
  onClose,
  onSwitchLeg,
  onCopySeatLink,
  copiedSeat,
}) => {
  useEffect(() => {
    if (!seat) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [seat, onClose]);

  if (!seat) return null;

  const isCopied = copiedSeat === seat.number;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#07152B]/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="seat-detail-title"
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#D4DDEA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden">
          <div className="w-10 h-1 bg-[#CBD5E1] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#E6ECF5]">
          <div>
            <h3
              id="seat-detail-title"
              className="font-display text-2xl font-extrabold text-[#0B1F3A] tabular-nums leading-tight"
            >
              Poltrona {seat.label}
            </h3>
            <p className="text-xs font-medium text-[#475569] mt-1">
              {seat.deck === 'superior' ? 'Andar Superior' : 'Andar Inferior'}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {seat.category}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {seat.position}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da poltrona"
            className="flex items-center justify-center w-10 h-10 rounded-full text-[#475569] hover:bg-[#F4F6FA] hover:text-[#0B1F3A] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {seat.changed && (
            <div className="flex items-start gap-2.5 px-3.5 py-2.5 bg-[#FFF7F2] border border-[#F26522]/40 rounded-xl text-xs text-[#9A3412]">
              <ArrowLeftRight className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
              <p className="leading-snug font-medium">
                Esta poltrona possui alteração de passageiro entre a viagem de ida e a viagem de volta.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Ida card */}
            <button
              type="button"
              onClick={() => onSwitchLeg('ida')}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                activeLeg === 'ida'
                  ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                  : 'bg-[#F8FAFC] border-[#D4DDEA] text-[#0B1F3A] hover:border-[#0B1F3A]/40'
              }`}
            >
              <div
                className={`text-[11px] font-semibold tracking-wide uppercase ${
                  activeLeg === 'ida' ? 'text-[#F68148]' : 'text-[#64748B]'
                }`}
              >
                Viagem de Ida
              </div>
              <div className="font-display text-lg font-bold mt-1 leading-snug break-words">
                {seat.ida ?? 'Livre'}
              </div>
              {activeLeg === 'ida' && (
                <div className="text-[11px] text-[#C7D4E8] mt-1">Exibindo no mapa</div>
              )}
            </button>

            {/* Volta card */}
            <button
              type="button"
              onClick={() => onSwitchLeg('volta')}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                activeLeg === 'volta'
                  ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                  : 'bg-[#F8FAFC] border-[#D4DDEA] text-[#0B1F3A] hover:border-[#0B1F3A]/40'
              }`}
            >
              <div
                className={`text-[11px] font-semibold tracking-wide uppercase ${
                  activeLeg === 'volta' ? 'text-[#F68148]' : 'text-[#64748B]'
                }`}
              >
                Viagem de Volta
              </div>
              <div className="font-display text-lg font-bold mt-1 leading-snug break-words">
                {seat.volta ?? 'Livre'}
              </div>
              {activeLeg === 'volta' && (
                <div className="text-[11px] text-[#C7D4E8] mt-1">Exibindo no mapa</div>
              )}
            </button>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#F8FAFC] border-t border-[#E6ECF5]">
          <button
            type="button"
            onClick={() => onCopySeatLink(seat.number, activeLeg)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#F26522] text-white hover:bg-[#D95316] transition-colors cursor-pointer whitespace-nowrap flex-1 sm:flex-none"
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4" />
                Link copiado
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" />
                Copiar link da poltrona
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#CBD5E1] bg-white text-[#0B1F3A] hover:bg-[#F4F6FA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
