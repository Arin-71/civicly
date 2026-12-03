import { Complaint, Department, IssueCategory, IssueStatus } from './types';

export const STATUS_ORDER: IssueStatus[] = [
  'Submitted',
  'Under Review',
  'Assigned',
  'In Progress',
  'Resolved',
];

export const DEPARTMENTS: Department[] = [
  'Unassigned',
  'Public Works',
  'Sanitation',
  'Water Supply',
  'Electrical & Lighting',
  'Stormwater & Drainage',
  'Civic Infrastructure',
];

export const WARDS = [
  'Ward 1 — Northgate',
  'Ward 2 — Civic Center',
  'Ward 3 — Riverfront',
  'Ward 4 — Oakridge',
  'Ward 5 — Westside Industrial',
  'Ward 6 — Southpark',
];

export const CATEGORY_META: Record<
  IssueCategory,
  { label: string; description: string; defaultDept: Department }
> = {
  road_damage: {
    label: 'Road Damage & Potholes',
    description: 'Surface cracks, sinkholes, eroded lanes, or damaged speed bumps.',
    defaultDept: 'Public Works',
  },
  garbage: {
    label: 'Garbage Accumulation',
    description: 'Overflowing dumpsters, illegal dumping, or missed collection.',
    defaultDept: 'Sanitation',
  },
  water_leakage: {
    label: 'Water Leakage',
    description: 'Burst supply mains, leaking hydrants, or low-pressure pipe faults.',
    defaultDept: 'Water Supply',
  },
  streetlight: {
    label: 'Broken Streetlights',
    description: 'Outages, flickering LED fixtures, or exposed electrical poles.',
    defaultDept: 'Electrical & Lighting',
  },
  drainage: {
    label: 'Drainage Problems',
    description: 'Clogged storm grates, standing water, or sewer backflow.',
    defaultDept: 'Stormwater & Drainage',
  },
  infrastructure: {
    label: 'Public Infrastructure',
    description: 'Damaged sidewalks, bus shelters, railings, or park fixtures.',
    defaultDept: 'Civic Infrastructure',
  },
};

