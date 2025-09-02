import { Stock } from '@/types'
import StockCard from '@/components/StockCard'

interface StockGridProps {
  stocks: Stock[]
}

export default function StockGrid({ stocks }: StockGridProps) {
  if (stocks.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No stocks found.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {stocks.map((stock) => (
        <StockCard key={stock.id} stock={stock} />
      ))}
    </div>
  )
}