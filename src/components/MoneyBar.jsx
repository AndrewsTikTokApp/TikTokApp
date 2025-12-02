import React from 'react';
import { TrendingUp, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { useDeals } from '../context/DealContext';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function MoneyBar() {
  const { stats } = useDeals();

  const statCards = [
    {
      label: 'Potential',
      value: stats.potential,
      icon: Sparkles,
      gradient: 'from-purple-500 to-pink-500',
      bgGlow: 'rgba(168, 85, 247, 0.15)',
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: Clock,
      gradient: 'from-amber-500 to-orange-500',
      bgGlow: 'rgba(245, 158, 11, 0.15)',
    },
    {
      label: 'Collected',
      value: stats.collected,
      icon: CheckCircle2,
      gradient: 'from-emerald-500 to-teal-500',
      bgGlow: 'rgba(16, 185, 129, 0.15)',
    },
  ];

  return (
    <div className="sticky top-0 z-40 glass border-b border-white/5">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none" />
      
      <div className="relative px-4 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-neon">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">DealSync</h1>
              <p className="text-xs text-slate-400">{stats.activeDeals} active deals</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          {statCards.map((stat) => (
            <div
              key={stat.label}
              className="relative rounded-2xl p-3 overflow-hidden group"
              style={{ background: stat.bgGlow }}
            >
              {/* Gradient border effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
              <div className="absolute inset-[1px] rounded-2xl bg-slate-900/90" />
              
              <div className="relative">
                <div className="flex items-center gap-1.5 mb-1">
                  <stat.icon className={`w-3.5 h-3.5 bg-gradient-to-r ${stat.gradient} bg-clip-text`} style={{ color: 'transparent', background: `linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to))`, WebkitBackgroundClip: 'text' }} />
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                    {stat.label}
                  </span>
                </div>
                <p className={`text-lg font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {formatCurrency(stat.value)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



