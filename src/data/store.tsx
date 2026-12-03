import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_COMPLAINTS, CATEGORY_META } from './mockData';
import {
  Complaint,
  ComplaintLocation,
  Department,
  IssueCategory,
  IssuePriority,
  IssueStatus,
  ToastMessage,
} from './types';

const STORAGE_KEY = 'civicly_complaints_v1';
const THEME_KEY = 'civicly_theme_v1';

interface NewComplaintInput {
  title: string;
  description: string;
  category: IssueCategory;
  priority: IssuePriority;
  location: ComplaintLocation;
  photos: string[];
}

interface AppContextValue {
  complaints: Complaint[];
  theme: 'light' | 'dark';
  isLoading: boolean;
  globalSearch: string;
  toasts: ToastMessage[];
  setGlobalSearch: (q: string) => void;
  toggleTheme: () => void;
  addComplaint: (input: NewComplaintInput) => Complaint;
  updateComplaintStatus: (id: string, status: IssueStatus, actor?: string, note?: string) => void;
  assignDepartment: (id: string, department: Department) => void;
  updatePriority: (id: string, priority: IssuePriority) => void;
  addCitizenUpdate: (id: string, content: string) => void;
  addInternalNote: (id: string, content: string, author?: string) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial data
    }
    return INITIAL_COMPLAINTS;
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });

  const [isLoading, setIsLoading] = useState(true);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 320);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch {
      // Handle storage quota gracefully
    }
  }, [complaints]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addComplaint = (input: NewComplaintInput): Complaint => {
    const now = new Date().toISOString();
    const nextNum = 2049 + complaints.length;
    const newComplaint: Complaint = {
      id: `CVC-${nextNum}`,
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      status: 'Submitted',
      priority: input.priority,
      department: CATEGORY_META[input.category].defaultDept,
      location: input.location,
      reporterName: 'Aarav Mehta',
      reporterEmail: 'aarav.mehta@example.com',
      createdAt: now,
      updatedAt: now,
      photos: input.photos,
      timeline: [
        {
          id: `tl-${Date.now()}`,
          status: 'Submitted',
          timestamp: now,
          actor: 'Aarav Mehta',
          note: 'Complaint submitted via Civicly Citizen Portal.',
        },
      ],
      citizenUpdates: [],
      internalNotes: [],
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    addToast({
      type: 'success',
      title: `Report ${newComplaint.id} submitted`,
      description: 'Your civic issue has been logged and queued for intake review.',
    });
    return newComplaint;
  };

  const updateComplaintStatus = (
    id: string,
    status: IssueStatus,
    actor = 'Priya Nair (Admin)',
    note?: string
  ) => {
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        return {
          ...c,
          status,
          updatedAt: now,
          resolvedAt: status === 'Resolved' ? now : c.resolvedAt,
          timeline: [
            ...c.timeline,
            {
              id: `tl-${Date.now()}`,
              status,
              timestamp: now,
              actor,
              note: note || `Status updated to ${status}.`,
            },
          ],
        };
      })
    );
    addToast({
      type: 'success',
      title: `${id} moved to ${status}`,
      description: 'Timeline and citizen tracking view updated.',
    });
  };

  const assignDepartment = (id: string, department: Department) => {
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const shouldAdvance = c.status === 'Submitted' || c.status === 'Under Review';
        const nextStatus: IssueStatus =
          department !== 'Unassigned' && shouldAdvance ? 'Assigned' : c.status;
        return {
          ...c,
          department,
          status: nextStatus,
          updatedAt: now,
          timeline: [
            ...c.timeline,
            {
              id: `tl-${Date.now()}`,
              status: nextStatus,
              timestamp: now,
              actor: 'Priya Nair (Admin)',
              note: `Assigned to ${department}.`,
            },
          ],
        };
      })
    );
    addToast({
      type: 'info',
      title: `Assigned to ${department}`,
      description: `Ticket ${id} routed for field execution.`,
    });
  };

  const updatePriority = (id: string, priority: IssuePriority) => {
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, priority, updatedAt: now } : c))
    );
    addToast({
      type: 'info',
      title: `Priority set to ${priority}`,
      description: `Ticket ${id} SLA queue updated.`,
    });
  };

  const addCitizenUpdate = (id: string, content: string) => {
    if (!content.trim()) return;
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              updatedAt: now,
              citizenUpdates: [
                ...c.citizenUpdates,
                { id: `cu-${Date.now()}`, timestamp: now, content: content.trim() },
              ],
            }
          : c
      )
    );
    addToast({
      type: 'success',
      title: 'Additional details posted',
      description: 'Municipal coordinators can now see your update.',
    });
  };

  const addInternalNote = (id: string, content: string, author = 'Priya Nair') => {
    if (!content.trim()) return;
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              updatedAt: now,
              internalNotes: [
                ...c.internalNotes,
                { id: `in-${Date.now()}`, author, timestamp: now, content: content.trim() },
              ],
            }
          : c
      )
    );
    addToast({
      type: 'info',
      title: 'Internal note saved',
      description: 'Visible only to municipal administrators.',
    });
  };

  const resetDemoData = () => {
    setComplaints(INITIAL_COMPLAINTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COMPLAINTS));
    addToast({
      type: 'info',
      title: 'Demo data restored',
      description: 'All sample complaints have been reset.',
    });
  };

  return (
    <AppContext.Provider
      value={{
        complaints,
        theme,
        isLoading,
        globalSearch,
        toasts,
        setGlobalSearch,
        toggleTheme,
        addComplaint,
        updateComplaintStatus,
        assignDepartment,
        updatePriority,
        addCitizenUpdate,
        addInternalNote,
        addToast,
        dismissToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
