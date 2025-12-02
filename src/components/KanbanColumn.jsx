import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import DealCard from './DealCard';

export default function KanbanColumn({ stage, deals, onEditDeal }) {
  const { setNodeRef, isOver } = useDroppable({
    id: stage.id,
  });

  const totalValue = deals.reduce((sum, deal) => sum + (parseFloat(deal.rate) || 0), 0);

  return (
    <div
      ref={setNodeRef}
      className={`flex-shrink-0 w-[300px] sm:w-[320px] flex flex-col transition-all duration-200 ${
        isOver ? 'scale-[1.02]' : ''
      }`}
    >
      {/* Column Header */}
      <div className="sticky top-0 z-10 pb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{stage.emoji}</span>
            <h2 className="font-semibold text-white text-sm">{stage.name}</h2>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-medium text-slate-300">
            {deals.length}
          </span>
        </div>
        
        {/* Column Value */}
        {totalValue > 0 && (
          <div className="text-xs text-slate-400">
            ${totalValue.toLocaleString()} total
          </div>
        )}
      </div>

      {/* Cards Container */}
      <div 
        className={`flex-1 space-y-3 pb-20 min-h-[200px] rounded-2xl p-2 transition-colors ${
          isOver ? 'bg-purple-500/10 ring-2 ring-purple-500/30' : 'bg-white/[0.02]'
        }`}
      >
        {deals.length === 0 ? (
          <div className="h-32 flex items-center justify-center">
            <p className="text-sm text-slate-500 text-center">
              No deals yet
            </p>
          </div>
        ) : (
          deals.map((deal) => (
            <DealCard 
              key={deal.id} 
              deal={deal} 
              onEdit={onEditDeal}
            />
          ))
        )}
      </div>
    </div>
  );
}



