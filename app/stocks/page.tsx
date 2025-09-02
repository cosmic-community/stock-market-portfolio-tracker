import { getStocks } from '@/lib/cosmic'
import StockGrid from '@/components/StockGrid'
import SectorFilter from '@/components/SectorFilter'
import { TrendingUp } from 'lucide-react'

export default async function StocksPage() {
  const stocks = await getStocks()

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
          <TrendingUp className="w-8 h-8" />
          Stock Database
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our comprehensive database of stocks with detailed company information and sector analysis
        </p>
      </div>

      <SectorFilter stocks={stocks} />
      
      <StockGrid stocks={stocks} />
    </div>
  )
}