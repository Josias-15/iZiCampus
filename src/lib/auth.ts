import { User } from '@/types';

// Mock authentication - in real app, this would connect to your backend
export class AuthService {
  private static currentUser: User | null = null;
  private static users: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      faculty: 'sciences',
      field: 'informatique',
      isVerified: true,
      purchases: [],
      role: 'student'
    },
    {
      id: 'admin',
      name: 'Admin User',
      email: 'admin@izicampus.com',
      faculty: 'administration',
      field: 'administration',
      isVerified: true,
      purchases: [],
      role: 'admin'
    }
  ];

  static async login(email: string, password: string): Promise<User | null> {
    // Mock login - in real app, this would validate against backend
    const user = this.users.find(u => u.email === email);
    if (user && password === 'password') {
      this.currentUser = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    }
    throw new Error('Email ou mot de passe incorrect');
  }

  static async register(userData: {
    name: string;
    email: string;
    password: string;
    faculty: string;
    field: string;
  }): Promise<User> {
    // Mock registration
    const existingUser = this.users.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('Un compte avec cet email existe déjà');
    }

    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      faculty: userData.faculty,
      field: userData.field,
      isVerified: false,
      purchases: [],
      role: 'student'
    };

    this.users.push(newUser);
    return newUser;
  }

  static async sendVerificationEmail(email: string): Promise<void> {
    // Mock email sending
    console.log(`Verification email sent to ${email}`);
  }

  static async resetPassword(email: string): Promise<void> {
    // Mock password reset
    console.log(`Password reset email sent to ${email}`);
  }

  static getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser;
    
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      this.currentUser = JSON.parse(stored);
      return this.currentUser;
    }
    
    return null;
  }

  static logout(): void {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  static async updateProfile(updates: Partial<User>): Promise<User> {
    if (!this.currentUser) throw new Error('Not authenticated');
    
    this.currentUser = { ...this.currentUser, ...updates };
    localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    
    // Update in users array
    const index = this.users.findIndex(u => u.id === this.currentUser!.id);
    if (index !== -1) {
      this.users[index] = this.currentUser;
    }
    
    return this.currentUser;
  }
}