'use client'

import { useState } from 'react'
import { NewsArticle } from '@/types'
import NewsCard from '@/components/NewsCard'

interface CategoryFilterProps {
  articles: NewsArticle[]
}

export default function CategoryFilter({ articles }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  // Get unique categories from articles
  const categories = Array.from(
    new Set(
      articles
        .map(article => article.metadata?.category)
        .filter(Boolean)
        .map(category => category?.key)
    )
  ).filter(Boolean)

  // Filter articles based on selected category
  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.metadata?.category?.key === selectedCategory)

  // Get category display name
  const getCategoryName = (key: string) => {
    if (key === 'all') return 'All Categories'
    const article = articles.find(a => a.metadata?.category?.key === key)
    return article?.metadata?.category?.value || key
  }

  return (
    <div className="space-y-6">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedCategory === 'all'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
          }`}
        >
          All Categories ({articles.length})
        </button>
        
        {categories.map(categoryKey => {
          const categoryArticles = articles.filter(article => article.metadata?.category?.key === categoryKey)
          return (
            <button
              key={categoryKey}
              onClick={() => setSelectedCategory(categoryKey)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === categoryKey
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
              }`}
            >
              {getCategoryName(categoryKey)} ({categoryArticles.length})
            </button>
          )
        })}
      </div>

      {/* Results */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          {getCategoryName(selectedCategory)} 
          <span className="text-muted-foreground ml-2">({filteredArticles.length} articles)</span>
        </h2>
        
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              No articles found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}