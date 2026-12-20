export type RsvpStatus = "going" | "excused" | "sick" | "pending";
export type CallupStatus = "Starter" | "Substitute" | "Standby" | "Rest";
export type InvoiceStatus = "Paid" | "Unpaid" | "Pending Verification";

export interface ParentProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  relation: string;
  linkedChildIds: string[];
}

export interface ChildAttribute {
  label: string;
  value: number; // 1-20 scale
}

export interface ChildEvalPoint {
  month: string;
  rating: number;
  attendance: number;
}

export interface ChildAttendanceEntry {
  id: string;
  date: string;
  session: string;
  type: "Training" | "Match";
  mark: "Present" | "Late" | "Excused" | "Absent";
  note?: string;
}

export interface ChildFeedback {
  id: string;
  date: string;
  coachName: string;
  coachRole: string;
  category: "Technical" | "Tactical" | "Physical" | "Attitude";
  summary: string;
}

export interface ChildMatchRecord {
  id: string;
  opponent: string;
  opponentShort: string;
  date: string;
  meetTime: string;
  kickoff: string;
  venue: string;
  competition: "Friendly" | "League" | "Tournament";
  status: "Upcoming" | "Completed";
  callup: CallupStatus;
  score?: string;
  minutes?: number;
  goals?: number;
  assists?: number;
  rating?: number;
  coachSummary?: string;
}

export interface ChildDocument {
  id: string;
  title: string;
  status: "Verified" | "Pending" | "Expires Soon";
  updatedAt: string;
}

export interface ParentChild {
  id: string; // matches MONO_PLAYERS id
  number: number;
  name: string;
  shortName: string;
  position: string;
  positionFull: string;
  clubName: string;
  clubShort: string;
  category: string;
  age: number;
  preferredFoot: "Right" | "Left" | "Both";
  status: "Fit" | "Doubtful" | "Injured";
  shade: string;
  attendanceRate: number;
  avgRating: number;
  trend: number;
  goals: number;
  assists: number;
  appearances: number;
  heightCm: number;
  bloodType: string;
  emergencyNote: string;
  attributes: ChildAttribute[];
  evalHistory: ChildEvalPoint[];
  attendanceHistory: ChildAttendanceEntry[];
  feedback: ChildFeedback[];
  matches: ChildMatchRecord[];
  documents: ChildDocument[];
}

export interface ParentScheduleEvent {
  id: string;
  title: string;
  type: "Training" | "Match" | "Meeting";
  date: string;
  dayLabel: string;
  timeRange: string;
  meetTime: string;
  venue: string;
  coach: string;
  childIds: string[];
  notes: string;
}

export interface ParentHealthReport {
  id: string;
  childId: string;
  date: string;
  severity: "Info" | "Mild" | "Attention";
  condition: string;
  notes: string;
  acknowledgedBy: string | null;
}

export interface ParentMessage {
  id: string;
  sender: string;
  senderRole: string;
  fromParent: boolean;
  subject: string;
  body: string;
  time: string;
  type: "Direct" | "Announcement";
  unread: boolean;
}

export interface ParentInvoice {
  id: string;
  childId: string;
  childName: string;
  title: string;
  period: string;
  dueDate: string;
  amountIdr: number;
  status: InvoiceStatus;
  paymentMethod?: string;
  paymentRef?: string;
  paidAt?: string;
}

export const DEMO_PARENT: ParentProfile = {
  id: "par-1",
  name: "Hendra Maulana",
  email: "hendra.maulana@email.com",
  phone: "+62 812 8890 1124",
  relation: "Father / Legal Guardian",
  linkedChildIds: ["mp-16", "mp-2"],
};

