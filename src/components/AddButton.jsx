import React from 'react';
import { Plus } from 'lucide-react';

export default function AddButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-30 w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30 flex items-center justify-center transition-all hover:scale-110 hover:shadow-purple-500/50 active:scale-95 animate-pulse-glow"
    >
      <Plus className="w-8 h-8" strokeWidth={2.5} />
    </button>
  );
}



