export type Role = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  faculty: string;
  field: string;
  isVerified: boolean;
  purchases: string[]; // array of purchased correction IDs
  role: Role;
}

export interface FacultyField {
  id: string;
  name: string;
  subjects: string[];
}

export interface Faculty {
  id: string;
  name: string;
  fields: FacultyField[];
}

export type Semester = 'S1' | 'S2';
export type ExamType = 'Normal' | 'Rattrapage';

export interface Exam {
  id: string;
  title: string;
  faculty: string;
  field: string;
  subject: string;
  year: number;
  semester: Semester;
  examType: ExamType;
  fileUrl: string;
  correctionId?: string;
  correctionPrice?: number;
  uploadedBy: string;
  uploadedAt: Date;
  isApproved: boolean;
  downloadCount: number;
}

export interface Correction {
  id: string;
  examId: string;
  fileUrl: string;
  price: number;
  purchaseCount: number;
}

export type PaymentMethod = 'card' | 'mobile-money' | 'cash';

export interface Purchase {
  id: string;
  userId: string;
  correctionId: string;
  examId: string;
  amount: number;
  purchasedAt: Date;
  paymentMethod: PaymentMethod;
}

export interface SearchFilters {
  query?: string;
  faculty?: string;
  field?: string;
  subject?: string;
  year?: number;
  semester?: Semester;
}