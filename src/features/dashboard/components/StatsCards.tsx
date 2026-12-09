import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { STATS } from '@/features/dashboard/types'
import { StatsGrid } from '@/features/dashboard/components/StatsGrid'
import { useSuspenseQuery } from '@tanstack/react-query'
import { getDashboardStats } from '../api'
import { statsKeys } from '../queryKeys'

export const StatsCards = () => {
  const { data } = useSuspenseQuery({
    queryKey: statsKeys.all,
    queryFn: getDashboardStats,
  })
  return (
    <StatsGrid>
      {STATS.map(({ key, label }) => {
        return (
          <Card key={key}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              <CardTitle className="text-3xl tabular-nums">{data?.[key]}</CardTitle>
            </CardHeader>
          </Card>
        )
      })}
    </StatsGrid>
  )
}
