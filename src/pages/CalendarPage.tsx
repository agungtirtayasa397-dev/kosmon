import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CalendarEvent } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { formatDateID, formatMonthYearID, formatRupiah } from '../utils/format';

interface CalendarPageProps {
  events: CalendarEvent[];
}

export const CalendarPage: React.FC<CalendarPageProps> = ({ events }) => {
  // Default ke Desember 2026 sesuai data DEMO
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // 0-indexed (11 = Desember)
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  // Senin = 0 ... Minggu = 6
  const rawFirstDay = new Date(viewYear, viewMonth, 1).getDay();
  const leadingEmptyDays = (rawFirstDay + 6) % 7;

  const monthKeyPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
  const monthEvents = events.filter((e) => e.date.startsWith(monthKeyPrefix));
  const displayedEvents = selectedDate
    ? events.filter((e) => e.date === selectedDate)
    : monthEvents;

  const handlePrevMonth = () => {
    setSelectedDate(null);
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setSelectedDate(null);
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const dayCells = Array.from({ length: daysInMonth }, (_, idx) => idx + 1);
  const emptyCells = Array.from({ length: leadingEmptyDays }, (_, idx) => idx);

  return (
    <div className="space-y-5">
      <DemoBanner context="Kalender Jatuh Tempo & Tanggal Keluar" />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Kalender Bulanan */}
        <section className="rounded-xl border border-slate-200 bg-white lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100"
                aria-label="Bulan sebelumnya"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <h2 className="min-w-[140px] text-center text-sm font-semibold text-slate-900">
                {formatMonthYearID(viewYear, viewMonth)}
              </h2>
              <button
                type="button"
                onClick={handleNextMonth}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100"
                aria-label="Bulan berikutnya"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
              <span className="font-medium text-rose-700">Terlambat</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-amber-700">Jatuh tempo</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-600">Tanggal keluar</span>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/70 text-center text-xs font-medium text-slate-500">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => (
              <div key={d} className="py-2.5">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
            {emptyCells.map((idx) => (
              <div key={`empty-${idx}`} className="min-h-[68px] bg-slate-50/40 sm:min-h-[82px]" />
            ))}
            {dayCells.map((day) => {
              const dateKey = `${monthKeyPrefix}-${String(day).padStart(2, '0')}`;
              const dayEvents = events.filter((e) => e.date === dateKey);
              const isSelected = selectedDate === dateKey;

              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => setSelectedDate(isSelected ? null : dateKey)}
                  className={`flex min-h-[68px] flex-col items-start p-1.5 text-left transition-colors sm:min-h-[82px] sm:p-2 ${
                    isSelected
                      ? 'bg-slate-900/5 ring-2 ring-inset ring-slate-900'
                      : dayEvents.length > 0
                      ? 'bg-white hover:bg-slate-50'
                      : 'bg-white hover:bg-slate-50/60'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      dayEvents.length > 0
                        ? 'font-semibold text-slate-900'
                        : 'text-slate-500'
                    }`}
                  >
                    {day}
                  </span>
                  <div className="mt-1 w-full space-y-1">
                    {dayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className={`truncate rounded px-1 py-0.5 font-mono text-[10px] font-medium ${
                          ev.type === 'terlambat'
                            ? 'bg-rose-100 text-rose-800'
                            : ev.type === 'jatuh_tempo'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-200 text-slate-800'
                        }`}
                        title={ev.title}
                      >
                        {ev.roomCode}
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Daftar Agenda */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              {selectedDate ? formatDateID(selectedDate) : 'Agenda Bulan Ini'}
            </h2>
            {selectedDate && (
              <button
                type="button"
                onClick={() => setSelectedDate(null)}
                className="text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Tampilkan bulan
              </button>
            )}
          </div>

          {displayedEvents.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-sm font-medium text-slate-800">Tidak ada jadwal</p>
              <p className="mt-1 text-xs text-slate-500">
                Belum ada jatuh tempo atau tanggal keluar pada rentang ini.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {displayedEvents.map((ev) => (
                <li key={ev.id} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900">
                      <span className="font-mono font-semibold">{ev.roomCode}</span>
                      {' · '}
                      {ev.tenantName}
                    </span>
                    {ev.type === 'terlambat' && (
                      <StatusText tone="danger" label="Terlambat" withIcon={false} />
                    )}
                    {ev.type === 'jatuh_tempo' && (
                      <StatusText tone="warning" label="Jatuh tempo" withIcon={false} />
                    )}
                    {ev.type === 'keluar' && (
                      <StatusText tone="neutral" label="Keluar" withIcon={false} />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">{ev.title}</p>
                  <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
                    <span className="tabular-nums">{formatDateID(ev.date)}</span>
                    {ev.amount && (
                      <span className="font-mono font-medium text-slate-800 tabular-nums">
                        {formatRupiah(ev.amount)}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
