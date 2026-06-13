import React, { useState, useEffect } from 'react';
import { X, Mail, Phone, User, Loader2 } from 'lucide-react';

export default function EditLeadModal({ isOpen, onClose, onSubmit, lead }) {
  if (!isOpen || !lead) return null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Initialize fields on open
  useEffect(() => {
    setName(lead.name || '');
    setEmail(lead.email || '');
    setPhone(lead.phone || '');
    setError('');
  }, [lead]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    if (!phone.trim()) {
      setError('Phone number is required');
      return;
    }
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email address');
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({ name, email, phone });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to update lead');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay (No glassmorphism) */}
      <div className="fixed inset-0 bg-foreground/40" onClick={onClose}></div>

      {/* Modal Card */}
      <div className="relative bg-card text-card-foreground rounded-lg shadow-xl w-full max-w-md border border-border flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-5 py-3 border-b border-border flex items-center justify-between bg-muted/40">
          <h3 className="text-sm font-bold text-foreground m-0">Edit Lead Details</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground rounded p-1 hover:bg-muted/50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content & Form */}
        <form onSubmit={handleSubmit}>
          <div className="p-5 space-y-3">
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs px-3 py-2 rounded">
                {error}
              </div>
            )}

            {/* Name Input */}
            <div>
              <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                Full Name <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                  <User className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 border border-input rounded text-xs focus:outline-hidden focus:ring-1 focus:ring-ring bg-background text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <input
                  type="email"
                  placeholder="john.doe@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 border border-input rounded text-xs focus:outline-hidden focus:ring-1 focus:ring-ring bg-background text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>

            {/* Phone Input */}
            <div>
              <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                Phone Number <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="+1 (555) 019-2834"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 border border-input rounded text-xs focus:outline-hidden focus:ring-1 focus:ring-ring bg-background text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-5 py-3 border-t border-border bg-muted/40 flex justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="px-3 py-1.5 border border-input text-foreground hover:bg-muted text-xs font-semibold rounded transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-3 py-1.5 bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold rounded flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
