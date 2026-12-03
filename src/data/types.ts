export type IssueCategory =
  | 'road_damage'
  | 'garbage'
  | 'water_leakage'
  | 'streetlight'
  | 'drainage'
  | 'infrastructure';

export type IssueStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Assigned'
  | 'In Progress'
  | 'Resolved';

export type IssuePriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type Department =
  | 'Unassigned'
  | 'Public Works'
  | 'Sanitation'
  | 'Water Supply'
  | 'Electrical & Lighting'
  | 'Stormwater & Drainage'
  | 'Civic Infrastructure';

export interface TimelineEvent {
  id: string;
  status: IssueStatus;
  timestamp: string;
  actor: string;
  note: string;
}

export interface CitizenUpdate {
  id: string;
  timestamp: string;
  content: string;
}

export interface InternalNote {
  id: string;
  author: string;
  timestamp: string;
  content: string;
}

export interface ComplaintLocation {
  address: string;
  ward: string;
  x: number;
  y: number;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  status: IssueStatus;
  priority: IssuePriority;
  department: Department;
  location: ComplaintLocation;
  reporterName: string;
  reporterEmail: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  photos: string[];
  timeline: TimelineEvent[];
  citizenUpdates: CitizenUpdate[];
  internalNotes: InternalNote[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'error';
}
