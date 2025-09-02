import { createBucketClient } from '@cosmicjs/sdk'
import type { Stock, Portfolio, Alert, NewsArticle, CosmicResponse } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Portfolio functions
export async function getPortfolios(): Promise<Portfolio[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'portfolios' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Portfolio[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch portfolios');
  }
}

export async function getPortfolio(slug: string): Promise<Portfolio | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'portfolios',
      slug
    }).depth(1);
    
    return response.object as Portfolio;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch portfolio');
  }
}

// Stock functions
export async function getStocks(): Promise<Stock[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'stocks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const stocks = response.objects as Stock[];
    
    // Sort stocks alphabetically by company name
    return stocks.sort((a, b) => {
      const nameA = a.metadata?.company_name || a.title;
      const nameB = b.metadata?.company_name || b.title;
      return nameA.localeCompare(nameB);
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch stocks');
  }
}

export async function getStock(slug: string): Promise<Stock | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'stocks',
      slug
    }).depth(1);
    
    return response.object as Stock;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch stock');
  }
}

export async function getStocksBySector(sectorKey: string): Promise<Stock[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'stocks',
        'metadata.sector.key': sectorKey
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const stocks = response.objects as Stock[];
    
    // Sort stocks alphabetically by company name
    return stocks.sort((a, b) => {
      const nameA = a.metadata?.company_name || a.title;
      const nameB = b.metadata?.company_name || b.title;
      return nameA.localeCompare(nameB);
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch stocks by sector');
  }
}

// Alert functions
export async function getAlerts(): Promise<Alert[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'alerts' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const alerts = response.objects as Alert[];
    
    // Sort alerts by created date (newest first)
    return alerts.sort((a, b) => {
      const dateA = new Date(a.metadata?.created_date || '').getTime();
      const dateB = new Date(b.metadata?.created_date || '').getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch alerts');
  }
}

export async function getActiveAlerts(): Promise<Alert[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'alerts',
        'metadata.active': true
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Alert[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch active alerts');
  }
}

// News functions
export async function getNewsArticles(): Promise<NewsArticle[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'news-articles' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const articles = response.objects as NewsArticle[];
    
    // Sort articles by published date (newest first)
    return articles.sort((a, b) => {
      const dateA = new Date(a.metadata?.published_date || '').getTime();
      const dateB = new Date(b.metadata?.published_date || '').getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch news articles');
  }
}

export async function getNewsArticle(slug: string): Promise<NewsArticle | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'news-articles',
      slug
    }).depth(1);
    
    return response.object as NewsArticle;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch news article');
  }
}

export async function getNewsByCategory(categoryKey: string): Promise<NewsArticle[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'news-articles',
        'metadata.category.key': categoryKey
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const articles = response.objects as NewsArticle[];
    
    // Sort articles by published date (newest first)
    return articles.sort((a, b) => {
      const dateA = new Date(a.metadata?.published_date || '').getTime();
      const dateB = new Date(b.metadata?.published_date || '').getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch news by category');
  }
}