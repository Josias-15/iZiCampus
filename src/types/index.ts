export interface User {
  id: string;
  name: string;
  email: string;
  faculty: string;
  field: string;
  isVerified: boolean;
  purchases: string[];
  role: 'student' | 'admin';
}

export interface Faculty {
  id: string;
  name: string;
  fields: Field[];
}

export interface Field {
  id: string;
  name: string;
  subjects: string[];
}

export interface Exam {
  id: string;
  title: string;
  faculty: string;
  field: string;
  subject: string;
  year: number;
  semester: 'S1' | 'S2';
  examType: 'Normal' | 'Rattrapage';
  fileUrl: string;
  correctionId: string;
  correctionPrice: number;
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

export interface Purchase {
  id: string;
  examId: string;
  correctionId: string;
  userId: string;
  amount: number;
  purchaseDate: Date;
  status: 'pending' | 'completed' | 'failed';
}

export interface SearchFilters {
  faculty?: string;
  field?: string;
  subject?: string;
  year?: number;
  semester?: 'S1' | 'S2';
  examType?: 'Normal' | 'Rattrapage';
  priceRange?: {
    min: number;
    max: number;
  };
}
