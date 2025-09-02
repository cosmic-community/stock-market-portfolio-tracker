import { Stock } from '@/types'
import { Building2 } from 'lucide-react'

interface StockCardProps {
  stock: Stock
}

export default function StockCard({ stock }: StockCardProps) {
  const { metadata } = stock
  
  return (
    <div className="card p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        {metadata?.logo ? (
          <img
            src={`${metadata.logo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
            alt={`${metadata?.company_name || stock.title} logo`}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
            <Building2 className="w-5 h-5 text-muted-foreground" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">{metadata?.company_name || stock.title}</p>
          <p className="text-xs text-muted-foreground font-mono">{metadata?.symbol}</p>
        </div>
      </div>
      
      <div className="space-y-2">
        {metadata?.sector && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Sector:</span>
            <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
              {metadata.sector.value}
            </span>
          </div>
        )}
        
        {metadata?.exchange && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Exchange:</span>
            <span className="font-mono">{metadata.exchange}</span>
          </div>
        )}
      </div>
      
      {metadata?.description && (
        <p className="text-xs text-muted-foreground mt-3 line-clamp-2">
          {metadata.description}
        </p>
      )}
    </div>
  )
}