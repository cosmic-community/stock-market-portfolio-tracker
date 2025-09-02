import { getNewsArticles } from '@/lib/cosmic'
import NewsCard from '@/components/NewsCard'
import CategoryFilter from '@/components/CategoryFilter'
import { Newspaper } from 'lucide-react'

export default async function NewsPage() {
  const articles = await getNewsArticles()

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
          <Newspaper className="w-8 h-8" />
          Market News
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Stay informed with the latest market news, earnings reports, and financial analysis
        </p>
      </div>

      <CategoryFilter articles={articles} />

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No news articles available at the moment.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}