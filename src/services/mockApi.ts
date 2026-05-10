import type { User, Stats, RevenueData, UserGrowthData, Activity, PaginatedUsers, UserFilters } from '../types'

const delay = (ms: number) => new Promise(res => setTimeout(res, ms))

const AVATARS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Anita',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Luca',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe',
]

const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Martin', email: 'alice@techcorp.io', role: 'admin', status: 'active', avatar: AVATARS[0], department: 'Engineering', createdAt: '2023-01-15', lastLogin: '2024-05-09' },
  { id: '2', name: 'Bob Dupont', email: 'bob@techcorp.io', role: 'editor', status: 'active', avatar: AVATARS[1], department: 'Marketing', createdAt: '2023-02-20', lastLogin: '2024-05-08' },
  { id: '3', name: 'Chloé Bernard', email: 'chloe@techcorp.io', role: 'viewer', status: 'inactive', avatar: AVATARS[2], department: 'Design', createdAt: '2023-03-10', lastLogin: '2024-04-20' },
  { id: '4', name: 'David Leroy', email: 'david@techcorp.io', role: 'editor', status: 'active', avatar: AVATARS[3], department: 'Sales', createdAt: '2023-04-05', lastLogin: '2024-05-07' },
  { id: '5', name: 'Emma Girard', email: 'emma@techcorp.io', role: 'admin', status: 'active', avatar: AVATARS[4], department: 'Engineering', createdAt: '2023-05-12', lastLogin: '2024-05-10' },
  { id: '6', name: 'François Morel', email: 'francois@techcorp.io', role: 'viewer', status: 'pending', avatar: AVATARS[5], department: 'Finance', createdAt: '2023-06-18', lastLogin: '2024-05-01' },
  { id: '7', name: 'Grace Petit', email: 'grace@techcorp.io', role: 'editor', status: 'active', avatar: AVATARS[6], department: 'HR', createdAt: '2023-07-22', lastLogin: '2024-05-09' },
  { id: '8', name: 'Hugo Simon', email: 'hugo@techcorp.io', role: 'viewer', status: 'active', avatar: AVATARS[7], department: 'Support', createdAt: '2023-08-30', lastLogin: '2024-05-06' },
  { id: '9', name: 'Inès Laurent', email: 'ines@techcorp.io', role: 'editor', status: 'inactive', avatar: AVATARS[8], department: 'Marketing', createdAt: '2023-09-14', lastLogin: '2024-03-15' },
  { id: '10', name: 'Julien Thomas', email: 'julien@techcorp.io', role: 'admin', status: 'active', avatar: AVATARS[9], department: 'Engineering', createdAt: '2023-10-01', lastLogin: '2024-05-10' },
  { id: '11', name: 'Karim Benali', email: 'karim@techcorp.io', role: 'viewer', status: 'active', avatar: AVATARS[0], department: 'Design', createdAt: '2023-10-15', lastLogin: '2024-05-05' },
  { id: '12', name: 'Laura Rousseau', email: 'laura@techcorp.io', role: 'editor', status: 'pending', avatar: AVATARS[1], department: 'Sales', createdAt: '2023-11-02', lastLogin: '2024-04-28' },
  { id: '13', name: 'Marc Fontaine', email: 'marc@techcorp.io', role: 'viewer', status: 'active', avatar: AVATARS[2], department: 'Finance', createdAt: '2023-11-20', lastLogin: '2024-05-03' },
  { id: '14', name: 'Nina Chevalier', email: 'nina@techcorp.io', role: 'admin', status: 'active', avatar: AVATARS[3], department: 'Engineering', createdAt: '2023-12-05', lastLogin: '2024-05-09' },
  { id: '15', name: 'Oscar Perrin', email: 'oscar@techcorp.io', role: 'editor', status: 'inactive', avatar: AVATARS[4], department: 'HR', createdAt: '2024-01-10', lastLogin: '2024-04-10' },
  { id: '16', name: 'Pauline Roux', email: 'pauline@techcorp.io', role: 'viewer', status: 'active', avatar: AVATARS[5], department: 'Support', createdAt: '2024-01-25', lastLogin: '2024-05-08' },
  { id: '17', name: 'Quentin Blanc', email: 'quentin@techcorp.io', role: 'editor', status: 'active', avatar: AVATARS[6], department: 'Marketing', createdAt: '2024-02-14', lastLogin: '2024-05-07' },
  { id: '18', name: 'Romain Garnier', email: 'romain@techcorp.io', role: 'viewer', status: 'pending', avatar: AVATARS[7], department: 'Design', createdAt: '2024-02-28', lastLogin: '2024-04-30' },
  { id: '19', name: 'Sophie Lefebvre', email: 'sophie@techcorp.io', role: 'editor', status: 'active', avatar: AVATARS[8], department: 'Sales', createdAt: '2024-03-15', lastLogin: '2024-05-10' },
  { id: '20', name: 'Thomas Mercier', email: 'thomas@techcorp.io', role: 'admin', status: 'active', avatar: AVATARS[9], department: 'Engineering', createdAt: '2024-04-01', lastLogin: '2024-05-10' },
]

