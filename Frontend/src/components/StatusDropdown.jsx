import React from 'react';

export const STATUS_STYLES = {
  NEW: { bg: 'bg-muted/60 text-muted-foreground border-border' },
  CONTACTED: { bg: 'bg-warning/10 text-warning border-warning/20' },
  QUALIFIED: { bg: 'bg-warning/20 text-warning border-warning/30' },
  CONVERTED: { bg: 'bg-success/15 text-success border-success/25' },
  LOST: { bg: 'bg-destructive/10 text-destructive border-destructive/20' }
};

export const STATUS_OPTIONS = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'];

export default function StatusDropdown({ currentStatus, onStatusChange, disabled = false }) {
  const style = STATUS_STYLES[currentStatus] || STATUS_STYLES.NEW;

  return (
    <div className="relative inline-block">
      <select
        value={currentStatus}
        disabled={disabled}
        onChange={(e) => onStatusChange(e.target.value)}
        className={`appearance-none cursor-pointer text-xs font-semibold px-2 py-0.5 pr-6 rounded border ${style.bg} ${style.text} ${style.border} focus:outline-hidden focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23475569' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`,
          backgroundPosition: 'right 0.25rem center',
          backgroundSize: '1rem',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status} className="bg-card text-card-foreground text-xs">
            {status}
          </option>
        ))}
      </select>
    </div>
  );
}
