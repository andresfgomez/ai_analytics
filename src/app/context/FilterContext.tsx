import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MONTHS } from '../data/mockData';
import { userStories, filterStories, calcMetrics, FilterParams } from '../data/dataUtils';

interface FilterState {
  selectedMonths: string[];
  svpId: string;
  vpId: string;
  directorId: string;
  smId: string;
}

interface FilterContextType extends FilterState {
  setSelectedMonths: (v: string[]) => void;
  setSvpId: (v: string) => void;
  setVpId: (v: string) => void;
  setDirectorId: (v: string) => void;
  setSmId: (v: string) => void;
  clearFilters: () => void;
  filteredStories: ReturnType<typeof filterStories>;
  globalMetrics: ReturnType<typeof calcMetrics>;
  activeMonths: string[];
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [selectedMonths, setSelectedMonths] = useState<string[]>([]);
  const [svpId, setSvpId]           = useState('');
  const [vpId, setVpId]             = useState('');
  const [directorId, setDirectorId] = useState('');
  const [smId, setSmId]             = useState('');

  const clearFilters = () => {
    setSelectedMonths([]);
    setSvpId(''); setVpId(''); setDirectorId(''); setSmId('');
  };

  const params: FilterParams = {
    months: selectedMonths.length > 0 ? selectedMonths : undefined,
    svpId: svpId || undefined,
    vpId: vpId || undefined,
    directorId: directorId || undefined,
    smId: smId || undefined,
  };

  const filteredStories  = filterStories(userStories, params);
  const globalMetrics    = calcMetrics(filteredStories);
  const activeMonths     = selectedMonths.length > 0 ? selectedMonths : MONTHS;

  return (
    <FilterContext.Provider value={{
      selectedMonths, setSelectedMonths,
      svpId, setSvpId,
      vpId, setVpId,
      directorId, setDirectorId,
      smId, setSmId,
      clearFilters,
      filteredStories,
      globalMetrics,
      activeMonths,
    }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FilterProvider');
  return ctx;
}
