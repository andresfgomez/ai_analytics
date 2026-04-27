import React, { useState, useRef, useEffect } from 'react';
import { X, SlidersHorizontal, Calendar } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { MONTHS, MONTH_LABELS } from '../data/mockData';
import { svps, vps, directors, seniorManagers, getVPsBySVP, getDirsByVP, getSMsByDir } from '../data/dataUtils';

export function FilterBar() {
  const {
    selectedMonths, setSelectedMonths,
    svpId, setSvpId,
    vpId, setVpId,
    directorId, setDirectorId,
    smId, setSmId,
    clearFilters,
  } = useFilters();

  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    }
    if (calendarOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [calendarOpen]);

  const toggleMonth = (m: string) => {
    setSelectedMonths(
      selectedMonths.includes(m) ? selectedMonths.filter(x => x !== m) : [...selectedMonths, m]
    );
  };

  const handleSvpChange = (v: string) => {
    setSvpId(v);
    setVpId(''); setDirectorId(''); setSmId('');
  };
  const handleVpChange = (v: string) => {
    setVpId(v);
    setDirectorId(''); setSmId('');
  };
  const handleDirChange = (v: string) => {
    setDirectorId(v);
    setSmId('');
  };

  const availableVPs  = svpId      ? getVPsBySVP(svpId)        : vps;
  const availableDirs = vpId       ? getDirsByVP(vpId)          : (svpId ? vps.filter(v => v.svpId === svpId).flatMap(v => getDirsByVP(v.id)) : directors);
  const availableSMs  = directorId ? getSMsByDir(directorId)    : (vpId ? getDirsByVP(vpId).flatMap(d => getSMsByDir(d.id)) : seniorManagers);

  const hasFilters = selectedMonths.length > 0 || svpId || vpId || directorId || smId;

  // Group MONTHS by year for the calendar grid
  const monthsByYear = MONTHS.reduce<Record<string, string[]>>((acc, m) => {
    const year = m.split('-')[0];
    if (!acc[year]) acc[year] = [];
    acc[year].push(m);
    return acc;
  }, {});

  // Label for the trigger button
  const periodLabel = (() => {
    if (selectedMonths.length === 0) return 'All periods';
    if (selectedMonths.length === 1) return MONTH_LABELS[selectedMonths[0]];
    const sorted = [...selectedMonths].sort();
    return `${MONTH_LABELS[sorted[0]]} – ${MONTH_LABELS[sorted[sorted.length - 1]]}`;
  })();

  return (
    <div className="bg-white border-b border-slate-200 px-6 py-3 flex flex-col gap-3">
      {/* Period calendar picker */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
          <Calendar className="w-4 h-4" />
          <span className="text-xs font-medium">Period:</span>
        </div>

        <div className="relative" ref={calendarRef}>
          {/* Trigger button */}
          <button
            onClick={() => setCalendarOpen(o => !o)}
            className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border transition-colors ${
              selectedMonths.length > 0
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            {periodLabel}
            <svg className={`w-3 h-3 transition-transform ${calendarOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown calendar */}
          {calendarOpen && (
            <div className="absolute top-full left-0 mt-1.5 z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-3 min-w-[260px]">
              {/* Header actions */}
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
                <span className="text-xs font-medium text-slate-500">Select months</span>
                <button
                  onClick={() => setSelectedMonths([])}
                  className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                    selectedMonths.length === 0
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  All
                </button>
              </div>

              {/* Year + month grids */}
              {Object.entries(monthsByYear).map(([year, months]) => (
                <div key={year} className="mb-2 last:mb-0">
                  <div className="text-xs font-medium text-slate-400 mb-1.5">{year}</div>
                  <div className="grid grid-cols-4 gap-1">
                    {months.map(m => {
                      const shortLabel = MONTH_LABELS[m]?.split(' ')[0] ?? m;
                      const isSelected = selectedMonths.includes(m);
                      return (
                        <button
                          key={m}
                          onClick={() => toggleMonth(m)}
                          className={`text-xs px-2 py-1.5 rounded-lg border transition-colors ${
                            isSelected
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                          }`}
                        >
                          {shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Footer */}
              <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setCalendarOpen(false)}
                  className="text-xs px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Selected month tags */}
        {selectedMonths.length > 0 && (
          <div className="flex items-center gap-1 flex-wrap">
            {[...selectedMonths].sort().map(m => (
              <span
                key={m}
                className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full"
              >
                {MONTH_LABELS[m]}
                <button
                  onClick={() => toggleMonth(m)}
                  className="hover:text-blue-900 transition-colors"
                  aria-label={`Remove ${MONTH_LABELS[m]}`}
                >
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Hierarchy filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-xs font-medium">Hierarchy:</span>
        </div>

        <select
          value={svpId}
          onChange={e => handleSvpChange(e.target.value)}
          className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">— SVP (All) —</option>
          {svps.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>

        <select
          value={vpId}
          onChange={e => handleVpChange(e.target.value)}
          className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">— VP (All) —</option>
          {availableVPs.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
        </select>

        <select
          value={directorId}
          onChange={e => handleDirChange(e.target.value)}
          className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">— Director (All) —</option>
          {availableDirs.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>

        <select
          value={smId}
          onChange={e => setSmId(e.target.value)}
          className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">— Sr. Manager (All) —</option>
          {availableSMs.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 px-2 py-1 rounded-md hover:bg-red-50 transition-colors"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>
    </div>
  );
}