export const PARENT_CHILDREN: ParentChild[] = [
  {
    id: "mp-16",
    number: 20,
    name: "Daffa Maulana",
    shortName: "E. Eze",
    position: "AM",
    positionFull: "Attacking Midfielder",
    clubName: "Arsenal",
    clubShort: "ARS",
    category: "Squad · U-20 Track",
    age: 19,
    preferredFoot: "Right",
    status: "Fit",
    shade: "#262626",
    attendanceRate: 90,
    avgRating: 7.1,
    trend: 0.6,
    goals: 1,
    assists: 1,
    appearances: 4,
    heightCm: 173,
    bloodType: "O+",
    emergencyNote: "No known drug allergies. Uses light ankle tape for matches.",
    attributes: [
      { label: "First Touch", value: 14 },
      { label: "Passing", value: 15 },
      { label: "Vision", value: 14 },
      { label: "Dribbling", value: 13 },
      { label: "Work Rate", value: 16 },
      { label: "Stamina", value: 14 },
      { label: "Composure", value: 12 },
      { label: "Positioning", value: 13 },
    ],
    evalHistory: [
      { month: "Feb", rating: 6.5, attendance: 84 },
      { month: "Mar", rating: 6.7, attendance: 86 },
      { month: "Apr", rating: 6.8, attendance: 88 },
      { month: "May", rating: 6.9, attendance: 90 },
      { month: "Jun", rating: 7.0, attendance: 91 },
      { month: "Jul", rating: 7.1, attendance: 90 },
    ],
    attendanceHistory: [
      { id: "att-d1", date: "08 Jul 2025", session: "Passing Rondos & Pressing", type: "Training", mark: "Present" },
      { id: "att-d2", date: "05 Jul 2025", session: "vs Manchester United (2-1 W)", type: "Match", mark: "Present" },
      { id: "att-d3", date: "03 Jul 2025", session: "Set Piece & Transitions", type: "Training", mark: "Present" },
      { id: "att-d4", date: "01 Jul 2025", session: "Conditioning & Agility", type: "Training", mark: "Late", note: "Arrived 10 min after warmup (campus exam)." },
      { id: "att-d5", date: "28 Jun 2025", session: "vs Newcastle United (0-1 L)", type: "Match", mark: "Present" },
      { id: "att-d6", date: "24 Jun 2025", session: "Ball Retention Session", type: "Training", mark: "Excused", note: "Family event approved by coach." },
    ],
    feedback: [
      {
        id: "fb-d1",
        date: "06 Jul 2025",
        coachName: "Andi Pratama",
        coachRole: "Head Coach",
        category: "Tactical",
        summary:
          "Strong movement between the lines against Manchester United. Keep encouraging early vertical passes instead of holding the ball under double pressing.",
      },
      {
        id: "fb-d2",
        date: "27 Jun 2025",
        coachName: "Budi Santoso",
        coachRole: "Assistant Coach",
        category: "Attitude",
        summary:
          "Consistent effort in pressing drills and very supportive toward younger squadmates during small-sided games.",
      },
      {
        id: "fb-d3",
        date: "14 Jun 2025",
        coachName: "Andi Pratama",
        coachRole: "Head Coach",
        category: "Physical",
        summary:
          "Recovery pace improved this month. Prioritize hydration and 8 hours of sleep ahead of Saturday afternoon kickoffs.",
      },
    ],
    matches: [
      {
        id: "cm-d1",
        opponent: "Real Madrid",
        opponentShort: "RMA",
        date: "Sat, 12 Jul 2025",
        meetTime: "14:30",
        kickoff: "15:30",
        venue: "Emirates Stadium",
        competition: "Friendly",
        status: "Upcoming",
        callup: "Starter",
        coachSummary: "Selected as right-sided #10 supporting V. Gyökeres.",
      },
      {
        id: "cm-d2",
        opponent: "Manchester City",
        opponentShort: "SM",
        date: "Sat, 19 Jul 2025",
        meetTime: "14:30",
        kickoff: "15:30",
        venue: "Sobha Realty Training Centre",
        competition: "Friendly",
        status: "Upcoming",
        callup: "Standby",
      },
      {
        id: "cm-d3",
        opponent: "Manchester United",
        opponentShort: "MUN",
        date: "Sat, 05 Jul 2025",
        meetTime: "14:30",
        kickoff: "15:30",
        venue: "Emirates Stadium",
        competition: "League",
        status: "Completed",
        callup: "Substitute",
        score: "2 - 1 W",
        minutes: 34,
        goals: 0,
        assists: 1,
        rating: 7.4,
        coachSummary: "Provided the line-breaking pass for the second goal.",
      },
      {
        id: "cm-d4",
        opponent: "Newcastle United",
        opponentShort: "CU",
        date: "Sat, 28 Jun 2025",
        meetTime: "14:15",
        kickoff: "15:15",
        venue: "Stadion Mini Kota",
        competition: "League",
        status: "Completed",
        callup: "Starter",
        score: "0 - 1 L",
        minutes: 62,
        goals: 0,
        assists: 0,
        rating: 6.8,
      },
    ],
    documents: [
      { id: "doc-d1", title: "Player Registration Card", status: "Verified", updatedAt: "12 Jan 2025" },
      { id: "doc-d2", title: "Parent Consent Form (2025/26)", status: "Verified", updatedAt: "04 Jan 2025" },
      { id: "doc-d3", title: "Medical Fitness Clearance", status: "Expires Soon", updatedAt: "18 Aug 2024" },
    ],
  },
  {
    id: "mp-2",
    number: 30,
    name: "Arif Maulana",
    shortName: "Kepa",
    position: "GK",
    positionFull: "Goalkeeper",
    clubName: "Arsenal",
    clubShort: "ARS",
    category: "Squad · Goalkeepers",
    age: 21,
    preferredFoot: "Right",
    status: "Fit",
    shade: "#404040",
    attendanceRate: 88,
    avgRating: 7.0,
    trend: 0.1,
    goals: 0,
    assists: 0,
    appearances: 2,
    heightCm: 184,
    bloodType: "A+",
    emergencyNote: "Mild seasonal dust sensitivity. Carries spare gloves in match bag.",
    attributes: [
      { label: "Shot Stopping", value: 14 },
      { label: "Handling", value: 13 },
      { label: "Distribution", value: 13 },
      { label: "Aerial Reach", value: 15 },
      { label: "Reflexes", value: 14 },
      { label: "Communication", value: 12 },
      { label: "Command of Area", value: 12 },
      { label: "Focus", value: 13 },
    ],
    evalHistory: [
      { month: "Feb", rating: 6.8, attendance: 85 },
      { month: "Mar", rating: 6.9, attendance: 86 },
      { month: "Apr", rating: 6.9, attendance: 88 },
      { month: "May", rating: 7.0, attendance: 89 },
      { month: "Jun", rating: 6.9, attendance: 87 },
      { month: "Jul", rating: 7.0, attendance: 88 },
    ],
    attendanceHistory: [
      { id: "att-a1", date: "08 Jul 2025", session: "Goalkeeper Footwork & Crosses", type: "Training", mark: "Present" },
      { id: "att-a2", date: "05 Jul 2025", session: "vs Manchester United (2-1 W)", type: "Match", mark: "Present" },
      { id: "att-a3", date: "03 Jul 2025", session: "Set Piece & Transitions", type: "Training", mark: "Excused", note: "Scheduled dental checkup." },
      { id: "att-a4", date: "01 Jul 2025", session: "Conditioning & Agility", type: "Training", mark: "Present" },
      { id: "att-a5", date: "28 Jun 2025", session: "vs Newcastle United (0-1 L)", type: "Match", mark: "Present" },
    ],
    feedback: [
      {
        id: "fb-a1",
        date: "07 Jul 2025",
        coachName: "Hendro Wijaya",
        coachRole: "Goalkeeper Coach",
        category: "Technical",
        summary:
          "Handling on high crosses looked much steadier this week. Continue calling early to organize the back four on corners.",
      },
      {
        id: "fb-a2",
        date: "20 Jun 2025",
        coachName: "Andi Pratama",
        coachRole: "Head Coach",
        category: "Tactical",
        summary:
          "Good composure receiving back-passes under pressure. Distribution to the fullbacks creates clean build-up angles.",
      },
    ],
    matches: [
      {
        id: "cm-a1",
        opponent: "Real Madrid",
        opponentShort: "RMA",
        date: "Sat, 12 Jul 2025",
        meetTime: "14:30",
        kickoff: "15:30",
        venue: "Emirates Stadium",
        competition: "Friendly",
        status: "Upcoming",
        callup: "Substitute",
        coachSummary: "Expected to play the second 45 minutes.",
      },
      {
        id: "cm-a2",
        opponent: "Manchester City",
        opponentShort: "SM",
        date: "Sat, 19 Jul 2025",
        meetTime: "14:30",
        kickoff: "15:30",
        venue: "Sobha Realty Training Centre",
        competition: "Friendly",
        status: "Upcoming",
        callup: "Starter",
      },
      {
        id: "cm-a3",
        opponent: "Manchester United",
        opponentShort: "MUN",
        date: "Sat, 05 Jul 2025",
        meetTime: "14:30",
        kickoff: "15:30",
        venue: "Emirates Stadium",
        competition: "League",
        status: "Completed",
        callup: "Substitute",
        score: "2 - 1 W",
        minutes: 0,
        goals: 0,
        assists: 0,
      },
    ],
    documents: [
      { id: "doc-a1", title: "Player Registration Card", status: "Verified", updatedAt: "12 Jan 2025" },
      { id: "doc-a2", title: "Parent Consent Form (2025/26)", status: "Verified", updatedAt: "04 Jan 2025" },
      { id: "doc-a3", title: "Medical Fitness Clearance", status: "Pending", updatedAt: "Waiting upload" },
    ],
  },
];

