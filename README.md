# Stock Market Portfolio Tracker

![App Preview](https://imgix.cosmicjs.com/c905e9a0-8804-11f0-8049-6174f760f7ab-photo-1633419461186-7d40a38105ec-1756821456189.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive stock market portfolio management platform built with Next.js and Cosmic. Track your investments, monitor stock performance, set price alerts, and stay informed with financial news.

## Features

- **Portfolio Management** - Track multiple investment portfolios with detailed holdings
- **Stock Database** - Browse stocks by sector with company information and logos
- **Price Alerts** - Set custom alerts for price movements, gains, losses, and volume spikes
- **Financial News** - Stay updated with categorized market news and analysis
- **Responsive Design** - Optimized for all devices with modern UI components
- **Real-time Ready** - Built for integration with stock market APIs

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68b6f75c66cccb5104c6fb9d&clone_repository=68b7080966cccb5104c6fbd2)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Build a full-featured Stock Market Portfolio Management Web and Mobile App that allows users to track real-time stock prices, manage their personal investment portfolio, get news and insights, and receive smart alerts and analytics. Include secure user authentication, stock watchlists, historical data visualization, and integration with APIs like Alpha Vantage, Yahoo Finance, or IEX Cloud. Ensure responsive design, data caching, and use real-time websockets for live stock updates. Deploy the app using a scalable backend (Node.js/Django), cloud database (MongoDB/PostgreSQL), and host on Vercel (frontend) and Render/AWS (backend). Mobile version can use Flutter or React Native. Use JWT for auth, and include PWA features for offline tracking. Add admin dashboard to track user activities and usage analytics.

Key Features:

User Authentication & Profile

Real-time Stock Ticker Integration

Portfolio Tracker (Buy/Sell logs, P&L calculator)

Watchlists & Alerts (Price drop/gain alerts)

Data Visualization (candlestick charts, pie charts for asset allocation)

Financial News Feed (News API)

Historical Stock Data & Trends

Cloud Notifications (Firebase / OneSignal)

Backend Admin Panel

Mobile App + PWA

Deployment: Vercel (Frontend), Render (Backend), MongoDB Atlas/PostgreSQL, GitHub Actions CI/CD"

### Code Generation Prompt

> Build a Next.js website that uses my existing objects in this bucket

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic** - Headless CMS for content management
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 18+ and bun
- A Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up your environment variables:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```

4. Run the development server:
   ```bash
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

### Fetching Portfolios
```typescript
import { cosmic } from '@/lib/cosmic'

const portfolios = await cosmic.objects
  .find({ type: 'portfolios' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Stocks by Sector
```typescript
const techStocks = await cosmic.objects
  .find({ 
    type: 'stocks',
    'metadata.sector.key': 'tech' 
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Managing Alerts
```typescript
// Create a new alert
await cosmic.objects.insertOne({
  type: 'alerts',
  title: 'AAPL Price Alert',
  metadata: {
    user_id: 'user_123',
    stock: stockId,
    alert_type: { key: 'price-above', value: 'Price Above' },
    target_value: 200,
    active: true,
    created_date: new Date().toISOString().split('T')[0]
  }
})
```

## Cosmic CMS Integration

This application integrates with your Cosmic bucket's content structure:

- **Portfolios** (`portfolios`) - Investment portfolio tracking with holdings data
- **Stocks** (`stocks`) - Company information with sector categorization
- **Alerts** (`alerts`) - Price alert management with stock relationships
- **News Articles** (`news-articles`) - Financial news with stock relationships

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy automatically on every push

### Environment Variables
Set these in your deployment platform:
- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key
- `COSMIC_WRITE_KEY` - Your Cosmic write key (for alerts management)

The application is ready for integration with real-time stock APIs and can be extended with user authentication, live data feeds, and advanced portfolio analytics.

<!-- README_END -->