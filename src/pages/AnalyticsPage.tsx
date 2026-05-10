import { Card } from '../components/ui/Card'
import { RevenueChart } from '../components/charts/RevenueChart'
import { UserGrowthChart } from '../components/charts/UserGrowthChart'
import { ProfitChart } from '../components/charts/ProfitChart'
import { PageLoader } from '../components/ui/Spinner'
import { useRevenueData, useUserGrowthData } from '../hooks/useStats'
import { formatCurrency, formatNumber } from '../utils/formatters'

export function AnalyticsPage() {
  const { data: revenue, isLoading: revLoading } = useRevenueData()
  const { data: growth, isLoading: growthLoading } = useUserGrowthData()

  const totalRevenue = revenue?.reduce((a, b) => a + b.revenue, 0) ?? 0
  const totalProfit = revenue?.reduce((a, b) => a + b.profit, 0) ?? 0
  const totalNewUsers = growth?.reduce((a, b) => a + b.new, 0) ?? 0
  const totalChurned = growth?.reduce((a, b) => a + b.churned, 0) ?? 0

  return (
    <div className="space-y-6">
      {/* Summary row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenu annuel', value: formatCurrency(totalRevenue), sub: 'Cumul 12 mois', color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Profit net', value: formatCurrency(totalProfit), sub: `Marge ${((totalProfit / totalRevenue) * 100).toFixed(1)}%`, color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Nouveaux users', value: formatNumber(totalNewUsers), sub: 'Acquisitions 12 mois', color: 'text-violet-600 dark:text-violet-400' },
          { label: 'Churn total', value: formatNumber(totalChurned), sub: `Rétention ${(100 - (totalChurned / totalNewUsers) * 100).toFixed(0)}%`, color: 'text-amber-600 dark:text-amber-400' },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
          </Card>
        ))}
      </div>

      {/* Revenue Area Chart */}
      <Card>
        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Revenus & Dépenses détaillées</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Analyse mensuelle complète</p>
        </div>
        {revLoading ? <PageLoader /> : <RevenueChart data={revenue!} />}
      </Card>

      {/* Profit Line Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card>
          <div className="mb-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Évolution du profit</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Profit mensuel net</p>
          </div>
          {revLoading ? <PageLoader /> : <ProfitChart data={revenue!} />}
        </Card>

        <Card>
          <div className="mb-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Croissance vs Churn</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Acquisition et perte d'utilisateurs</p>
          </div>
          {growthLoading ? <PageLoader /> : <UserGrowthChart data={growth!} />}
        </Card>
      </div>

      {/* Monthly breakdown table */}
      <Card padding={false}>
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Détail mensuel</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {['Mois', 'Revenus', 'Dépenses', 'Profit', 'Marge'].map(h => (
                  <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
              {revenue?.map((row) => (
                <tr key={row.month} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-3 font-medium text-gray-900 dark:text-white">{row.month}</td>
                  <td className="px-6 py-3 text-blue-600 dark:text-blue-400">{formatCurrency(row.revenue)}</td>
                  <td className="px-6 py-3 text-amber-600 dark:text-amber-400">{formatCurrency(row.expenses)}</td>
                  <td className="px-6 py-3 text-emerald-600 dark:text-emerald-400 font-medium">{formatCurrency(row.profit)}</td>
                  <td className="px-6 py-3">
                    <span className="text-gray-600 dark:text-gray-400">
                      {((row.profit / row.revenue) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
