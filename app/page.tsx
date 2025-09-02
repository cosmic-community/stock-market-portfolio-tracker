import { getStocks, getPortfolios, getNewsArticles, getAlerts } from '@/lib/cosmic'
import StockGrid from '@/components/StockGrid'
import PortfolioCard from '@/components/PortfolioCard'
import NewsCard from '@/components/NewsCard'
import AlertCard from '@/components/AlertCard'
import { TrendingUp, Target, Newspaper, PieChart } from 'lucide-react'

export default async function HomePage() {
  // Fetch all data in parallel
  const [stocks, portfolios, newsArticles, alerts] = await Promise.all([
    getStocks(),
    getPortfolios(),
    getNewsArticles(),
    getAlerts()
  ])

  // Get top stocks for featured section (first 6)
  const featuredStocks = stocks.slice(0, 6)
  
  // Get latest news articles (first 3)
  const latestNews = newsArticles.slice(0, 3)
  
  // Get active alerts (first 4)
  const activeAlerts = alerts.filter(alert => alert.metadata?.active).slice(0, 4)

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          Portfolio Tracker
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Track your investments, monitor stock performance, and stay informed with real-time market data
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <PieChart className="w-4 h-4" />
            <span>{portfolios.length} Portfolios</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span>{stocks.length} Stocks</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            <span>{alerts.length} Alerts</span>
          </div>
          <div className="flex items-center gap-2">
            <Newspaper className="w-4 h-4" />
            <span>{newsArticles.length} News Articles</span>
          </div>
        </div>
      </section>

      {/* Portfolios Section */}
      {portfolios.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <PieChart className="w-6 h-6" />
            Your Portfolios
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Stocks */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="w-6 h-6" />
          Featured Stocks
        </h2>
        <StockGrid stocks={featuredStocks} />
      </section>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="w-6 h-6" />
            Active Alerts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </section>
      )}

      {/* Latest News */}
      {latestNews.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Newspaper className="w-6 h-6" />
            Latest News
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}