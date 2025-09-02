import { Alert } from '@/types'
import { Target, TrendingUp, TrendingDown, Zap, Building2 } from 'lucide-react'

interface AlertCardProps {
  alert: Alert
}

export default function AlertCard({ alert }: AlertCardProps) {
  const { metadata } = alert
  const stock = metadata?.stock
  
  // Get appropriate icon for alert type
  const getAlertIcon = (alertType: string) => {
    switch (alertType) {
      case 'price-above':
        return TrendingUp
      case 'price-below':
        return TrendingDown
      case 'percent-gain':
        return TrendingUp
      case 'percent-loss':
        return TrendingDown
      case 'volume-spike':
        return Zap
      default:
        return Target
    }
  }

  const AlertIcon = getAlertIcon(metadata?.alert_type?.key || '')

  // Format the target value based on alert type
  const formatTargetValue = (value: number, type: string) => {
    if (type === 'percent-gain' || type === 'percent-loss') {
      return `${value}%`
    }
    return `$${value.toLocaleString()}`
  }

  return (
    <div className={`card p-4 ${metadata?.active ? 'border-green-500/20 bg-green-500/5' : 'opacity-75'}`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          metadata?.active ? 'bg-green-500/20' : 'bg-muted'
        }`}>
          <AlertIcon className={`w-4 h-4 ${metadata?.active ? 'text-green-500' : 'text-muted-foreground'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate">
            {metadata?.alert_type?.value || 'Alert'}
          </p>
          <p className={`text-xs ${metadata?.active ? 'text-green-500' : 'text-muted-foreground'}`}>
            {metadata?.active ? 'Active' : 'Inactive'}
          </p>
        </div>
      </div>

      {stock && (
        <div className="flex items-center gap-2 mb-3">
          {stock.metadata?.logo ? (
            <img
              src={`${stock.metadata.logo.imgix_url}?w=40&h=40&fit=crop&auto=format,compress`}
              alt={`${stock.metadata?.company_name || stock.title} logo`}
              className="w-6 h-6 rounded-full object-cover"
            />
          ) : (
            <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
              <Building2 className="w-3 h-3 text-muted-foreground" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{stock.metadata?.symbol}</p>
            <p className="text-xs text-muted-foreground truncate">
              {stock.metadata?.company_name || stock.title}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Target:</span>
          <span className="font-medium text-sm">
            {metadata?.target_value && metadata?.alert_type ? 
              formatTargetValue(metadata.target_value, metadata.alert_type.key) : 
              'N/A'
            }
          </span>
        </div>
        
        {metadata?.created_date && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Created:</span>
            <span className="text-xs">
              {new Date(metadata.created_date).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}