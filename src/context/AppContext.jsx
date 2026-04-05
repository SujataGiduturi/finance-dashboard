import React, { createContext, useContext, useState } from 'react';
import { transactions as initialData } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState('viewer');
  const [transactions, setTransactions] = useState(initialData);
  const [filter, setFilter] = useState({ type: 'all', category: 'all', search: '' });

  const addTransaction = (tx) => {
    setTransactions(prev => [...prev, { ...tx, id: Date.now() }]);
  };

  const filteredTransactions = transactions.filter(tx => {
    const matchType     = filter.type === 'all'     || tx.type === filter.type;
    const matchCategory = filter.category === 'all' || tx.category === filter.category;
    const matchSearch   = tx.description.toLowerCase().includes(filter.search.toLowerCase());
    return matchType && matchCategory && matchSearch;
  });

  return (
    <AppContext.Provider value={{ role, setRole, transactions, filteredTransactions, addTransaction, filter, setFilter }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);