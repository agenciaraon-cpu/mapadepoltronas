import React, { useState } from 'react';
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Info,
  Instagram,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  TRIP_CONTACTS,
  TRIP_DATE_RANGE,
  TRIP_HIGHLIGHTS,
  TRIP_QUOTE,
  TRIP_SCHEDULE,
  TripDay,
} from '../data/tripSchedule';

const StatusLabel: React.FC<{ status?: 'incluso' | 'nao-incluso' | 'opcional' }> = ({
  status,
}) => {
  if (!status) return null;
  if (status === 'incluso') {
    return (
      <span className="text-[11px] font-bold text-[#0F5132] bg-[#E7F6EC] px-2 py-0.5 rounded whitespace-nowrap shrink-0">
        Incluso
      </span>
    );
  }
  if (status === 'opcional') {
    return (
      <span className="text-[11px] font-bold text-[#D95316] bg-[#FFF7F2] border border-[#F26522]/30 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
        Opcional
      </span>
    );
  }
  return (
    <span className="text-[11px] font-medium text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded whitespace-nowrap shrink-0">
      Não incluso
    </span>
  );
};

const DayCard: React.FC<{ day: TripDay; defaultExpanded?: boolean }> = ({
  day,
  defaultExpanded = true,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className="border border-[#D4DDEA] rounded-2xl overflow-hidden bg-white">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 bg-[#0B1F3A] text-white text-left hover:bg-[#122E54] transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#F68148]">
            <span>{day.dayLabel}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{day.fullDate}</span>
            <span aria-hidden="true" className="text-white/30 hidden sm:inline">·</span>
            <span className="text-[#C7D4E8] hidden sm:inline">{day.locationTag}</span>
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-white mt-0.5 leading-snug">
            {day.title}
          </h3>
        </div>
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white shrink-0">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {expanded && (
        <div className="p-0">
          <ul className="divide-y divide-[#EEF2F8]">
            {day.items.map((item, idx) => (
              <li
                key={`${day.id}-${idx}`}
                className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 px-5 py-3 text-sm hover:bg-[#F8FAFC] transition-colors"
              >
                <span className="font-display font-bold tabular-nums text-[#D95316] sm:w-20 shrink-0 text-[13px]">
                  {item.time}
                </span>
                <div className="flex-1 flex flex-wrap items-center justify-between gap-2 text-[#0B1F3A]">
                  <span className="leading-snug">{item.description}</span>
                  <StatusLabel status={item.status} />
                </div>
              </li>
            ))}
          </ul>

          {(day.tips || day.notes) && (
            <div className="px-5 py-3 bg-[#FFF7F2] border-t border-[#F26522]/25 text-xs sm:text-[13px] text-[#7C2D12] space-y-1">
              {day.tips && (
                <p>
                  <strong className="text-[#9A3412]">Dicas:</strong> {day.tips}
                </p>
              )}
              {day.notes && (
                <p>
                  <strong className="text-[#9A3412]">Observação:</strong> {day.notes}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export const TripInfoSection: React.FC = () => {
  const [selectedDayId, setSelectedDayId] = useState<string>('todos');

  const visibleDays =
    selectedDayId === 'todos'
      ? TRIP_SCHEDULE
      : TRIP_SCHEDULE.filter((d) => d.id === selectedDayId);

  return (
    <section
      id="informacoes"
      aria-label="Informações e programação oficial da viagem"
      className="bg-white border border-[#D4DDEA] rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-5 sm:px-6 bg-gradient-to-r from-[#0B1F3A] to-[#122E54] text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F68148] mb-1">
            <CalendarDays className="w-4 h-4" />
            <span>Programação Oficial · {TRIP_DATE_RANGE}</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
            Informações da Viagem
          </h2>
          <p className="text-sm text-[#C7D4E8] mt-1">
            Roteiro completo dia a dia, horários de embarque, hotéis, passeios e dicas.
          </p>
        </div>

        {/* Contact links */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {TRIP_CONTACTS.phones.map((phone) => (
            <a
              key={phone.wa}
              href={`https://wa.me/${phone.wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-[#F26522] text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#F68148]" />
              {phone.label}
            </a>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Highlights grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-5 border-b border-[#E6ECF5]">
          {TRIP_HIGHLIGHTS.map((h) => (
            <div key={h.label} className="space-y-0.5">
              <div className="text-xs font-medium text-[#64748B]">{h.label}</div>
              <div className="font-display text-base font-extrabold text-[#0B1F3A] tabular-nums">
                {h.value}
              </div>
              <div className="text-xs text-[#475569] leading-snug">{h.detail}</div>
            </div>
          ))}
        </div>

        {/* Day filter tabs */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
            <Info className="w-3.5 h-3.5 text-[#F26522]" />
            <span>Selecione um dia ou veja o roteiro completo:</span>
          </div>
          <div
            role="tablist"
            aria-label="Filtrar programação por dia"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDayId === 'todos'}
              onClick={() => setSelectedDayId('todos')}
              className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDayId === 'todos'
                  ? 'bg-[#F26522] text-white'
                  : 'bg-[#F4F6FA] text-[#0B1F3A] hover:bg-[#E6ECF5]'
              }`}
            >
              Todos os dias
            </button>
            {TRIP_SCHEDULE.map((day) => (
              <button
                key={`tab-${day.id}`}
                type="button"
                role="tab"
                aria-selected={selectedDayId === day.id}
                onClick={() => setSelectedDayId(day.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  selectedDayId === day.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-[#F4F6FA] text-[#334155] hover:bg-[#E6ECF5]'
                }`}
              >
                {day.dayLabel} · {day.shortDate}
              </button>
            ))}
          </div>
        </div>

        {/* Day cards */}
        <div className="space-y-4">
          {visibleDays.map((day) => (
            <DayCard key={`${selectedDayId}-${day.id}`} day={day} defaultExpanded />
          ))}
        </div>

        {/* Quote & Social Channels */}
        <div className="pt-4 border-t border-[#E6ECF5] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-display text-sm sm:text-base font-bold text-[#0B1F3A]">
              “{TRIP_QUOTE}”
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#475569] shrink-0">
            <span className="inline-flex items-center gap-1">
              <Instagram className="w-3.5 h-3.5 text-[#F26522]" />
              {TRIP_CONTACTS.instagram}
            </span>
            <span aria-hidden="true">·</span>
            <span>Facebook: {TRIP_CONTACTS.facebook}</span>
            <span aria-hidden="true">·</span>
            <span>TikTok: {TRIP_CONTACTS.tiktok}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
