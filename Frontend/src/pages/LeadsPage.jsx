import React, { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import StatusDropdown from '../components/StatusDropdown';
import CreateLeadModal from '../components/CreateLeadModal';
import EditLeadModal from '../components/EditLeadModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { leadApi } from '../services/api';
import {
  Search,
  Edit2,
  Trash2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Plus,
  Loader2,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const PAGE_SIZE = 10; // Compact density page size

export default function LeadsPage() {
  // Leads Data States
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  // Modals States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  // Timed Toast Notifications
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await leadApi.getLeads();
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError('Could not retrieve prospects directory. Please verify connection.');
      showNotification('Failed to retrieve leads', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  // CRUD Handlers
  const handleCreateLead = async (leadData) => {
    const created = await leadApi.createLead(leadData);
    setLeads((prev) => [...prev, created]);
    showNotification(`Lead "${created.name}" created successfully`);
  };

  const handleUpdateLead = async (leadData) => {
    if (!selectedLead) return;
    const updated = await leadApi.updateLead(selectedLead.id, leadData);
    setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    showNotification(`Lead "${updated.name}" updated successfully`);
  };

  const handleDeleteLead = async () => {
    if (!selectedLead) return;
    await leadApi.deleteLead(selectedLead.id);
    setLeads((prev) => prev.filter((l) => l.id !== selectedLead.id));
    showNotification(`Lead "${selectedLead.name}" permanently deleted`);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updated = await leadApi.updateLeadStatus(id, newStatus);
      setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      showNotification(`Status updated to ${newStatus}`);
    } catch (err) {
      console.error(err);
      showNotification(err.message || 'Failed to update status', 'error');
    }
  };

  // Filter Logic
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesStatus = selectedStatus === 'ALL' || lead.status === selectedStatus;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query ||
        (lead.name || '').toLowerCase().includes(query) ||
        (lead.email || '').toLowerCase().includes(query) ||
        (lead.phone || '').toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [leads, selectedStatus, searchQuery]);

  // Pagination Logic
  const totalLeads = filteredLeads.length;
  const totalPages = Math.max(1, Math.ceil(totalLeads / PAGE_SIZE));
  const activePage = Math.min(currentPage, totalPages);

  const paginatedLeads = useMemo(() => {
    const startIndex = (activePage - 1) * PAGE_SIZE;
    return filteredLeads.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredLeads, activePage]);

  const startIndex = (activePage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalLeads);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedStatus('ALL');
    setCurrentPage(1);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-background">
      <Header
        title="Leads Directory"
        onCreateClick={() => setIsCreateOpen(true)}
      />

      {/* Controls Bar */}
      <div className="bg-card border-b border-border px-5 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">

        {/* Search Input & Dropdown Filter */}
        <div className="flex items-center gap-3 flex-1 min-w-[280px]">
          {/* Search Box */}
          <div className="relative flex-1 max-w-sm">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, phone..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-1.5 border border-input rounded text-sm bg-background text-foreground focus:outline-hidden focus:ring-1 focus:ring-ring placeholder-muted-foreground"
            />
          </div>

          {/* Status Dropdown Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Status:
            </span>
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-background border border-input rounded text-sm font-semibold px-2.5 py-1.5 focus:outline-hidden focus:ring-1 focus:ring-ring text-foreground cursor-pointer"
            >
              <option value="ALL">All States</option>
              <option value="NEW">NEW</option>
              <option value="CONTACTED">CONTACTED</option>
              <option value="QUALIFIED">QUALIFIED</option>
              <option value="CONVERTED">CONVERTED</option>
              <option value="LOST">LOST</option>
            </select>
          </div>
        </div>

        {/* Clear Filters Indicator */}
        {(searchQuery || selectedStatus !== 'ALL') && (
          <button
            onClick={clearFilters}
            className="text-xs text-primary font-bold hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Main Table Grid Container */}
      <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 scrollbar-thin">
        {error && (
          <div className="mb-4 bg-destructive/10 border border-destructive/20 text-destructive text-xs px-3 py-2.5 rounded flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
            <button
              onClick={loadLeads}
              className="flex items-center gap-1 bg-destructive/20 hover:bg-destructive/30 text-destructive font-bold px-2 py-0.8 rounded text-[10px] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry Load</span>
            </button>
          </div>
        )}

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-muted-foreground gap-2">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Retrieving database...
            </span>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg shadow-2xs overflow-hidden">
            {totalLeads === 0 ? (
              <div className="py-16 text-center text-muted-foreground bg-card">
                <AlertTriangle className="w-8 h-8 text-muted-foreground/60 mx-auto mb-2" />
                <h4 className="text-xs font-bold text-card-foreground mb-0.5">No prospects registered</h4>
                <p className="text-[11px] text-muted-foreground">
                  No leads found matching query details or status configurations.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
                  <thead>
                    <tr className="bg-muted/40 border-b border-border text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      <th className="py-3.5 px-4 w-1/4">Lead Name</th>
                      <th className="py-3.5 px-4 w-1/4">Email Address</th>
                      <th className="py-3.5 px-4 w-1/5">Phone Number</th>
                      <th className="py-3.5 px-4 w-1/5 text-center">Status</th>
                      <th className="py-3.5 px-4 w-1/8 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-xs text-foreground bg-card">
                    {paginatedLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-muted/10 transition-colors">

                        {/* Name & ID */}
                        <td className="py-3 px-4 truncate">
                          <div className="font-semibold text-foreground truncate" title={lead.name}>
                            {lead.name}
                          </div>
                        </td>

                        {/* Email */}
                        <td className="py-3 px-4 truncate text-muted-foreground select-all" title={lead.email}>
                          {lead.email || '—'}
                        </td>

                        {/* Phone */}
                        <td className="py-3 px-4 truncate text-muted-foreground font-mono select-all">
                          {lead.phone || '—'}
                        </td>

                        {/* Status Dropdown */}
                        <td className="py-3 px-4 text-center">
                          <StatusDropdown
                            currentStatus={lead.status}
                            onStatusChange={(newStatus) => handleStatusChange(lead.id, newStatus)}
                          />
                        </td>

                        {/* Action buttons */}
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => {
                                setSelectedLead(lead);
                                setIsEditOpen(true);
                              }}
                              title="Edit Lead details"
                              className="p-1 hover:bg-muted text-muted-foreground hover:text-primary rounded transition-colors cursor-pointer"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedLead(lead);
                                setIsDeleteOpen(true);
                              }}
                              title="Delete Prospect"
                              className="p-1 hover:bg-muted text-muted-foreground hover:text-destructive rounded transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {!loading && totalLeads > 0 && (
        <div className="bg-card border-t border-border px-5 py-3 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-bold text-muted-foreground">
            Showing <span className="text-foreground">{startIndex + 1}</span> to{' '}
            <span className="text-foreground">{endIndex}</span> of{' '}
            <span className="text-foreground">{totalLeads}</span> leads
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={activePage === 1}
              className="p-0.5 rounded border border-border hover:bg-muted text-muted-foreground disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const pNum = idx + 1;
              const isSelected = pNum === activePage;
              return (
                <button
                  key={pNum}
                  onClick={() => setCurrentPage(pNum)}
                  className={`px-1.5 py-0.2 rounded text-[10px] font-bold border transition-colors cursor-pointer ${isSelected
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-background border-border hover:bg-muted text-muted-foreground'
                    }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={activePage === totalPages}
              className="p-0.5 rounded border border-border hover:bg-muted text-muted-foreground disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Modals Containers */}
      <CreateLeadModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateLead}
      />

      <EditLeadModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedLead(null);
        }}
        onSubmit={handleUpdateLead}
        lead={selectedLead}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedLead(null);
        }}
        onConfirm={handleDeleteLead}
        leadName={selectedLead ? selectedLead.name : ''}
      />

      {/* Timed Notification Toast */}
      {notification && (
        <div className="fixed bottom-4 right-4 z-[100] flex items-center gap-2 px-3 py-2 bg-card text-card-foreground rounded shadow-lg text-xs font-semibold border border-border animate-in fade-in slide-in-from-bottom-5 duration-200">
          {notification.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}
    </div>
  );
}
