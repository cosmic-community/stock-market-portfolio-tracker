import { getAlerts } from '@/lib/cosmic'
import AlertCard from '@/components/AlertCard'
import { Target } from 'lucide-react'

export default async function AlertsPage() {
  const alerts = await getAlerts()

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
          <Target className="w-8 h-8" />
          Price Alerts
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Manage your stock price alerts and stay informed about market movements
        </p>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No alerts configured yet. Set up alerts to monitor your stocks.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {alerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      )}
    </div>
  )
}