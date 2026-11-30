import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const SectionCard = ({ title, icon: Icon, defaultOpen = true, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors cursor-pointer select-none"
      >
        <span className="flex items-center gap-2 text-xs font-medium text-zinc-200">
          <Icon className="w-3.5 h-3.5 text-[#5ea881]" />
          <span>{title}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-zinc-300' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-3.5 pb-3.5 pt-1 space-y-3.5 border-t border-white/[0.04]">
          {children}
        </div>
      )}
    </div>
  );
};
