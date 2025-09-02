import { NewsArticle } from '@/types'
import { Calendar, User, ExternalLink } from 'lucide-react'

interface NewsCardProps {
  article: NewsArticle
}

export default function NewsCard({ article }: NewsCardProps) {
  const { metadata } = article
  
  return (
    <article className="card overflow-hidden hover:shadow-lg transition-shadow">
      {metadata?.featured_image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={`${metadata.featured_image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={metadata?.headline || article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6 space-y-3">
        {metadata?.category && (
          <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded">
            {metadata.category.value}
          </span>
        )}
        
        <h3 className="font-semibold text-lg line-clamp-2 leading-tight">
          {metadata?.headline || article.title}
        </h3>
        
        {metadata?.summary && (
          <p className="text-muted-foreground text-sm line-clamp-3">
            {metadata.summary}
          </p>
        )}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
          <div className="flex items-center gap-4">
            {metadata?.author && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{metadata.author}</span>
              </div>
            )}
            {metadata?.published_date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(metadata.published_date).toLocaleDateString()}</span>
              </div>
            )}
          </div>
          
          {metadata?.source && (
            <div className="flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              <span>{metadata.source}</span>
            </div>
          )}
        </div>
        
        {metadata?.related_stocks && metadata.related_stocks.length > 0 && (
          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground mb-2">Related Stocks:</p>
            <div className="flex flex-wrap gap-1">
              {metadata.related_stocks.slice(0, 3).map((stock, index) => (
                <span key={index} className="px-2 py-1 bg-muted text-xs rounded font-mono">
                  {stock.metadata?.symbol}
                </span>
              ))}
              {metadata.related_stocks.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{metadata.related_stocks.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}