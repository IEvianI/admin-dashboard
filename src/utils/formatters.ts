export const formatCurrency = (value: number, compact = false): string => {
  if (compact && value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M€`
  if (compact && value >= 1_000) return `${(value / 1_000).toFixed(0)}k€`
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
}

export const formatNumber = (value: number): string =>
  new Intl.NumberFormat('fr-FR').format(value)

export const formatPercent = (value: number): string =>
  `${value > 0 ? '+' : ''}${value.toFixed(1)}%`

export const formatDate = (date: string): string => {
  if (date === '-') return '-'
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date))
}
