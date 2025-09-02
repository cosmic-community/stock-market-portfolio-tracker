import { Portfolio } from '@/types'
import { PieChart, DollarSign, Calendar } from 'lucide-react'

interface PortfolioCardProps {
  portfolio: Portfolio
}

export default function PortfolioCard({ portfolio }: PortfolioCardProps) {
  const { metadata } = portfolio
  const holdings = metadata?.holdings || []
  
  // Calculate total shares across all holdings
  const totalShares = holdings.reduce((sum, holding) => sum + holding.shares, 0)
  
  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  return (
    <div className="card p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
          <PieChart className="w-5 h-5 text-green-500" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{metadata?.portfolio_name || portfolio.title}</h3>
          <p className="text-xs text-muted-foreground">Portfolio</p>
        </div>
      </div>

      <div className="space-y-3">
        {metadata?.total_value && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <DollarSign className="w-3 h-3" />
              Total Value
            </span>
            <span className="font-semibold text-green-500">
              {formatCurrency(metadata.total_value)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Holdings</span>
          <span className="font-medium">{holdings.length} stocks</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Total Shares</span>
          <span className="font-medium">{totalShares.toLocaleString()}</span>
        </div>

        {metadata?.created_date && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              Created
            </span>
            <span>{new Date(metadata.created_date).toLocaleDateString()}</span>
          </div>
        )}
      </div>

      {holdings.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="text-xs font-medium text-muted-foreground mb-2">Top Holdings</h4>
          <div className="space-y-1">
            {holdings.slice(0, 3).map((holding, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <span className="font-mono">{holding.symbol}</span>
                <span className="text-muted-foreground">
                  {holding.shares} @ {formatCurrency(holding.average_cost)}
                </span>
              </div>
            ))}
            {holdings.length > 3 && (
              <p className="text-xs text-muted-foreground">
                +{holdings.length - 3} more holdings
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}