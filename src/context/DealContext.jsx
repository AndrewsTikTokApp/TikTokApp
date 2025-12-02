import React, { createContext, useContext, useState, useEffect } from 'react';

const DealContext = createContext();

export const STAGES = [
  { id: 'pitch-sent', name: 'Pitch Sent', emoji: '📤' },
  { id: 'negotiating', name: 'Negotiating', emoji: '🤝' },
  { id: 'product-en-route', name: 'Product En Route', emoji: '📦' },
  { id: 'to-film', name: 'To Film', emoji: '🎬' },
  { id: 'in-review', name: 'In Review', emoji: '👀' },
  { id: 'posted', name: 'Posted', emoji: '✅' },
  { id: 'invoice-sent', name: 'Invoice Sent', emoji: '📧' },
  { id: 'paid', name: 'Paid', emoji: '💰' },
];

const STORAGE_KEY = 'dealsync_deals';

const loadDeals = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveDeals = (deals) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
};

export function DealProvider({ children }) {
  const [deals, setDeals] = useState(loadDeals);

  useEffect(() => {
    saveDeals(deals);
  }, [deals]);

  const addDeal = (deal) => {
    const newDeal = {
      ...deal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setDeals((prev) => [...prev, newDeal]);
  };

  const updateDeal = (id, updates) => {
    setDeals((prev) =>
      prev.map((deal) => (deal.id === id ? { ...deal, ...updates } : deal))
    );
  };

  const deleteDeal = (id) => {
    setDeals((prev) => prev.filter((deal) => deal.id !== id));
  };

  const moveDeal = (id, newStage) => {
    setDeals((prev) =>
      prev.map((deal) =>
        deal.id === id ? { ...deal, stage: newStage } : deal
      )
    );
  };

  const getDealsByStage = (stageId) => {
    return deals.filter((deal) => deal.stage === stageId);
  };

  // Calculate stats
  const stats = {
    potential: deals
      .filter((d) => ['pitch-sent', 'negotiating'].includes(d.stage))
      .reduce((sum, d) => sum + (parseFloat(d.rate) || 0), 0),
    pending: deals
      .filter((d) => ['posted', 'invoice-sent'].includes(d.stage))
      .reduce((sum, d) => sum + (parseFloat(d.rate) || 0), 0),
    collected: deals
      .filter((d) => d.stage === 'paid')
      .reduce((sum, d) => sum + (parseFloat(d.rate) || 0), 0),
    totalDeals: deals.length,
    activeDeals: deals.filter((d) => d.stage !== 'paid').length,
  };

  return (
    <DealContext.Provider
      value={{
        deals,
        addDeal,
        updateDeal,
        deleteDeal,
        moveDeal,
        getDealsByStage,
        stats,
      }}
    >
      {children}
    </DealContext.Provider>
  );
}

export function useDeals() {
  const context = useContext(DealContext);
  if (!context) {
    throw new Error('useDeals must be used within a DealProvider');
  }
  return context;
}



