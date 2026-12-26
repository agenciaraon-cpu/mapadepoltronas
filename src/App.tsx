import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Bus,
  Check,
  Link2,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  ALL_SEATS,
  BUS_AMENITIES,
  BUS_OPTIONAL_AMENITIES,
  SEAT_MAP,
  TRIP_INFO,
  TripLeg,
  seatMatchesQuery,
} from './data/busData';
import { UpperDeckMap } from './components/UpperDeckMap';
import { LowerDeckMap } from './components/LowerDeckMap';
import { ChangesTable } from './components/ChangesTable';
import { PassengerList } from './components/PassengerList';
import { SeatDetailSheet } from './components/SeatDetailSheet';

type MobileDeckView = 'ambos' | 'superior' | 'inferior';

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [leg, setLeg] = useState<TripLeg>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('trecho') === 'volta' ? 'volta' : 'ida';
  });

  const [selectedSeat, setSelectedSeat] = useState<number | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const seatParam = Number(params.get('poltrona'));
    return seatParam >= 1 && seatParam <= 60 ? seatParam : null;
  });

  const [detailSeat, setDetailSeat] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightChanges, setHighlightChanges] = useState(false);
  const [mobileDeck, setMobileDeck] = useState<MobileDeckView>('ambos');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSeat, setCopiedSeat] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Sync URL query parameters so links can share the exact leg/seat cleanly
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('trecho', leg);
    if (selectedSeat !== null) {
      url.searchParams.set('poltrona', String(selectedSeat));
    } else {
      url.searchParams.delete('poltrona');
    }
    window.history.replaceState({}, '', url.toString());
  }, [leg, selectedSeat]);

  const stats = useMemo(() => {
    const occupied = ALL_SEATS.filter((s) => (leg === 'ida' ? s.ida : s.volta)).length;
    const free = ALL_SEATS.length - occupied;
    const changed = ALL_SEATS.filter((s) => s.changed).length;
    return { occupied, free, total: ALL_SEATS.length, changed };
  }, [leg]);

  const matchedSeats = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return ALL_SEATS.filter((s) => seatMatchesQuery(s, searchQuery));
  }, [searchQuery]);

  const handleSelectSeatOnMap = useCallback((seatNumber: number) => {
    setSelectedSeat(seatNumber);
    setDetailSeat(seatNumber);
  }, []);

  const handleJumpToSeat = useCallback(
    (seatNumber: number, targetLeg: TripLeg) => {
      setLeg(targetLeg);
      setSelectedSeat(seatNumber);
      setDetailSeat(seatNumber);
      if (seatNumber <= 48 && mobileDeck === 'inferior') {
        setMobileDeck('superior');
      } else if (seatNumber >= 49 && mobileDeck === 'superior') {
        setMobileDeck('inferior');
      }
      window.setTimeout(() => {
        const el = document.getElementById(`seat-${seatNumber}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 60);
    },
    [mobileDeck]
  );

  const handleCopyMainLink = useCallback(async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('trecho', leg);
    url.searchParams.delete('poltrona');
    const ok = await copyTextSafely(url.toString());
    if (ok) {
      setCopiedLink(true);
      showToast('Link do mapa copiado! Compartilhe no WhatsApp.');
      window.setTimeout(() => setCopiedLink(false), 2400);
    } else {
      showToast('Copie o endereço diretamente da barra do navegador.');
    }
  }, [leg, showToast]);

  const handleCopySeatLink = useCallback(
    async (seatNumber: number, targetLeg: TripLeg) => {
      const url = new URL(window.location.href);
      url.searchParams.set('trecho', targetLeg);
      url.searchParams.set('poltrona', String(seatNumber));
      const ok = await copyTextSafely(url.toString());
      if (ok) {
        setCopiedSeat(seatNumber);
        showToast(`Link da poltrona ${String(seatNumber).padStart(2, '0')} copiado.`);
        window.setTimeout(() => setCopiedSeat(null), 2400);
      } else {
        showToast('Não foi possível copiar o link automaticamente.');
      }
    },
    [showToast]
  );

  const activeDetailSeat = detailSeat !== null ? SEAT_MAP[detailSeat] ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#0B1F3A]">
      {/* TOP BAR — Clean 3-zone contract */}
      <header className="sticky top-0 z-30 bg-[#0B1F3A] text-white border-b border-[#1B4072]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#topo"
            className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {TRIP_INFO.brand}
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#C7D4E8]"
          >
            <a
              href="#mapa"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Mapa
            </a>
            <a
              href="#alteracoes"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Alterações
            </a>
            <a
              href="#passageiros"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Passageiros
            </a>
            <a
              href="#comodidades"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Ônibus
            </a>
          </nav>

          <button
            type="button"
            onClick={handleCopyMainLink}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#F26522] text-white hover:bg-[#D95316] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" />
                Link copiado
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                Copiar Link
              </>
            )}
          </button>
        </div>
      </header>

      {/* HERO BANNER */}
      <section id="topo" className="bg-[#0B1F3A] text-white pb-8 pt-6 sm:pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-medium text-[#F68148] mb-1.5">
                {TRIP_INFO.brand}
                <span className="mx-2 text-white/35" aria-hidden="true">·</span>
                {TRIP_INFO.subtitle}
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.12]"
                style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.65rem)', textWrap: 'balance' }}
              >
                {TRIP_INFO.title}
              </h1>
              <p className="text-sm text-[#C7D4E8] mt-2.5 leading-relaxed">
                Consulte o número da sua poltrona e o nome de cada passageiro na viagem de ida e na viagem de volta.
                <span className="hidden sm:inline"> Clique em qualquer poltrona para comparar os dois trechos.</span>
              </p>
            </div>

            {/* Clean inline summary numbers (no boxed pill cards) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm border-t border-white/15 pt-4 lg:border-t-0 lg:pt-0 shrink-0">
              <div>
                <div className="text-xs text-[#C7D4E8]">Ocupadas ({leg === 'ida' ? 'Ida' : 'Volta'})</div>
                <div className="font-display text-2xl font-extrabold tabular-nums text-white leading-tight">
                  {stats.occupied}
                </div>
              </div>
              <div className="h-8 w-px bg-white/15 hidden sm:block" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#C7D4E8]">Livres</div>
                <div className="font-display text-2xl font-extrabold tabular-nums text-white leading-tight">
                  {stats.free}
                </div>
              </div>
              <div className="h-8 w-px bg-white/15 hidden sm:block" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#C7D4E8]">Total</div>
                <div className="font-display text-2xl font-extrabold tabular-nums text-[#F68148] leading-tight">
                  {stats.total}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 -mt-4 pb-16 space-y-8">
        {/* CONTROLS TOOLBAR */}
        <section
          aria-label="Controles do mapa de poltronas"
          className="bg-white border border-[#D4DDEA] rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3.5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            {/* Ida / Volta Switch */}
            <div
              role="tablist"
              aria-label="Selecionar trecho da viagem"
              className="grid grid-cols-2 p-1 bg-[#E6ECF5] rounded-xl w-full sm:w-auto sm:min-w-[290px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={leg === 'ida'}
                onClick={() => setLeg('ida')}
                className={`min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  leg === 'ida'
                    ? 'bg-[#F26522] text-white shadow-xs'
                    : 'text-[#0B1F3A] hover:bg-white/60'
                }`}
              >
                Viagem de Ida
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leg === 'volta'}
                onClick={() => setLeg('volta')}
                className={`min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  leg === 'volta'
                    ? 'bg-[#F26522] text-white shadow-xs'
                    : 'text-[#0B1F3A] hover:bg-white/60'
                }`}
              >
                Viagem de Volta
              </button>
            </div>

            {/* Search Input */}
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar seu nome ou número da poltrona..."
                aria-label="Buscar passageiro ou número da poltrona"
                className="w-full min-h-[44px] pl-10 pr-10 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0B1F3A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full text-[#64748B] hover:bg-[#E6ECF5] hover:text-[#0B1F3A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Highlight changes toggle */}
            <button
              type="button"
              onClick={() => setHighlightChanges((prev) => !prev)}
              aria-pressed={highlightChanges}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                highlightChanges
                  ? 'bg-[#FFF7F2] border-[#F26522] text-[#D95316]'
                  : 'bg-white border-[#CBD5E1] text-[#0B1F3A] hover:bg-[#F4F6FA]'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              Destacar alterações
            </button>
          </div>

          {/* Search quick feedback */}
          {searchQuery.trim() && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EEF2F8] text-xs text-[#475569]">
              <span className="font-semibold text-[#0B1F3A]">
                {matchedSeats.length === 0
                  ? 'Nenhum resultado encontrado.'
                  : `${matchedSeats.length} poltrona(s) encontrada(s):`}
              </span>
              {matchedSeats.slice(0, 8).map((s) => (
                <button
                  key={`match-${s.number}`}
                  type="button"
                  onClick={() => handleJumpToSeat(s.number, leg)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFF7F2] border border-[#F26522]/40 text-[#0B1F3A] hover:bg-[#F26522] hover:text-white transition-colors font-semibold cursor-pointer tabular-nums"
                >
                  <span>{s.label}</span>
                  <span className="font-normal opacity-80">
                    {(leg === 'ida' ? s.ida : s.volta) ?? 'Livre'}
                  </span>
                </button>
              ))}
              {matchedSeats.length > 8 && (
                <span className="text-[#64748B]">+{matchedSeats.length - 8} mais</span>
              )}
            </div>
          )}

          {/* Legend + mobile deck switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-[#EEF2F8]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#334155]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[3px] bg-[#0B1F3A] inline-block" aria-hidden="true" />
                Ocupada
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[3px] bg-white border border-dashed border-[#94A3B8] inline-block" aria-hidden="true" />
                Livre
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#F26522]" aria-hidden="true" />
                Alterada entre ida e volta
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[3px] bg-[#F26522] inline-block" aria-hidden="true" />
                Selecionada
              </span>
            </div>

            {/* Mobile deck selector */}
            <div className="inline-flex lg:hidden items-center p-1 bg-[#F4F6FA] border border-[#E6ECF5] rounded-lg self-start">
              {(
                [
                  ['ambos', 'Ambos'],
                  ['superior', 'Superior'],
                  ['inferior', 'Inferior'],
                ] as [MobileDeckView, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMobileDeck(value)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    mobileDeck === value
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#475569] hover:text-[#0B1F3A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BUS SEAT MAPS (Side by side on desktop mirroring original blueprint) */}
        <div
          id="mapa"
          className={`grid grid-cols-1 gap-6 items-start ${
            mobileDeck === 'ambos' ? 'lg:grid-cols-2' : 'lg:grid-cols-2'
          }`}
        >
          <div className={mobileDeck === 'inferior' ? 'hidden lg:block' : 'block'}>
            <UpperDeckMap
              leg={leg}
              selectedSeat={selectedSeat}
              highlightedOnlyChanges={highlightChanges}
              searchQuery={searchQuery}
              onSelectSeat={handleSelectSeatOnMap}
            />
          </div>

          <div className={mobileDeck === 'superior' ? 'hidden lg:block' : 'block'}>
            <LowerDeckMap
              leg={leg}
              selectedSeat={selectedSeat}
              highlightedOnlyChanges={highlightChanges}
              searchQuery={searchQuery}
              onSelectSeat={handleSelectSeatOnMap}
            />
          </div>
        </div>

        {/* CHANGES TABLE */}
        <ChangesTable onJumpToSeat={handleJumpToSeat} />

        {/* FULL PASSENGER LIST */}
        <PassengerList
          activeLeg={leg}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onJumpToSeat={handleJumpToSeat}
        />

        {/* BUS STRUCTURE & AMENITIES (from original blueprint header) */}
        <section
          id="comodidades"
          aria-label="Estrutura e serviços do ônibus"
          className="bg-white border border-[#D4DDEA] rounded-2xl p-5 sm:p-6"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <Bus className="w-5 h-5 text-[#F26522]" aria-hidden="true" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1F3A]">
              Estrutura e serviços do ônibus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-[#0B1F3A] mb-2.5">
                Serviços oferecidos
              </h3>
              <ul className="space-y-1.5 text-sm text-[#334155]">
                {BUS_AMENITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#F26522] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[#0B1F3A] mb-2.5">
                  Opcionais
                </h3>
                <ul className="space-y-1.5 text-sm text-[#334155]">
                  {BUS_OPTIONAL_AMENITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#0B1F3A] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E6ECF5] text-sm text-[#475569] space-y-1">
                <p>
                  <strong className="text-[#0B1F3A]">Andar superior:</strong> poltronas 01 a 48 (Semileito), escada, geladeiras, DVD/Vídeo e banheiro traseiro.
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Andar inferior:</strong> poltronas 49 a 60 (Leito), cabine do motorista, sala VIP com sofá e mesa de jogos, cama do motorista, WC, geladeira, escada e bagageiro traseiro.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B1F3A] text-[#C7D4E8] border-t border-[#1B4072]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="text-center sm:text-left">
            <span className="font-display font-bold text-white">{TRIP_INFO.brand}</span>
            <span className="mx-2 text-white/30" aria-hidden="true">·</span>
            <span>{TRIP_INFO.title}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyMainLink}
            className="inline-flex items-center gap-1.5 text-[#F68148] hover:text-white transition-colors font-semibold cursor-pointer whitespace-nowrap"
          >
            <Link2 className="w-4 h-4" />
            Compartilhar link do mapa
          </button>
        </div>
      </footer>

      {/* SEAT DETAIL SHEET */}
      <SeatDetailSheet
        seat={activeDetailSeat}
        activeLeg={leg}
        onClose={() => setDetailSeat(null)}
        onSwitchLeg={(targetLeg) => setLeg(targetLeg)}
        onCopySeatLink={handleCopySeatLink}
        copiedSeat={copiedSeat}
      />

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-medium shadow-xl border border-[#F26522]/60 flex items-center gap-2 whitespace-nowrap max-w-[92vw]"
        >
          <Check className="w-4 h-4 text-[#F68148] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