const makePhotoSvg = (label: string, accent: string, bg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
      <rect width="640" height="400" fill="${bg}"/>
      <rect x="28" y="28" width="584" height="344" rx="10" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="320" cy="170" r="36" fill="${accent}" fill-opacity="0.14"/>
      <path d="M304 178l11-12 9 9 12-15 10 18h-42z" fill="${accent}"/>
      <text x="320" y="236" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="600" fill="#1E293B">${label}</text>
      <text x="320" y="260" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#64748B">Geo-tagged citizen field photo • Verified EXIF</text>
    </svg>`
  )}`;

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CVC-2048',
    title: 'Deep pothole cluster near Mercer Ave intersection',
    description:
      'Three consecutive potholes spanning the right-hand commuter lane just before the Mercer Ave traffic signal. Vehicles are swerving into oncoming traffic to avoid wheel damage.',
    category: 'road_damage',
    status: 'In Progress',
    priority: 'High',
    department: 'Public Works',
    location: {
      address: '412 Mercer Ave, near Central Transit Stop',
      ward: 'Ward 2 — Civic Center',
      x: 48,
      y: 38,
    },
    reporterName: 'Aarav Mehta',
    reporterEmail: 'aarav.mehta@example.com',
    createdAt: '2026-11-26T09:15:00Z',
    updatedAt: '2026-12-01T14:20:00Z',
    photos: [makePhotoSvg('Mercer Ave Lane Surface Damage', '#0F172A', '#F1F5F9')],
    timeline: [
      {
        id: 't1',
        status: 'Submitted',
        timestamp: '2026-11-26T09:15:00Z',
        actor: 'Aarav Mehta',
        note: 'Complaint submitted with geo-tagged photo evidence.',
      },
      {
        id: 't2',
        status: 'Under Review',
        timestamp: '2026-11-26T13:40:00Z',
        actor: 'Civic Intake Desk',
        note: 'Verified location coordinates and flagged as commuter corridor priority.',
      },
      {
        id: 't3',
        status: 'Assigned',
        timestamp: '2026-11-27T10:05:00Z',
        actor: 'Priya Nair (Admin)',
        note: 'Assigned to Public Works Road Maintenance Crew B.',
      },
      {
        id: 't4',
        status: 'In Progress',
        timestamp: '2026-12-01T14:20:00Z',
        actor: 'Public Works',
        note: 'Surface milling completed; hot-mix asphalt patching scheduled for tomorrow morning.',
      },
    ],
    citizenUpdates: [
      {
        id: 'cu1',
        timestamp: '2026-11-28T08:30:00Z',
        content: 'Safety cones were placed around the lane edge this morning. Thank you for the quick response.',
      },
    ],
    internalNotes: [
      {
        id: 'in1',
        author: 'Priya Nair',
        timestamp: '2026-11-27T10:08:00Z',
        content: 'Coordinated with Traffic Control for a 2-hour off-peak lane closure window.',
      },
    ],
  },
  {
    id: 'CVC-2047',
    title: 'Main water pipeline leakage flooding sidewalk',
    description:
      'Continuous clean water seepage from the underground junction valve outside Maple Grove Clinic. Water has been pooling across the pedestrian walkway since early morning.',
    category: 'water_leakage',
    status: 'Assigned',
    priority: 'Critical',
    department: 'Water Supply',
    location: {
      address: '88 Maple Grove Rd, outside Community Clinic',
      ward: 'Ward 3 — Riverfront',
      x: 72,
      y: 44,
    },
    reporterName: 'Aarav Mehta',
    reporterEmail: 'aarav.mehta@example.com',
    createdAt: '2026-12-01T07:45:00Z',
    updatedAt: '2026-12-02T09:10:00Z',
    photos: [makePhotoSvg('Maple Grove Valve Seepage', '#059669', '#ECFDF5')],
    timeline: [
      {
        id: 't5',
        status: 'Submitted',
        timestamp: '2026-12-01T07:45:00Z',
        actor: 'Aarav Mehta',
        note: 'Reported active water main leak near clinic entrance.',
      },
      {
        id: 't6',
        status: 'Under Review',
        timestamp: '2026-12-01T08:15:00Z',
        actor: 'Emergency Triage',
        note: 'Escalated to Critical due to continuous potable water loss.',
      },
      {
        id: 't7',
        status: 'Assigned',
        timestamp: '2026-12-02T09:10:00Z',
        actor: 'Rohan Verma (Admin)',
        note: 'Dispatched Water Supply Rapid Valve Unit 2.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [
      {
        id: 'in2',
        author: 'Rohan Verma',
        timestamp: '2026-12-02T09:12:00Z',
        content: 'Pressure isolation test required before excavating the junction box.',
      },
    ],
  },
  {
    id: 'CVC-2046',
    title: 'Four consecutive streetlights out along Cedar Walk',
    description:
      'Poles #14 through #17 along the Cedar Walk pedestrian greenway have been completely dark for five nights, creating a visibility hazard for evening commuters.',
    category: 'streetlight',
    status: 'Resolved',
    priority: 'Medium',
    department: 'Electrical & Lighting',
    location: {
      address: 'Cedar Walk Greenway, Poles 14–17',
      ward: 'Ward 4 — Oakridge',
      x: 31,
      y: 66,
    },
    reporterName: 'Aarav Mehta',
    reporterEmail: 'aarav.mehta@example.com',
    createdAt: '2026-11-18T19:20:00Z',
    updatedAt: '2026-11-22T16:45:00Z',
    resolvedAt: '2026-11-22T16:45:00Z',
    photos: [makePhotoSvg('Cedar Walk Outage Sector', '#0F172A', '#F1F5F9')],
    timeline: [
      {
        id: 't8',
        status: 'Submitted',
        timestamp: '2026-11-18T19:20:00Z',
        actor: 'Aarav Mehta',
        note: 'Reported four dark LED fixtures along pedestrian corridor.',
      },
      {
        id: 't9',
        status: 'Under Review',
        timestamp: '2026-11-19T09:00:00Z',
        actor: 'Civic Intake Desk',
        note: 'Matched outage to Feeder Circuit #4B.',
      },
      {
        id: 't10',
        status: 'Assigned',
        timestamp: '2026-11-19T11:30:00Z',
        actor: 'Priya Nair (Admin)',
        note: 'Assigned to Electrical & Lighting Field Team.',
      },
      {
        id: 't11',
        status: 'In Progress',
        timestamp: '2026-11-21T14:00:00Z',
        actor: 'Electrical & Lighting',
        note: 'Replaced tripped relay and two damaged LED driver modules.',
      },
      {
        id: 't12',
        status: 'Resolved',
        timestamp: '2026-11-22T16:45:00Z',
        actor: 'Electrical & Lighting',
        note: 'All four streetlights verified operational during dusk check.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [],
  },
  {
    id: 'CVC-2045',
    title: 'Overflowing commercial waste bins behind Market Square',
    description:
      'Municipal collection missed Tuesday pickup behind the Market Square arcade. Waste bags are piling onto the service alley and attracting stray animals.',
    category: 'garbage',
    status: 'Under Review',
    priority: 'Medium',
    department: 'Sanitation',
    location: {
      address: 'Service Lane B, Market Square East',
      ward: 'Ward 2 — Civic Center',
      x: 56,
      y: 48,
    },
    reporterName: 'Neha Kapoor',
    reporterEmail: 'neha.kapoor@example.com',
    createdAt: '2026-12-01T11:10:00Z',
    updatedAt: '2026-12-02T08:05:00Z',
    photos: [makePhotoSvg('Market Square Waste Collection Point', '#059669', '#F0FDF4')],
    timeline: [
      {
        id: 't13',
        status: 'Submitted',
        timestamp: '2026-12-01T11:10:00Z',
        actor: 'Neha Kapoor',
        note: 'Reported missed municipal waste collection.',
      },
      {
        id: 't14',
        status: 'Under Review',
        timestamp: '2026-12-02T08:05:00Z',
        actor: 'Civic Intake Desk',
        note: 'Cross-checking route logs for Zone 2 Sanitation truck.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [],
  },
  {
    id: 'CVC-2044',
    title: 'Blocked storm drain causing standing water at Elm St',
    description:
      'Heavy leaf debris and construction silt have completely sealed the corner stormwater grate. Even light rain creates a 6-inch puddle across the crosswalk.',
    category: 'drainage',
    status: 'Submitted',
    priority: 'High',
    department: 'Unassigned',
    location: {
      address: '210 Elm St & 5th Cross',
      ward: 'Ward 1 — Northgate',
      x: 24,
      y: 25,
    },
    reporterName: 'Aarav Mehta',
    reporterEmail: 'aarav.mehta@example.com',
    createdAt: '2026-12-02T16:30:00Z',
    updatedAt: '2026-12-02T16:30:00Z',
    photos: [makePhotoSvg('Elm St Stormwater Grate Blockage', '#0F172A', '#F1F5F9')],
    timeline: [
      {
        id: 't15',
        status: 'Submitted',
        timestamp: '2026-12-02T16:30:00Z',
        actor: 'Aarav Mehta',
        note: 'Submitted with location pin and photo.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [],
  },
  {
    id: 'CVC-2043',
    title: 'Broken pedestrian guardrail on Riverfront Footbridge',
    description:
      'A 4-foot section of the steel safety railing on the eastern approach ramp has detached from its anchor bolts.',
    category: 'infrastructure',
    status: 'In Progress',
    priority: 'Critical',
    department: 'Civic Infrastructure',
    location: {
      address: 'Riverfront Footbridge, East Ramp',
      ward: 'Ward 3 — Riverfront',
      x: 79,
      y: 62,
    },
    reporterName: 'Siddharth Rao',
    reporterEmail: 'siddharth.rao@example.com',
    createdAt: '2026-11-29T10:05:00Z',
    updatedAt: '2026-12-01T17:15:00Z',
    photos: [makePhotoSvg('Riverfront East Ramp Guardrail', '#0F172A', '#F8FAFC')],
    timeline: [
      {
        id: 't16',
        status: 'Submitted',
        timestamp: '2026-11-29T10:05:00Z',
        actor: 'Siddharth Rao',
        note: 'Reported detached bridge guardrail.',
      },
      {
        id: 't17',
        status: 'Under Review',
        timestamp: '2026-11-29T10:40:00Z',
        actor: 'Civic Intake Desk',
        note: 'Classified as Critical public safety issue.',
      },
      {
        id: 't18',
        status: 'Assigned',
        timestamp: '2026-11-29T12:00:00Z',
        actor: 'Rohan Verma (Admin)',
        note: 'Assigned to Structural Maintenance Unit.',
      },
      {
        id: 't19',
        status: 'In Progress',
        timestamp: '2026-12-01T17:15:00Z',
        actor: 'Civic Infrastructure',
        note: 'Temporary safety barrier installed; replacement steel weldment fabricated.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [
      {
        id: 'in3',
        author: 'Rohan Verma',
        timestamp: '2026-12-01T17:20:00Z',
        content: 'Final bolt anchoring scheduled for Dec 4 at 07:00.',
      },
    ],
  },
  {
    id: 'CVC-2042',
    title: 'Collapsed paving tiles at Southpark Bus Shelter',
    description:
      'Interlocking concrete tiles directly in front of the Southpark library bus bay have sunken by 3 inches, posing a tripping hazard for elderly commuters.',
    category: 'infrastructure',
    status: 'Resolved',
    priority: 'Low',
    department: 'Civic Infrastructure',
    location: {
      address: 'Southpark Library Bus Bay #2',
      ward: 'Ward 6 — Southpark',
      x: 52,
      y: 80,
    },
    reporterName: 'Meera Iyer',
    reporterEmail: 'meera.iyer@example.com',
    createdAt: '2026-11-12T14:10:00Z',
    updatedAt: '2026-11-17T11:30:00Z',
    resolvedAt: '2026-11-17T11:30:00Z',
    photos: [makePhotoSvg('Southpark Bus Bay Paving', '#059669', '#ECFDF5')],
    timeline: [
      {
        id: 't20',
        status: 'Submitted',
        timestamp: '2026-11-12T14:10:00Z',
        actor: 'Meera Iyer',
        note: 'Reported sunken paving blocks.',
      },
      {
        id: 't21',
        status: 'Assigned',
        timestamp: '2026-11-13T09:45:00Z',
        actor: 'Priya Nair (Admin)',
        note: 'Assigned to Civic Infrastructure Masonry Crew.',
      },
      {
        id: 't22',
        status: 'Resolved',
        timestamp: '2026-11-17T11:30:00Z',
        actor: 'Civic Infrastructure',
        note: 'Sub-base compacted and 24 paving blocks relaid flush.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [],
  },
  {
    id: 'CVC-2041',
    title: 'Illegal construction debris dumped near Westside Depot',
    description:
      'Two truckloads of broken concrete and drywall were dumped overnight along the shoulder of Industrial Loop Road.',
    category: 'garbage',
    status: 'Resolved',
    priority: 'Medium',
    department: 'Sanitation',
    location: {
      address: '19 Industrial Loop Rd, Westside',
      ward: 'Ward 5 — Westside Industrial',
      x: 16,
      y: 54,
    },
    reporterName: 'Kabir Sen',
    reporterEmail: 'kabir.sen@example.com',
    createdAt: '2026-11-14T08:00:00Z',
    updatedAt: '2026-11-16T15:20:00Z',
    resolvedAt: '2026-11-16T15:20:00Z',
    photos: [],
    timeline: [
      {
        id: 't23',
        status: 'Submitted',
        timestamp: '2026-11-14T08:00:00Z',
        actor: 'Kabir Sen',
        note: 'Reported roadside debris dump.',
      },
      {
        id: 't24',
        status: 'Assigned',
        timestamp: '2026-11-14T11:00:00Z',
        actor: 'Rohan Verma (Admin)',
        note: 'Assigned to Sanitation Heavy Clearance Team.',
      },
      {
        id: 't25',
        status: 'Resolved',
        timestamp: '2026-11-16T15:20:00Z',
        actor: 'Sanitation',
        note: 'Debris cleared and hauled to recycling facility.',
      },
    ],
    citizenUpdates: [],
    internalNotes: [],
  },
];
