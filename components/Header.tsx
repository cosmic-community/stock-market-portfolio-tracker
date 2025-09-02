import Link from 'next/link'
import { TrendingUp, PieChart, Target, Newspaper } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <TrendingUp className="w-6 h-6 text-green-500" />
            Portfolio Tracker
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link 
              href="/portfolios" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <PieChart className="w-4 h-4" />
              <span className="hidden sm:inline">Portfolios</span>
            </Link>
            <Link 
              href="/stocks" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Stocks</span>
            </Link>
            <Link 
              href="/alerts" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Alerts</span>
            </Link>
            <Link 
              href="/news" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Newspaper className="w-4 h-4" />
              <span className="hidden sm:inline">News</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}