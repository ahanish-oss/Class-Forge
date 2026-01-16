
import { Student, StudentStatus, IdeaStatus } from '../types';

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Alexander Wright',
    studentId: 'CF-2024-001',
    department: 'Computer Science',
    program: 'B.Tech',
    year: 'Senior',
    totalIdeas: 12,
    approvedIdeas: 8,
    pendingIdeas: 2,
    rejectedIdeas: 2,
    lastActivityDate: '2024-05-15',
    status: StudentStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/alex/200',
    recentIdeas: [
      { id: 'i1', title: 'Decentralized Identity Protocol', domain: 'Blockchain', status: IdeaStatus.APPROVED, submissionDate: '2024-05-10' },
      { id: 'i2', title: 'Edge Computing for IoT', domain: 'IoT', status: IdeaStatus.PENDING, submissionDate: '2024-05-14' }
    ]
  },
  {
    id: '2',
    name: 'Sarah Chen',
    studentId: 'CF-2024-042',
    department: 'Engineering',
    program: 'M.Tech',
    year: 'Graduate',
    totalIdeas: 5,
    approvedIdeas: 5,
    pendingIdeas: 0,
    rejectedIdeas: 0,
    lastActivityDate: '2024-05-12',
    status: StudentStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/sarah/200',
    recentIdeas: [
      { id: 'i3', title: 'Sustainable Battery Recycling', domain: 'Environment', status: IdeaStatus.APPROVED, submissionDate: '2024-05-01' }
    ]
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    studentId: 'CF-2024-115',
    department: 'Business Informatics',
    program: 'MBA',
    year: 'Junior',
    totalIdeas: 3,
    approvedIdeas: 1,
    pendingIdeas: 1,
    rejectedIdeas: 1,
    lastActivityDate: '2024-04-28',
    status: StudentStatus.INACTIVE,
    avatar: 'https://picsum.photos/seed/marcus/200',
    recentIdeas: [
      { id: 'i4', title: 'AI-Driven Supply Chain', domain: 'Logistics', status: IdeaStatus.REJECTED, submissionDate: '2024-04-20' }
    ]
  },
  {
    id: '4',
    name: 'Elena Rodriguez',
    studentId: 'CF-2024-089',
    department: 'Design',
    program: 'B.Des',
    year: 'Sophomore',
    totalIdeas: 0,
    approvedIdeas: 0,
    pendingIdeas: 0,
    rejectedIdeas: 0,
    lastActivityDate: '2024-05-14',
    status: StudentStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/elena/200',
    recentIdeas: []
  },
  {
    id: '5',
    name: 'James Wilson',
    studentId: 'CF-2024-202',
    department: 'Biotechnology',
    program: 'PhD',
    year: 'Postdoc',
    totalIdeas: 24,
    approvedIdeas: 18,
    pendingIdeas: 4,
    rejectedIdeas: 2,
    lastActivityDate: '2024-05-16',
    status: StudentStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/james/200',
    recentIdeas: [
      { id: 'i5', title: 'CRISPR Data Visualization', domain: 'Genetics', status: IdeaStatus.APPROVED, submissionDate: '2024-05-15' },
      { id: 'i6', title: 'Bio-Synthetic Packaging', domain: 'Sustainability', status: IdeaStatus.PENDING, submissionDate: '2024-05-16' }
    ]
  }
];
