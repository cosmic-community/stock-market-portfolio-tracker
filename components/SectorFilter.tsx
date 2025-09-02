'use client'

import { useState } from 'react'
import { Stock } from '@/types'
import StockGrid from '@/components/StockGrid'

interface SectorFilterProps {
  stocks: Stock[]
}

export default function SectorFilter({ stocks }: SectorFilterProps) {
  const [selectedSector, setSelectedSector] = useState<string>('all')

  // Get unique sectors from stocks
  const sectors = Array.from(
    new Set(
      stocks
        .map(stock => stock.metadata?.sector)
        .filter(Boolean)
        .map(sector => sector?.key)
    )
  ).filter(Boolean)

  // Filter stocks based on selected sector
  const filteredStocks = selectedSector === 'all' 
    ? stocks 
    : stocks.filter(stock => stock.metadata?.sector?.key === selectedSector)

  // Get sector display name
  const getSectorName = (key: string) => {
    if (key === 'all') return 'All Sectors'
    const stock = stocks.find(s => s.metadata?.sector?.key === key)
    return stock?.metadata?.sector?.value || key
  }

  return (
    <div className="space-y-6">
      {/* Sector Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedSector('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedSector === 'all'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
          }`}
        >
          All Sectors ({stocks.length})
        </button>
        
        {sectors.map(sectorKey => {
          const sectorStocks = stocks.filter(stock => stock.metadata?.sector?.key === sectorKey)
          return (
            <button
              key={sectorKey}
              onClick={() => setSelectedSector(sectorKey)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedSector === sectorKey
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
              }`}
            >
              {getSectorName(sectorKey)} ({sectorStocks.length})
            </button>
          )
        })}
      </div>

      {/* Results */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          {getSectorName(selectedSector)} 
          <span className="text-muted-foreground ml-2">({filteredStocks.length} stocks)</span>
        </h2>
        
        <StockGrid stocks={filteredStocks} />
      </div>
    </div>
  )
}