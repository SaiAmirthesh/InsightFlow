import React, { useState } from 'react';
import { Trash2, X, Loader2 } from 'lucide-react';

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, leadName }) {
  if (!isOpen) return null;

  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    setError('');
    try {
      setDeleting(true);
      await onConfirm();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to delete lead');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay (No glassmorphism) */}
      <div className="fixed inset-0 bg-foreground/40" onClick={onClose}></div>

      {/* Modal Card */}
      <div className="relative bg-card text-card-foreground rounded-lg shadow-xl w-full max-w-sm border border-border flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground rounded p-1 hover:bg-muted/50 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="p-6 text-center">
          <div className="mx-auto w-10 h-10 rounded-full bg-destructive/10 text-destructive flex items-center justify-center border border-destructive/20 mb-3">
            <Trash2 className="w-5 h-5" />
          </div>

          <h3 className="text-sm font-bold text-foreground mb-1.5">Delete Lead</h3>
          <p className="text-xs text-muted-foreground leading-normal mb-4">
            Are you sure you want to delete <span className="font-bold text-foreground">{leadName}</span>? 
            This action is permanent and cannot be undone.
          </p>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs px-3 py-2 rounded mb-4 text-left">
              {error}
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={deleting}
              className="flex-1 px-3 py-1.5 border border-input text-foreground hover:bg-muted text-xs font-semibold rounded transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={deleting}
              className="flex-1 px-3 py-1.5 bg-destructive hover:opacity-90 text-destructive-foreground text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              {deleting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Deleting...</span>
                </>
              ) : (
                <span>Confirm Delete</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
