export type UserRole = 'admin' | 'editor' | 'viewer'
export type UserStatus = 'active' | 'inactive' | 'pending'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  avatar: string
  department: string
  createdAt: string
  lastLogin: string
}

export interface Stats {
  totalRevenue: number
  totalUsers: number
  activeProjects: number
  conversionRate: number
  revenueChange: number
  usersChange: number
  projectsChange: number
  conversionChange: number
}

export interface RevenueData {
  month: string
  revenue: number
  expenses: number
  profit: number
}

export interface UserGrowthData {
  month: string
  total: number
  new: number
  churned: number
}

export interface Activity {
  id: string
  user: string
  action: string
  target: string
  time: string
  avatar: string
}

export interface UserFilters {
  search: string
  role: UserRole | 'all'
  status: UserStatus | 'all'
  page: number
  perPage: number
}

export interface PaginatedUsers {
  data: User[]
  total: number
  page: number
  perPage: number
  totalPages: number
}
