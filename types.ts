
export enum IdeaStatus {
  APPROVED = 'Approved',
  PENDING = 'Pending',
  REJECTED = 'Rejected'
}

export enum StudentStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive'
}

export interface Idea {
  id: string;
  title: string;
  domain: string;
  status: IdeaStatus;
  submissionDate: string;
  studentName?: string;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  department: string;
  program: string;
  year: string;
  totalIdeas: number;
  approvedIdeas: number;
  pendingIdeas: number;
  rejectedIdeas: number;
  lastActivityDate: string;
  status: StudentStatus;
  avatar?: string;
  recentIdeas: Idea[];
}

export type FilterType = 'All' | 'Active' | 'Submitted Ideas' | 'No Submissions';

export type NavTab = 'Dashboard' | 'Students' | 'Idea Review' | 'Projects' | 'Analytics' | 'Settings';
