import React from 'react';
import { Plus } from 'lucide-react';

export default function Header({ title, onCreateClick }) {
  return (
    <header className="h-14 bg-card border-b border-border px-4 flex items-center justify-between shrink-0">
      <div>
        <h2 className="text-base font-bold text-foreground m-0 leading-none">{title}</h2>
      </div>

      {onCreateClick && (
        <button
          onClick={onCreateClick}
          className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded transition-all shadow-xs cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Lead</span>
        </button>
      )}
    </header>
  );
}