let usersStore = [...MOCK_USERS]

export const fetchStats = async (): Promise<Stats> => {
  await delay(600)
  return {
    totalRevenue: 847_320,
    totalUsers: usersStore.length,
    activeProjects: 24,
    conversionRate: 3.6,
    revenueChange: 12.5,
    usersChange: 8.2,
    projectsChange: -2.1,
    conversionChange: 0.4,
  }
}

export const fetchRevenueData = async (): Promise<RevenueData[]> => {
  await delay(700)
  return [
    { month: 'Jan', revenue: 52000, expenses: 38000, profit: 14000 },
    { month: 'Fév', revenue: 61000, expenses: 42000, profit: 19000 },
    { month: 'Mar', revenue: 58000, expenses: 40000, profit: 18000 },
    { month: 'Avr', revenue: 74000, expenses: 45000, profit: 29000 },
    { month: 'Mai', revenue: 69000, expenses: 43000, profit: 26000 },
    { month: 'Juin', revenue: 83000, expenses: 52000, profit: 31000 },
    { month: 'Juil', revenue: 78000, expenses: 49000, profit: 29000 },
    { month: 'Août', revenue: 91000, expenses: 55000, profit: 36000 },
    { month: 'Sep', revenue: 87000, expenses: 51000, profit: 36000 },
    { month: 'Oct', revenue: 96000, expenses: 58000, profit: 38000 },
    { month: 'Nov', revenue: 103000, expenses: 62000, profit: 41000 },
    { month: 'Déc', revenue: 94000, expenses: 57000, profit: 37000 },
  ]
}

export const fetchUserGrowthData = async (): Promise<UserGrowthData[]> => {
  await delay(650)
  return [
    { month: 'Jan', total: 120, new: 18, churned: 3 },
    { month: 'Fév', total: 135, new: 22, churned: 7 },
    { month: 'Mar', total: 148, new: 19, churned: 6 },
    { month: 'Avr', total: 162, new: 24, churned: 10 },
    { month: 'Mai', total: 175, new: 28, churned: 15 },
    { month: 'Juin', total: 190, new: 31, churned: 16 },
    { month: 'Juil', total: 208, new: 35, churned: 17 },
    { month: 'Août', total: 225, new: 29, churned: 12 },
    { month: 'Sep', total: 241, new: 26, churned: 10 },
    { month: 'Oct', total: 256, new: 22, churned: 7 },
    { month: 'Nov', total: 271, new: 20, churned: 5 },
    { month: 'Déc', total: 284, new: 18, churned: 5 },
  ]
}

export const fetchRecentActivity = async (): Promise<Activity[]> => {
  await delay(400)
  return [
    { id: '1', user: 'Alice Martin', action: 'a créé', target: 'Projet Alpha', time: 'il y a 5 min', avatar: AVATARS[0] },
    { id: '2', user: 'Emma Girard', action: 'a modifié', target: 'Rapport Q2', time: 'il y a 12 min', avatar: AVATARS[4] },
    { id: '3', user: 'Julien Thomas', action: 'a supprimé', target: 'Brouillon #12', time: 'il y a 34 min', avatar: AVATARS[9] },
    { id: '4', user: 'Sophie Lefebvre', action: 'a invité', target: 'Thomas Mercier', time: 'il y a 1h', avatar: AVATARS[8] },
    { id: '5', user: 'David Leroy', action: 'a archivé', target: 'Campagne Été 2023', time: 'il y a 2h', avatar: AVATARS[3] },
  ]
}

export const fetchUsers = async (filters: UserFilters): Promise<PaginatedUsers> => {
  await delay(500)

  let filtered = [...usersStore]

  if (filters.search) {
    const q = filters.search.toLowerCase()
    filtered = filtered.filter(
      u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.department.toLowerCase().includes(q)
    )
  }

  if (filters.role !== 'all') {
    filtered = filtered.filter(u => u.role === filters.role)
  }

  if (filters.status !== 'all') {
    filtered = filtered.filter(u => u.status === filters.status)
  }

  const total = filtered.length
  const totalPages = Math.ceil(total / filters.perPage)
  const start = (filters.page - 1) * filters.perPage
  const data = filtered.slice(start, start + filters.perPage)

  return { data, total, page: filters.page, perPage: filters.perPage, totalPages }
}

export const deleteUser = async (id: string): Promise<void> => {
  await delay(400)
  usersStore = usersStore.filter(u => u.id !== id)
}

export const updateUser = async (id: string, updates: Partial<User>): Promise<User> => {
  await delay(400)
  const idx = usersStore.findIndex(u => u.id === id)
  if (idx === -1) throw new Error('User not found')
  usersStore[idx] = { ...usersStore[idx], ...updates }
  return usersStore[idx]
}

export const createUser = async (data: Omit<User, 'id' | 'createdAt' | 'lastLogin' | 'avatar'>): Promise<User> => {
  await delay(400)
  const newUser: User = {
    ...data,
    id: String(Date.now()),
    avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
    createdAt: new Date().toISOString().split('T')[0],
    lastLogin: '-',
  }
  usersStore = [newUser, ...usersStore]
  return newUser
}
