import { Exam, Correction, Purchase, SearchFilters } from '@/types';

// Mock data - in real app, this would come from your backend
const mockExams: Exam[] = [
  {
    id: '1',
    title: 'Analyse Mathématique - Session Normale 2024',
    faculty: 'sciences',
    field: 'mathematiques',
    subject: 'Analyse',
    year: 2024,
    semester: 'S1',
    examType: 'Normal',
    fileUrl: '/mock-exam.pdf',
    correctionId: '1',
    correctionPrice: 2000,
    uploadedBy: 'admin',
    uploadedAt: new Date('2024-01-15'),
    isApproved: true,
    downloadCount: 245
  },
  {
    id: '2',
    title: 'Programmation Java - Session Normale 2024',
    faculty: 'sciences',
    field: 'informatique',
    subject: 'Programmation',
    year: 2024,
    semester: 'S1',
    examType: 'Normal',
    fileUrl: '/mock-exam.pdf',
    correctionId: '2',
    correctionPrice: 2500,
    uploadedBy: 'admin',
    uploadedAt: new Date('2024-01-20'),
    isApproved: true,
    downloadCount: 189
  },
  {
    id: '3',
    title: 'Microéconomie - Session de Rattrapage 2024',
    faculty: 'economie',
    field: 'economie',
    subject: 'Microéconomie',
    year: 2024,
    semester: 'S1',
    examType: 'Rattrapage',
    fileUrl: '/mock-exam.pdf',
    correctionId: '3',
    correctionPrice: 1800,
    uploadedBy: 'admin',
    uploadedAt: new Date('2024-02-10'),
    isApproved: true,
    downloadCount: 156
  },
  {
    id: '4',
    title: 'Anatomie Générale - Session Normale 2023',
    faculty: 'medecine',
    field: 'medecine',
    subject: 'Anatomie',
    year: 2023,
    semester: 'S2',
    examType: 'Normal',
    fileUrl: '/mock-exam.pdf',
    correctionId: '4',
    correctionPrice: 3000,
    uploadedBy: 'admin',
    uploadedAt: new Date('2023-06-15'),
    isApproved: true,
    downloadCount: 312
  },
  {
    id: '5',
    title: 'Littérature Française - Session Normale 2024',
    faculty: 'lettres',
    field: 'lettres-francaises',
    subject: 'Littérature Française',
    year: 2024,
    semester: 'S2',
    examType: 'Normal',
    fileUrl: '/mock-exam.pdf',
    correctionId: '5',
    correctionPrice: 2200,
    uploadedBy: 'admin',
    uploadedAt: new Date('2024-06-20'),
    isApproved: true,
    downloadCount: 98
  }
];

const mockCorrections: Correction[] = [
  { id: '1', examId: '1', fileUrl: '/mock-correction.pdf', price: 2000, purchaseCount: 45 },
  { id: '2', examId: '2', fileUrl: '/mock-correction.pdf', price: 2500, purchaseCount: 32 },
  { id: '3', examId: '3', fileUrl: '/mock-correction.pdf', price: 1800, purchaseCount: 28 },
  { id: '4', examId: '4', fileUrl: '/mock-correction.pdf', price: 3000, purchaseCount: 67 },
  { id: '5', examId: '5', fileUrl: '/mock-correction.pdf', price: 2200, purchaseCount: 23 }
];

export class DataService {
  static async searchExams(filters: SearchFilters): Promise<Exam[]> {
    let results = [...mockExams];

    if (filters.faculty) {
      results = results.filter(exam => exam.faculty === filters.faculty);
    }

    if (filters.field) {
      results = results.filter(exam => exam.field === filters.field);
    }

    if (filters.subject) {
      results = results.filter(exam => exam.subject === filters.subject);
    }

    if (filters.year) {
      results = results.filter(exam => exam.year === filters.year);
    }

    if (filters.semester) {
      results = results.filter(exam => exam.semester === filters.semester);
    }

    if (filters.query) {
      const query = filters.query.toLowerCase();
      results = results.filter(exam => 
        exam.title.toLowerCase().includes(query) ||
        exam.subject.toLowerCase().includes(query)
      );
    }

    return results;
  }

  static async getExamById(id: string): Promise<Exam | null> {
    return mockExams.find(exam => exam.id === id) || null;
  }

  static async getCorrectionById(id: string): Promise<Correction | null> {
    return mockCorrections.find(correction => correction.id === id) || null;
  }

  static async getPopularExams(limit: number = 5): Promise<Exam[]> {
    return [...mockExams]
      .sort((a, b) => b.downloadCount - a.downloadCount)
      .slice(0, limit);
  }

  static async getRecentExams(limit: number = 5): Promise<Exam[]> {
    return [...mockExams]
      .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())
      .slice(0, limit);
  }

  static async purchaseCorrection(correctionId: string, userId: string): Promise<Purchase> {
    const correction = await this.getCorrectionById(correctionId);
    if (!correction) {
      throw new Error('Correction not found');
    }

    const purchase: Purchase = {
      id: Date.now().toString(),
      userId,
      correctionId,
      examId: correction.examId,
      amount: correction.price,
      purchasedAt: new Date(),
      paymentMethod: 'card'
    };

    // In real app, this would process payment and store in database
    console.log('Purchase processed:', purchase);
    
    return purchase;
  }

  static async getUserPurchases(userId: string): Promise<Purchase[]> {
    // Mock purchases - in real app, this would come from database
    return [];
  }
}