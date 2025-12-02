import React, { useState, useEffect } from 'react';
import { X, DollarSign, Calendar, User, FileText, Building2, Video, Instagram, Youtube } from 'lucide-react';
import { useDeals, STAGES } from '../context/DealContext';

const platforms = [
  { id: 'tiktok', name: 'TikTok', icon: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  )},
  { id: 'instagram', name: 'Instagram', icon: Instagram },
  { id: 'youtube', name: 'YouTube', icon: Youtube },
];

export default function DealModal({ isOpen, onClose, editDeal }) {
  const { addDeal, updateDeal } = useDeals();
  const [formData, setFormData] = useState({
    brandName: '',
    contactName: '',
    deliverables: '',
    rate: '',
    dueDate: '',
    platform: 'tiktok',
    stage: 'pitch-sent',
  });

  useEffect(() => {
    if (editDeal) {
      setFormData({
        brandName: editDeal.brandName || '',
        contactName: editDeal.contactName || '',
        deliverables: editDeal.deliverables || '',
        rate: editDeal.rate || '',
        dueDate: editDeal.dueDate || '',
        platform: editDeal.platform || 'tiktok',
        stage: editDeal.stage || 'pitch-sent',
      });
    } else {
      setFormData({
        brandName: '',
        contactName: '',
        deliverables: '',
        rate: '',
        dueDate: '',
        platform: 'tiktok',
        stage: 'pitch-sent',
      });
    }
  }, [editDeal, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.brandName.trim()) return;

    if (editDeal) {
      updateDeal(editDeal.id, formData);
    } else {
      addDeal(formData);
    }
    
    onClose();
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-slate-900 border border-white/10 shadow-2xl animate-in slide-in-from-bottom duration-300">
        {/* Handle for mobile */}
        <div className="sm:hidden flex justify-center pt-3">
          <div className="w-10 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-4 sm:p-6 border-b border-white/5 bg-slate-900/95 backdrop-blur z-10">
          <h2 className="text-lg font-semibold text-white">
            {editDeal ? 'Edit Deal' : 'New Deal'}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5">
          {/* Brand Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <Building2 className="w-4 h-4 text-purple-400" />
              Brand Name *
            </label>
            <input
              type="text"
              value={formData.brandName}
              onChange={(e) => handleChange('brandName', e.target.value)}
              placeholder="e.g., Bloom Nutrition"
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
              required
            />
          </div>

          {/* Contact Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <User className="w-4 h-4 text-blue-400" />
              Contact Name
            </label>
            <input
              type="text"
              value={formData.contactName}
              onChange={(e) => handleChange('contactName', e.target.value)}
              placeholder="e.g., Sarah from Marketing"
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>

          {/* Deliverables */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              Deliverables
            </label>
            <textarea
              value={formData.deliverables}
              onChange={(e) => handleChange('deliverables', e.target.value)}
              placeholder="e.g., 1 TikTok + 3 Hooks"
              rows={2}
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
            />
          </div>

          {/* Rate & Due Date Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Rate
              </label>
              <input
                type="number"
                value={formData.rate}
                onChange={(e) => handleChange('rate', e.target.value)}
                placeholder="350"
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                <Calendar className="w-4 h-4 text-orange-400" />
                Due Date
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleChange('dueDate', e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Platform Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <Video className="w-4 h-4 text-pink-400" />
              Platform
            </label>
            <div className="grid grid-cols-3 gap-3">
              {platforms.map((platform) => {
                const Icon = platform.icon;
                const isSelected = formData.platform === platform.id;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => handleChange('platform', platform.id)}
                    className={`flex flex-col items-center gap-2 py-3 px-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{platform.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Selection */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Stage
            </label>
            <select
              value={formData.stage}
              onChange={(e) => handleChange('stage', e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer"
            >
              {STAGES.map((stage) => (
                <option key={stage.id} value={stage.id} className="bg-slate-900">
                  {stage.emoji} {stage.name}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-400 hover:to-blue-400 text-white font-semibold shadow-lg shadow-purple-500/25 transition-all active:scale-[0.98]"
          >
            {editDeal ? 'Save Changes' : 'Create Deal'}
          </button>
        </form>
      </div>
    </div>
  );
}



