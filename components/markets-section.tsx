'use client'

import { motion } from 'framer-motion'
import { Filter, SortAsc, Grid, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PredictionCard } from '@/components/prediction-card'

const sampleMarkets = [
  {
    id: '1',
    title: 'Will Bitcoin reach $100,000 by end of 2025?',
    description: 'Predict whether Bitcoin will hit the $100K milestone before December 31, 2025.',
    yesPrice: 0.67,
    noPrice: 0.33,
    yesPercentage: 67,
    noPercentage: 33,
    volume: 2847000,
    participants: 1247,
    category: 'Crypto',
    endDate: 'Dec 31',
    trending: 'up' as const
  },
  {
    id: '2',
    title: 'Will AI achieve AGI breakthrough in 2025?',
    description: 'Will artificial general intelligence be achieved by any major tech company this year?',
    yesPrice: 0.23,
    noPrice: 0.77,
    yesPercentage: 23,
    noPercentage: 77,
    volume: 1892000,
    participants: 892,
    category: 'Technology',
    endDate: 'Dec 31',
    trending: 'down' as const
  },
  {
    id: '3',
    title: 'Will Tesla stock hit $300 this quarter?',
    description: 'Predict if Tesla (TSLA) stock price will reach $300 per share in Q4 2025.',
    yesPrice: 0.45,
    noPrice: 0.55,
    yesPercentage: 45,
    noPercentage: 55,
    volume: 3421000,
    participants: 2156,
    category: 'Stocks',
    endDate: 'Dec 31',
    trending: 'stable' as const
  },
  {
    id: '4',
    title: 'Will SpaceX land on Mars in 2025?',
    description: 'Will SpaceX successfully complete a crewed mission to Mars surface in 2025?',
    yesPrice: 0.12,
    noPrice: 0.88,
    yesPercentage: 12,
    noPercentage: 88,
    volume: 987000,
    participants: 543,
    category: 'Space',
    endDate: 'Dec 31, 2025',
    trending: 'up' as const
  },
  {
    id: '5',
    title: 'Will Ethereum 2.0 complete by mid-2025?',
    description: 'Will Ethereum fully transition to proof-of-stake and complete all planned upgrades?',
    yesPrice: 0.78,
    noPrice: 0.22,
    yesPercentage: 78,
    noPercentage: 22,
    volume: 4567000,
    participants: 3421,
    category: 'Crypto',
    endDate: 'Jun 30',
    trending: 'up' as const
  },
  {
    id: '6',
    title: 'Will Apple release AR glasses in 2025?',
    description: 'Will Apple announce and release consumer AR glasses for public purchase in 2025?',
    yesPrice: 0.34,
    noPrice: 0.66,
    yesPercentage: 34,
    noPercentage: 66,
    volume: 2134000,
    participants: 1678,
    category: 'Technology',
    endDate: 'Dec 31',
    trending: 'stable' as const
  }
]

export function MarketsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-ai-purple-50/30 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="ai-text-gradient">Trending</span> Markets
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore the most popular prediction markets and join thousands of users 
            making informed predictions about the future.
          </p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8"
        >
          <Tabs defaultValue="all" className="w-full sm:w-auto">
            <TabsList className="grid w-full grid-cols-4 sm:w-auto">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="crypto">Crypto</TabsTrigger>
              <TabsTrigger value="tech">Tech</TabsTrigger>
              <TabsTrigger value="stocks">Stocks</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <SortAsc className="w-4 h-4 mr-2" />
              Sort
            </Button>
            <div className="flex border border-ai-purple-200 rounded-md">
              <Button variant="ghost" size="sm" className="border-r border-ai-purple-200">
                <Grid className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Markets Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sampleMarkets.map((market, index) => (
            <motion.div
              key={market.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <PredictionCard {...market} />
            </motion.div>
          ))}
        </motion.div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="gradient" size="lg" className="px-8">
            Load More Markets
          </Button>
        </motion.div>
      </div>
    </section>
  )
}