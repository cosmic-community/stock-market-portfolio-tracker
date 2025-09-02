import { getPortfolios } from '@/lib/cosmic'
import PortfolioCard from '@/components/PortfolioCard'
import { PieChart } from 'lucide-react'

export default async function PortfoliosPage() {
  const portfolios = await getPortfolios()

  if (portfolios.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <PieChart className="w-8 h-8" />
            Your Portfolios
          </h1>
          <div className="max-w-md mx-auto p-8 text-center">
            <p className="text-muted-foreground mb-4">
              No portfolios found. Start building your investment portfolio today.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
          <PieChart className="w-8 h-8" />
          Your Portfolios
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Track and manage your investment portfolios with detailed performance metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolios.map((portfolio) => (
          <PortfolioCard key={portfolio.id} portfolio={portfolio} />
        ))}
      </div>
    </div>
  )
}