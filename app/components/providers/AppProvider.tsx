'use client';

import React, { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react';
import { AppState, AppAction, FilterState, Role, Theme, Transaction } from '../../lib/types';
import { mockTransactions } from '../../data/mockData';

const defaultFilters: FilterState = {
  category: 'all',
  type: 'all',
  searchQuery: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

const defaultState: AppState = {
  transactions: mockTransactions,
  role: 'admin',
  theme: 'dark',
  filters: defaultFilters,
  currentPage: 1,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions], currentPage: 1 };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload }, currentPage: 1 };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'HYDRATE':
      return { ...action.payload, filters: defaultFilters, currentPage: 1 };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  filteredTransactions: Transaction[];
  isAdmin: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, defaultState);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('zorvyn-finance-state');
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'HYDRATE', payload: { ...defaultState, ...parsed } });
      }
    } catch {
      // ignore
    }
    setIsHydrated(true);
  }, []);

  // Persist to localStorage on state change
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const toSave = {
        transactions: state.transactions,
        role: state.role,
        theme: state.theme,
      };
      localStorage.setItem('zorvyn-finance-state', JSON.stringify(toSave));
    } catch {
      // ignore
    }
  }, [state.transactions, state.role, state.theme, isHydrated]);

  // Apply theme to document
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
      document.documentElement.classList.toggle('light', state.theme === 'light');
    }
  }, [state.theme]);

  const filteredTransactions = React.useMemo(() => {
    let result = [...state.transactions];

    // Filter by category
    if (state.filters.category && state.filters.category !== 'all') {
      result = result.filter((t) => t.category === state.filters.category);
    }

    // Filter by type
    if (state.filters.type && state.filters.type !== 'all') {
      result = result.filter((t) => t.type === state.filters.type);
    }

    // Search
    if (state.filters.searchQuery) {
      const query = state.filters.searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      const order = state.filters.sortOrder === 'asc' ? 1 : -1;
      if (state.filters.sortBy === 'date') {
        return (new Date(a.date).getTime() - new Date(b.date).getTime()) * order;
      }
      return (a.amount - b.amount) * order;
    });

    return result;
  }, [state.transactions, state.filters]);

  const isAdmin = state.role === 'admin';

  return (
    <AppContext.Provider value={{ state, dispatch, filteredTransactions, isAdmin }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
