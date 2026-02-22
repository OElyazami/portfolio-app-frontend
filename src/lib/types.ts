// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  code: number;
  content: T;
  message?: string;
}

export interface ApiErrorContent {
  code: number;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ApiErrorResponse {
  success: false;
  code: number;
  content: ApiErrorContent;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

// ─── Entity Types ─────────────────────────────────────────────────────────────

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
  hasProfile: boolean;
}

export interface Profile {
  id: number;
  firstName: string;
  lastName: string;
  jobTitle: string | null;
  bio: string | null;
  avatarImage: string | null;
  website: string | null;
  address: string | null;
  contactEmail: string | null;
  mobileNumber: string | null;
  landLineNumber: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  isActive: boolean;
  projectCount?: number;
}

export interface Certification {
  id: number;
  title: string;
  description: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Client {
  id: number;
  name: string;
  logoImage: string | null;
}

export interface Company {
  id: number;
  title: string;
  description: string | null;
  logoImage: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Skill {
  id: number;
  name: string;
  icon: string | null;
  yearsOfExperience: number | null;
  isFeatured: boolean;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  coverImage: string | null;
  projectUrl: string | null;
  repositoryUrl: string | null;
  startDate: string | null;
  endDate: string | null;
  isFeatured: boolean;
  status: string | null;
  categories: Category[];
  skills: Skill[];
  client: Client | null;
  company: Company | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectStatistics {
  totalProjects: number;
  featuredProjects: number;
  completedProjects: number;
  inProgressProjects: number;
  categoriesUsed: number;
  skillsUsed: number;
}

// ─── Input DTOs ───────────────────────────────────────────────────────────────

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface CreateProjectInput {
  title: string;
  description?: string;
  shortDescription?: string;
  coverImage?: string;
  projectUrl?: string;
  repositoryUrl?: string;
  startDate?: string;
  endDate?: string;
  isFeatured?: boolean;
  status?: string;
  categoryIds?: number[];
  skillIds?: number[];
  clientId?: number;
  companyId?: number;
}

export interface UpdateProjectInput extends Partial<CreateProjectInput> {}

export interface CreateSkillInput {
  name: string;
  icon?: string;
  yearsOfExperience?: number;
  isFeatured?: boolean;
}

export interface UpdateSkillInput extends Partial<CreateSkillInput> {}

export interface CreateCategoryInput {
  name: string;
  slug?: string;
  description?: string;
  color?: string;
  icon?: string;
  isActive?: boolean;
}

export interface UpdateCategoryInput extends Partial<CreateCategoryInput> {}

export interface CreateCertificationInput {
  title: string;
  description?: string;
}

export interface UpdateCertificationInput extends Partial<CreateCertificationInput> {}

export interface CreateCompanyInput {
  title: string;
  description?: string;
  logoImage?: string;
}

export interface UpdateCompanyInput extends Partial<CreateCompanyInput> {}

export interface CreateClientInput {
  name: string;
  logoImage?: string;
}

export interface UpdateClientInput extends Partial<CreateClientInput> {}

export interface CreateProfileInput {
  firstName: string;
  lastName: string;
  jobTitle?: string;
  bio?: string;
  avatarImage?: string;
  website?: string;
  address?: string;
  contactEmail?: string;
  mobileNumber?: string;
  landLineNumber?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export interface UpdateProfileInput extends Partial<CreateProfileInput> {}

// ─── Paginated ────────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
