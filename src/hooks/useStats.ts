import { useQuery } from '@tanstack/react-query'
import { fetchStats, fetchRevenueData, fetchUserGrowthData, fetchRecentActivity } from '../services/mockApi'

export const useStats = () =>
  useQuery({ queryKey: ['stats'], queryFn: fetchStats, staleTime: 30_000 })

export const useRevenueData = () =>
  useQuery({ queryKey: ['revenue'], queryFn: fetchRevenueData, staleTime: 60_000 })

export const useUserGrowthData = () =>
  useQuery({ queryKey: ['userGrowth'], queryFn: fetchUserGrowthData, staleTime: 60_000 })

export const useRecentActivity = () =>
  useQuery({ queryKey: ['activity'], queryFn: fetchRecentActivity, staleTime: 30_000 })
