// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Stock object type
export interface Stock extends CosmicObject {
  type: 'stocks';
  metadata: {
    company_name: string;
    symbol: string;
    sector?: {
      key: string;
      value: string;
    };
    exchange?: string;
    description?: string;
    logo?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Portfolio object type
export interface Portfolio extends CosmicObject {
  type: 'portfolios';
  metadata: {
    portfolio_name: string;
    user_id: string;
    total_value?: number;
    holdings?: Holding[];
    created_date?: string;
  };
}

// Holding interface for portfolio data
export interface Holding {
  symbol: string;
  shares: number;
  average_cost: number;
}

// Alert object type
export interface Alert extends CosmicObject {
  type: 'alerts';
  metadata: {
    user_id: string;
    stock: Stock;
    alert_type: {
      key: AlertTypeKey;
      value: string;
    };
    target_value: number;
    active: boolean;
    created_date?: string;
  };
}

// News Article object type
export interface NewsArticle extends CosmicObject {
  type: 'news-articles';
  metadata: {
    headline: string;
    summary?: string;
    content?: string;
    source?: string;
    author?: string;
    category?: {
      key: NewsCategory;
      value: string;
    };
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    related_stocks?: Stock[];
    published_date?: string;
  };
}

// Type literals for select-dropdown values
export type AlertTypeKey = 'price-above' | 'price-below' | 'percent-gain' | 'percent-loss' | 'volume-spike';

export type NewsCategory = 'market-news' | 'earnings' | 'analysis' | 'crypto' | 'economy';

export type SectorKey = 'tech' | 'finance' | 'healthcare' | 'consumer' | 'energy' | 'industrials';

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Type guards for runtime validation
export function isStock(obj: CosmicObject): obj is Stock {
  return obj.type === 'stocks';
}

export function isPortfolio(obj: CosmicObject): obj is Portfolio {
  return obj.type === 'portfolios';
}

export function isAlert(obj: CosmicObject): obj is Alert {
  return obj.type === 'alerts';
}

export function isNewsArticle(obj: CosmicObject): obj is NewsArticle {
  return obj.type === 'news-articles';
}

// Utility types for forms
export type CreateAlertData = Omit<Alert, 'id' | 'created_at' | 'modified_at' | 'slug' | 'title'>;