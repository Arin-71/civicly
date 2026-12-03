import React, { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Building2,
  Calendar,
  CheckCircle2,
  Send,
  Lock,
  Image as ImageIcon,
} from 'lucide-react';
import { Complaint, Department, IssuePriority, IssueStatus } from '../data/types';
import { CATEGORY_META, DEPARTMENTS, STATUS_ORDER } from '../data/mockData';
import { useApp } from '../data/store';
import { PriorityBadge, StatusBadge, formatDateTime } from './UI';

interface ComplaintDetailModalProps {
  complaintId: string | null;
  role: 'citizen' | 'admin';
  onClose: () => void;
}

export const ComplaintDetailModal: React.FC<ComplaintDetailModalProps> = ({
  complaintId,
  role,
  onClose,
}) => {
  const {
    complaints,
    updateComplaintStatus,
    assignDepartment,
    updatePriority,
    addCitizenUpdate,
    addInternalNote,
  } = useApp();

  const [citizenText, setCitizenText] = useState('');
  const [adminNote, setAdminNote] = useState('');

  const complaint: Complaint | undefined = complaints.find((c) => c.id === complaintId);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (complaintId) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [complaintId, onClose]);

  if (!complaint) return null;

  const currentStageIdx = STATUS_ORDER.indexOf(complaint.status);

  const handleCitizenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenText.trim()) return;
    addCitizenUpdate(complaint.id, citizenText);
    setCitizenText('');
  };

  const handleAdminNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminNote.trim()) return;
    addInternalNote(complaint.id, adminNote);
    setAdminNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="animate-fade-in flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                {complaint.id}
              </span>
              <StatusBadge status={complaint.status} />
              <PriorityBadge priority={complaint.priority} />
            </div>
            <h2
              id="modal-title"
              className="mt-1.5 text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
            >
              {complaint.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Resolution Progress
            </p>
            <div className="grid grid-cols-5 gap-2">
              {STATUS_ORDER.map((step, idx) => {
                const completed = idx <= currentStageIdx;
                const current = idx === currentStageIdx;
                return (
                  <div key={step} className="space-y-1.5">
                    <div
                      className={`h-1.5 w-full rounded-full transition-colors ${
                        completed
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                    <p
                      className={`text-[11px] font-medium truncate ${
                        current
                          ? 'text-slate-900 font-semibold dark:text-white'
                          : completed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {role === 'admin' && (
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Administrative Controls
                </span>
                {complaint.status !== 'Resolved' && (
                  <button
                    type="button"
                    onClick={() =>
                      updateComplaintStatus(
                        complaint.id,
                        'Resolved',
                        'Priya Nair (Admin)',
                        'Marked as resolved after verification.'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 transition-colors"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Resolved
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Status
                  </label>
                  <select
                    value={complaint.status}
                    onChange={(e) =>
                      updateComplaintStatus(complaint.id, e.target.value as IssueStatus)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {STATUS_ORDER.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Assigned Department
                  </label>
                  <select
                    value={complaint.department}
                    onChange={(e) =>
                      assignDepartment(complaint.id, e.target.value as Department)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Priority
                  </label>
                  <select
                    value={complaint.priority}
                    onChange={(e) =>
                      updatePriority(complaint.id, e.target.value as IssuePriority)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {(['Low', 'Medium', 'High', 'Critical'] as IssuePriority[]).map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200/80 p-4 sm:grid-cols-3 dark:border-slate-800">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Location</p>
                <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                  {complaint.location.address}
                </p>
                <p className="text-[11px] text-slate-500">{complaint.location.ward}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Department & Category
                </p>
                <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                  {complaint.department}
                </p>
                <p className="text-[11px] text-slate-500">
                  {CATEGORY_META[complaint.category].label}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Reported By
                </p>
                <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                  {complaint.reporterName}
                </p>
                <p className="text-[11px] text-slate-500">{formatDateTime(complaint.createdAt)}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Description
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {complaint.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Submitted Photographs ({complaint.photos.length})
            </h3>
            {complaint.photos.length > 0 ? (
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {complaint.photos.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Issue evidence ${i + 1}`}
                    className="h-40 w-full rounded-lg border border-slate-200 object-cover dark:border-slate-800"
                  />
                ))}
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-2 rounded-lg border border-dashed border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-slate-800">
                <ImageIcon className="h-4 w-4 text-slate-400" />
                No photographs attached to this report.
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Audit Timeline
            </h3>
            <ol className="mt-3 space-y-3 border-l border-slate-200 pl-4 dark:border-slate-800">
              {complaint.timeline.map((ev) => (
                <li key={ev.id} className="relative">
                  <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-600 dark:border-[#111827]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {ev.status}{' '}
                      <span className="font-normal text-slate-500">by {ev.actor}</span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {formatDateTime(ev.timestamp)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{ev.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Citizen Follow-up Information
            </h3>
            {complaint.citizenUpdates.length > 0 && (
              <div className="mt-2 space-y-2">
                {complaint.citizenUpdates.map((u) => (
                  <div
                    key={u.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <p className="text-xs text-slate-700 dark:text-slate-300">{u.content}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{formatDateTime(u.timestamp)}</p>
                  </div>
                ))}
              </div>
            )}
            {role === 'citizen' && (
              <form onSubmit={handleCitizenSubmit} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={citizenText}
                  onChange={(e) => setCitizenText(e.target.value)}
                  placeholder="Add additional details or field observations..."
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-3.5 py-2 text-xs font-medium text-white hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Send className="h-3.5 w-3.5" />
                  Post Update
                </button>
              </form>
            )}
          </div>

          {role === 'admin' && (
            <div className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <Lock className="h-3.5 w-3.5" />
                Internal Municipal Notes (Hidden from Citizens)
              </div>
              {complaint.internalNotes.length > 0 && (
                <div className="mt-2.5 space-y-2">
                  {complaint.internalNotes.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-md border border-amber-200/70 bg-white px-3 py-2 dark:border-amber-900/40 dark:bg-slate-900/80"
                    >
                      <p className="text-xs text-slate-800 dark:text-slate-200">{n.content}</p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {n.author} • {formatDateTime(n.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <form onSubmit={handleAdminNoteSubmit} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Add an internal coordination note for field teams..."
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-navy-800 px-3.5 py-2 text-xs font-medium text-white hover:bg-navy-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                >
                  Save Note
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
