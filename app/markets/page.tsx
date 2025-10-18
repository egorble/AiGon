'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Search, TrendingUp, TrendingDown, MessageCircle, Send, Bot } from 'lucide-react'
import { Header } from '@/components/header'
import { motion } from 'framer-motion'

export default function MarketsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [chatMessage, setChatMessage] = useState('')

  const categories = ['All', 'Crypto', 'Politics', 'Economics', 'Stocks', 'Technology']

  const markets = [
    {
      id: 1,
      title: 'Will Bitcoin hit $100k by end of 2025?',
      description: 'Bitcoin reaching $100,000 USD by December 31, 2025',
      category: 'Crypto',
      yesPrice: 0.73,
      noPrice: 0.27,
      volume: '$2.1M',
      chance: '73%',
      trending: 'up'
    },
    {
      id: 2,
      title: '2025 US Presidential Election Winner',
      description: 'Prediction market for the 2025 United States Presidential Election',
      category: 'Politics',
      yesPrice: 0.52,
      noPrice: 0.48,
      volume: '$15.3M',
      chance: '52%',
      trending: 'down'
    },
    {
      id: 3,
      title: 'Fed Rate Cut in Q4 2025?',
      description: 'Federal Reserve cuts interest rates during Q4 2025',
      category: 'Economics',
      yesPrice: 0.68,
      noPrice: 0.32,
      volume: '$890K',
      chance: '68%',
      trending: 'up'
    },
    {
      id: 4,
      title: 'Tesla Stock Above $300 by Year End?',
      description: 'Tesla (TSLA) stock price above $300 by December 31, 2025',
      category: 'Stocks',
      yesPrice: 0.41,
      noPrice: 0.59,
      volume: '$1.7M',
      chance: '41%',
      trending: 'down'
    },
    {
      id: 5,
      title: 'Apple releases VR headset successor in 2025?',
      description: 'Apple announces a successor to the Vision Pro in 2025',
      category: 'Technology',
      yesPrice: 0.35,
      noPrice: 0.65,
      volume: '$650K',
      chance: '35%',
      trending: 'up'
    },
    {
      id: 6,
      title: 'Ethereum 2.0 upgrade completes in 2025?',
      description: 'Ethereum 2.0 transition fully completes in 2025',
      category: 'Crypto',
      yesPrice: 0.78,
      noPrice: 0.22,
      volume: '$1.2M',
      chance: '78%',
      trending: 'up'
    }
  ]

  const filteredMarkets = markets.filter(market => {
    const matchesCategory = selectedCategory === 'All' || market.category === selectedCategory
    const matchesSearch = market.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         market.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <Header />
      
      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search markets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-3 text-lg"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-[#7f3de1] hover:bg-[#6d28d9]" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Markets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMarkets.map((market) => (
              <Card key={market.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className="mb-2">
                    {market.category}
                  </Badge>
                  {market.trending === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-500" />
                  )}
                </div>
                
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{market.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{market.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          variant="outline" 
                          className="w-24 h-auto p-3 flex flex-col items-center gap-1 border-green-200 hover:border-green-400 hover:bg-green-50"
                        >
                          <span className="text-xs text-gray-600">YES</span>
                          <span className="font-bold text-green-600">${market.yesPrice.toFixed(2)}</span>
                          <span className="text-xs text-green-600">{market.chance}</span>
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          variant="outline" 
                          className="w-24 h-auto p-3 flex flex-col items-center gap-1 border-red-200 hover:border-red-400 hover:bg-red-50"
                        >
                          <span className="text-xs text-gray-600">NO</span>
                          <span className="font-bold text-red-600">${market.noPrice.toFixed(2)}</span>
                          <span className="text-xs text-red-600">{(100 - parseInt(market.chance)).toString()}%</span>
                        </Button>
                      </motion.div>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{market.chance} chance</span>
                  </div>
                  
                  <div className="text-sm text-gray-500">
                    Volume: {market.volume}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          {/* Assistant Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#7f3de1]/10 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-[#7f3de1]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Trading Assistant</h3>
                <p className="text-sm text-gray-500">Ready to help with your trades</p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-[#7f3de1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-[#7f3de1]" />
                </div>
                <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                  <p className="text-sm">Welcome to the trading terminal! I can help you place bets, check odds, and analyze markets. Try asking me something like "What are the odds for Bitcoin hitting $100k?" or "Bet $50 on YES for the election".</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <Input
                placeholder="Ask me about markets, odds, or place bets..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    // TODO: Handle message sending
                    setChatMessage('')
                  }
                }}
              />
              <Button size="sm" className="bg-[#7f3de1] hover:bg-[#6d28d9]">
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Try: "Bet $50 on YES for Bitcoin" or "What are the odds for the election"
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}