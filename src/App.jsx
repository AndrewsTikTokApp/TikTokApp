import React, { useState } from 'react';
import MoneyBar from './components/MoneyBar';
import KanbanBoard from './components/KanbanBoard';
import DealModal from './components/DealModal';
import AddButton from './components/AddButton';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);

  const handleAddDeal = () => {
    setEditingDeal(null);
    setIsModalOpen(true);
  };

  const handleEditDeal = (deal) => {
    setEditingDeal(deal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDeal(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative flex flex-col h-screen">
        <MoneyBar />
        <KanbanBoard onEditDeal={handleEditDeal} />
        <AddButton onClick={handleAddDeal} />
        <DealModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal}
          editDeal={editingDeal}
        />
      </div>
    </div>
  );
}



