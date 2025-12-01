// Authentication Service (Phase 1 - Mock Implementation)
// Phase 2 will replace with real backend API calls

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'employee' | 'manager' | 'admin';
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
  role: 'employee' | 'manager';
}

// Mock user database (Phase 1)
const MOCK_USERS: User[] = [
  {
    id: 'admin_1',
    email: 'admin@acme.com',
    name: 'Admin User',
    role: 'admin',
    status: 'approved',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'emp_1',
    email: 'john@acme.com',
    name: 'John Doe',
    role: 'employee',
    status: 'approved',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'mgr_1',
    email: 'sarah@acme.com',
    name: 'Sarah Manager',
    role: 'manager',
    status: 'approved',
    createdAt: '2024-01-20T00:00:00Z',
  },
];

// Mock passwords (Phase 1 - will be hashed in Phase 2)
const MOCK_PASSWORDS: Record<string, string> = {
  'admin@acme.com': 'admin123',
  'john@acme.com': 'john123',
  'sarah@acme.com': 'sarah123',
};

// Helper to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  // Login
  async login(credentials: LoginCredentials): Promise<User> {
    await delay(500);

    const user = MOCK_USERS.find(u => u.email === credentials.email);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    if (MOCK_PASSWORDS[credentials.email] !== credentials.password) {
      throw new Error('Invalid email or password');
    }

    if (user.status === 'pending') {
      throw new Error('Your account is pending admin approval. Please check back later.');
    }

    if (user.status === 'rejected') {
      throw new Error('Your account has been rejected. Please contact HR.');
    }

    return user;
  },

  // Signup
  async signup(data: SignupData): Promise<User> {
    await delay(500);

    // Check if email already exists
    const existingUser = MOCK_USERS.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // Create new user with pending status
    const newUser: User = {
      id: 'user_' + Date.now(),
      email: data.email,
      name: data.name,
      role: data.role,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Add to mock database
    MOCK_USERS.push(newUser);
    MOCK_PASSWORDS[data.email] = data.password;

    return newUser;
  },

  // Get current user from localStorage
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('current_user');
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  // Save current user to localStorage
  setCurrentUser(user: User): void {
    localStorage.setItem('current_user', JSON.stringify(user));
    localStorage.setItem('auth_token', 'mock_token_' + user.id);
    localStorage.setItem('auth_time', Date.now().toString());
  },

  // Logout
  logout(): void {
    localStorage.removeItem('current_user');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_time');
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const user = this.getCurrentUser();
    const authTime = localStorage.getItem('auth_time');
    
    if (!user || !authTime) return false;

    // Check if session is still valid (24 hours)
    const authAge = Date.now() - parseInt(authTime);
    const twentyFourHours = 24 * 60 * 60 * 1000;

    return authAge < twentyFourHours;
  },

  // Admin: Get all pending users
  async getPendingUsers(): Promise<User[]> {
    await delay(300);
    return MOCK_USERS.filter(u => u.status === 'pending');
  },

  // Admin: Get all users
  async getAllUsers(): Promise<User[]> {
    await delay(300);
    return [...MOCK_USERS];
  },

  // Admin: Approve user
  async approveUser(userId: string, adminId: string): Promise<User> {
    await delay(300);
    
    const user = MOCK_USERS.find(u => u.id === userId);
    if (!user) throw new Error('User not found');

    user.status = 'approved';
    user.approvedAt = new Date().toISOString();
    user.approvedBy = adminId;

    return user;
  },

  // Admin: Reject user
  async rejectUser(userId: string): Promise<User> {
    await delay(300);
    
    const user = MOCK_USERS.find(u => u.id === userId);
    if (!user) throw new Error('User not found');

    user.status = 'rejected';

    return user;
  },

  // Check if user has admin role
  isAdmin(user: User | null): boolean {
    return user?.role === 'admin' && user?.status === 'approved';
  },

  // Check if user has manager role
  isManager(user: User | null): boolean {
    return (user?.role === 'manager' || user?.role === 'admin') && user?.status === 'approved';
  },
};



