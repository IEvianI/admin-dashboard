import type { UserRole, UserStatus } from '../../types'

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'default'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
}

const variants: Record<BadgeVariant, string> = {
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  error: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: UserStatus }) {
  const map: Record<UserStatus, { label: string; variant: BadgeVariant }> = {
    active: { label: 'Actif', variant: 'success' },
    inactive: { label: 'Inactif', variant: 'error' },
    pending: { label: 'En attente', variant: 'warning' },
  }
  const { label, variant } = map[status]
  return <Badge variant={variant}>{label}</Badge>
}

export function RoleBadge({ role }: { role: UserRole }) {
  const map: Record<UserRole, { label: string; variant: BadgeVariant }> = {
    admin: { label: 'Admin', variant: 'info' },
    editor: { label: 'Éditeur', variant: 'default' },
    viewer: { label: 'Lecteur', variant: 'default' },
  }
  const { label, variant } = map[role]
  return <Badge variant={variant}>{label}</Badge>
}
