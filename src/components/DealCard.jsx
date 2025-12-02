import React, { useState } from 'react';
import { 
  ChevronRight, 
  ChevronLeft,
  MoreVertical, 
  Calendar, 
  User, 
  DollarSign,
  Trash2,
  Edit3,
  Video,
  Instagram,
  Youtube
} from 'lucide-react';
import { useDeals, STAGES } from '../context/DealContext';

const platformIcons = {
  tiktok: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  ),
  instagram: Instagram,
  youtube: Youtube,
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function DealCard({ deal, onEdit }) {
  const { moveDeal, deleteDeal } = useDeals();
  const [showMenu, setShowMenu] = useState(false);

  const currentStageIndex = STAGES.findIndex((s) => s.id === deal.stage);
  const canMoveNext = currentStageIndex < STAGES.length - 1;
  const canMovePrev = currentStageIndex > 0;

  const handleMoveNext = (e) => {
    e.stopPropagation();
    if (canMoveNext) {
      moveDeal(deal.id, STAGES[currentStageIndex + 1].id);
    }
  };

  const handleMovePrev = (e) => {
    e.stopPropagation();
    if (canMovePrev) {
      moveDeal(deal.id, STAGES[currentStageIndex - 1].id);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Delete this deal?')) {
      deleteDeal(deal.id);
    }
    setShowMenu(false);
  };

  const PlatformIcon = platformIcons[deal.platform] || Video;

  const isOverdue = deal.dueDate && new Date(deal.dueDate) < new Date() && deal.stage !== 'paid';

  return (
    <div className="group relative">
      {/* Card */}
      <div 
        className="relative rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        style={{
          background: 'linear-gradient(135deg, rgba(30, 35, 50, 0.9) 0%, rgba(20, 25, 35, 0.95) 100%)',
        }}
        onClick={() => onEdit(deal)}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Border gradient */}
        <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-purple-500/30 transition-colors" />

        <div className="relative">
          {/* Header Row */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate text-sm">
                {deal.brandName}
              </h3>
              {deal.contactName && (
                <div className="flex items-center gap-1 mt-0.5">
                  <User className="w-3 h-3 text-slate-500" />
                  <span className="text-xs text-slate-400 truncate">
                    {deal.contactName}
                  </span>
                </div>
              )}
            </div>
            
            {/* Platform Badge */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-slate-300">
                <PlatformIcon className="w-4 h-4" />
              </div>
              
              {/* Menu Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(!showMenu);
                }}
                className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Deliverables */}
          {deal.deliverables && (
            <p className="text-xs text-slate-400 mb-3 line-clamp-2">
              {deal.deliverables}
            </p>
          )}

          {/* Rate & Due Date Row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span className="text-base font-bold text-emerald-400">
                {formatCurrency(deal.rate || 0)}
              </span>
            </div>
            
            {deal.dueDate && (
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${
                isOverdue 
                  ? 'bg-red-500/20 text-red-400' 
                  : 'bg-white/5 text-slate-400'
              }`}>
                <Calendar className="w-3 h-3" />
                <span className="text-xs font-medium">
                  {formatDate(deal.dueDate)}
                </span>
              </div>
            )}
          </div>

          {/* Move Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleMovePrev}
              disabled={!canMovePrev}
              className={`flex-1 flex items-center justify-center gap-1 py-2.5 rounded-xl text-xs font-medium transition-all ${
                canMovePrev
                  ? 'bg-white/5 hover:bg-white/10 text-slate-300 active:scale-95'
                  : 'bg-white/[0.02] text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={handleMoveNext}
              disabled={!canMoveNext}
              className={`flex-1 flex items-center justify-center gap-1 py-2.5 rounded-xl text-xs font-medium transition-all ${
                canMoveNext
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-400 hover:to-blue-400 text-white shadow-lg shadow-purple-500/20 active:scale-95'
                  : 'bg-emerald-500/20 text-emerald-400 cursor-default'
              }`}
            >
              {canMoveNext ? (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                '✓ Complete'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Menu */}
      {showMenu && (
        <>
          <div 
            className="fixed inset-0 z-50" 
            onClick={() => setShowMenu(false)} 
          />
          <div className="absolute right-2 top-12 z-50 w-36 py-1 rounded-xl bg-slate-800 border border-white/10 shadow-xl">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(deal);
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-white/5 transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}