export const PARENT_SCHEDULE_EVENTS: ParentScheduleEvent[] = [
  {
    id: "pe-1",
    title: "Tactical & Build Up",
    type: "Training",
    date: "Thu, 10 Jul 2025",
    dayLabel: "Thu",
    timeRange: "16:00 - 18:00",
    meetTime: "15:40",
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
    childIds: ["mp-16", "mp-2"],
    notes: "Bring dark training kit, shin guards, and water bottle.",
  },
  {
    id: "pe-2",
    title: "Arsenal vs Real Madrid",
    type: "Match",
    date: "Sat, 12 Jul 2025",
    dayLabel: "Sat",
    timeRange: "15:30 - 17:15",
    meetTime: "14:30",
    venue: "Emirates Stadium",
    coach: "Andi Pratama",
    childIds: ["mp-16", "mp-2"],
    notes: "Home friendly. Arrive 60 minutes before kickoff for warmup and team talk.",
  },
  {
    id: "pe-3",
    title: "Finishing & Set Piece",
    type: "Training",
    date: "Tue, 15 Jul 2025",
    dayLabel: "Tue",
    timeRange: "16:00 - 18:00",
    meetTime: "15:40",
    venue: "Sobha Realty Training Centre",
    coach: "Budi Santoso",
    childIds: ["mp-16", "mp-2"],
    notes: "Specific keeper distribution and attacking-third combinations.",
  },
  {
    id: "pe-4",
    title: "Parent & Coach Check-in",
    type: "Meeting",
    date: "Thu, 17 Jul 2025",
    dayLabel: "Thu",
    timeRange: "19:00 - 20:00",
    meetTime: "18:50",
    venue: "Clubhouse Room B",
    coach: "Andi Pratama",
    childIds: ["mp-16", "mp-2"],
    notes: "Mid-season development review and tournament travel logistics.",
  },
  {
    id: "pe-5",
    title: "Arsenal vs Manchester City",
    type: "Match",
    date: "Sat, 19 Jul 2025",
    dayLabel: "Sat",
    timeRange: "15:30 - 17:15",
    meetTime: "14:30",
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
    childIds: ["mp-16", "mp-2"],
    notes: "Away kit required (white jersey, black socks).",
  },
];

