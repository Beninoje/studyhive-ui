// User Types
export interface User {
  id: string;
  clerkId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  birthDay: number | null;
  birthMonth: string | null;
  birthYear: number | null;
  role: string | null;
  program: string | null;
  goals: string | null;
  referals: string | null;
  onboardingCompleted: boolean;
  createdAt: string;
  hive: Hive[];
}

// Hive Types
export interface Hive {
  id: string;
  name: string;
  userId: string;
  createdAt: string;
  courses?: Course[];
}

// Course Types
export interface Course {
  id: string;
  name: string;
  emoji: string;
  hiveId: string;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface UserApiResponse extends ApiResponse<User> {
  user?: User;
}

export interface HiveApiResponse extends ApiResponse<Hive> {
  hive?: Hive;
}

export interface HivesApiResponse extends ApiResponse<Hive[]> {
  hives?: Hive[];
}

// Onboarding Types
export interface OnboardingStep {
  step: number;
  firstName?: string;
  lastName?: string;
  birthDay?: number;
  birthMonth?: string;
  birthYear?: number;
  hiveName?: string;
  selectedProgram?: string;
  selectedStudyGoals?: string;
  selectedReferals?: string;
}

// Auth Types
export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

// Form Types
export interface CreateHiveForm {
  name: string;
}

export interface CreateCourseForm {
  name: string;
  emoji: string;
  hiveId: string;
}

// Utility Types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationParams;
} 