import { Euro, Users, Folder, TrendingUp } from 'lucide-react'
import { StatsCard } from '../components/ui/StatsCard'
import { Card } from '../components/ui/Card'
import { RevenueChart } from '../components/charts/RevenueChart'
import { UserGrowthChart } from '../components/charts/UserGrowthChart'
import { Avatar } from '../components/ui/Avatar'
import { PageLoader } from '../components/ui/Spinner'
import { useStats, useRevenueData, useUserGrowthData, useRecentActivity } from '../hooks/useStats'
import { formatCurrency, formatNumber } from '../utils/formatters'

export function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useStats()
  const { data: revenue, isLoading: revLoading } = useRevenueData()
  const { data: growth, isLoading: growthLoading } = useUserGrowthData()
  const { data: activity } = useRecentActivity()

  if (statsLoading) return <PageLoader />

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard
          title="Revenus totaux"
          value={formatCurrency(stats!.totalRevenue)}
          change={stats!.revenueChange}
          icon={Euro}
          color="blue"
        />
        <StatsCard
          title="Utilisateurs"
          value={formatNumber(stats!.totalUsers)}
          change={stats!.usersChange}
          icon={Users}
          color="emerald"
        />
        <StatsCard
          title="Projets actifs"
          value={String(stats!.activeProjects)}
          change={stats!.projectsChange}
          icon={Folder}
          color="violet"
        />
        <StatsCard
          title="Taux de conversion"
          value={`${stats!.conversionRate}%`}
          change={stats!.conversionChange}
          icon={TrendingUp}
          color="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Revenus & Dépenses</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Évolution sur 12 mois</p>
            </div>
          </div>
          {revLoading ? <PageLoader /> : <RevenueChart data={revenue!} />}
        </Card>

        <Card>
          <div className="mb-6">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Croissance utilisateurs</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Nouveaux vs perdus</p>
          </div>
          {growthLoading ? <PageLoader /> : <UserGrowthChart data={growth!} />}
        </Card>
      </div>

      {/* Activity + Top stats */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Activité récente</h2>
          <div className="space-y-4">
            {activity?.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <Avatar src={item.avatar} name={item.user} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-medium text-gray-900 dark:text-white">{item.user}</span>{' '}
                    {item.action}{' '}
                    <span className="font-medium text-primary-600 dark:text-primary-400">{item.target}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Répartition des rôles</h2>
          <div className="space-y-3">
            {[
              { label: 'Admin', count: 5, color: 'bg-blue-500', pct: 25 },
              { label: 'Éditeur', count: 8, color: 'bg-violet-500', pct: 40 },
              { label: 'Lecteur', count: 7, color: 'bg-gray-400', pct: 35 },
            ].map((role) => (
              <div key={role.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">{role.label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{role.count}</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${role.color} rounded-full transition-all duration-700`}
                    style={{ width: `${role.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Utilisateurs actifs</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">14 / 20</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">En attente</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">3</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Inactifs</span>
              <span className="font-semibold text-red-600 dark:text-red-400">3</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