export const INITIAL_PARENT_HEALTH_REPORTS: ParentHealthReport[] = [
  {
    id: "hr-1",
    childId: "mp-16",
    date: "04 Jul 2025",
    severity: "Info",
    condition: "Mild calf tightness after Tuesday sprint session",
    notes: "Applied ice at home. Felt comfortable walking normally the next morning.",
    acknowledgedBy: "Dr. Rina Kusuma",
  },
  {
    id: "hr-2",
    childId: "mp-2",
    date: "02 Jul 2025",
    severity: "Info",
    condition: "Routine dental checkup on Thursday afternoon",
    notes: "Excused from 03 Jul training. Ready for Saturday match.",
    acknowledgedBy: "Andi Pratama",
  },
];

export const INITIAL_PARENT_MESSAGES: ParentMessage[] = [
  {
    id: "pm-1",
    sender: "Andi Pratama",
    senderRole: "Head Coach",
    fromParent: false,
    subject: "Matchday details: Arsenal vs Real Madrid",
    body: "Good morning Bapak Hendra. Both Daffa and Arif are included in Saturday's squad against Real Madrid. Please confirm attendance before Friday 18:00 so we can finalize the warmup groups.",
    time: "09:15",
    type: "Announcement",
    unread: true,
  },
  {
    id: "pm-2",
    sender: "Andi Pratama",
    senderRole: "Head Coach",
    fromParent: false,
    subject: "Daffa's midfield progress note",
    body: "Daffa showed real maturity during the second half against Manchester United. His passing speed improved noticeably compared to last month.",
    time: "Yesterday",
    type: "Direct",
    unread: true,
  },
  {
    id: "pm-3",
    sender: "Team Administration",
    senderRole: "Management",
    fromParent: false,
    subject: "July training dues reminder",
    body: "July academy dues are now open. You can review invoice status and submit transfer references directly from Fees & Docs.",
    time: "05 Jul",
    type: "Announcement",
    unread: false,
  },
];

export const INITIAL_PARENT_INVOICES: ParentInvoice[] = [
  {
    id: "inv-1",
    childId: "mp-16",
    childName: "Daffa Maulana",
    title: "Monthly Training Fee",
    period: "July 2025",
    dueDate: "15 Jul 2025",
    amountIdr: 350000,
    status: "Unpaid",
  },
  {
    id: "inv-2",
    childId: "mp-2",
    childName: "Arif Maulana",
    title: "Monthly Training & GK Clinic",
    period: "July 2025",
    dueDate: "15 Jul 2025",
    amountIdr: 400000,
    status: "Unpaid",
  },
  {
    id: "inv-3",
    childId: "mp-16",
    childName: "Daffa Maulana",
    title: "Monthly Training Fee",
    period: "June 2025",
    dueDate: "15 Jun 2025",
    amountIdr: 350000,
    status: "Paid",
    paymentMethod: "Bank Transfer",
    paymentRef: "TRF-250612-8812",
    paidAt: "12 Jun 2025",
  },
  {
    id: "inv-4",
    childId: "mp-2",
    childName: "Arif Maulana",
    title: "Monthly Training & GK Clinic",
    period: "June 2025",
    dueDate: "15 Jun 2025",
    amountIdr: 400000,
    status: "Paid",
    paymentMethod: "Bank Transfer",
    paymentRef: "TRF-250612-8813",
    paidAt: "12 Jun 2025",
  },
];
