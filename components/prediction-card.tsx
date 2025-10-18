'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Users, DollarSign } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { formatNumber, formatPrice, formatPercentage } from '@/lib/utils'

interface PredictionCardProps {
  id: string
  title: string
  description: string
  yesPrice: number
  noPrice: number
  yesPercentage: number
  noPercentage: number
  volume: number
  participants: number
  category: string
  endDate: string
  trending?: 'up' | 'down' | 'stable'
}

export function PredictionCard({
  id,
  title,
  description,
  yesPrice,
  noPrice,
  yesPercentage,
  noPercentage,
  volume,
  participants,
  category,
  endDate,
  trending = 'stable'
}: PredictionCardProps) {
  const getTrendingIcon = () => {
    switch (trending) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getTrendingColor = () => {
    switch (trending) {
      case 'up':
        return 'text-green-500'
      case 'down':
        return 'text-red-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Card variant="3d" className="overflow-hidden bg-white/80 backdrop-blur-sm border-ai-purple-200 hover:border-ai-purple-400 transition-all duration-300 ai-pulse-glow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-xs">
                  {category}
                </Badge>
                {getTrendingIcon()}
              </div>
              <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:ai-text-gradient transition-all duration-300">
                {title}
              </CardTitle>
            </div>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mt-2">
            {description}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Prediction Options */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                className="w-full h-auto p-3 flex flex-col items-center gap-1 border-green-200 hover:border-green-400 hover:bg-green-50"
              >
                <span className="text-xs text-gray-600">YES</span>
                <span className="font-bold text-green-600">{formatPrice(yesPrice)}</span>
                <span className="text-xs text-green-600">{formatPercentage(yesPercentage)}</span>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                className="w-full h-auto p-3 flex flex-col items-center gap-1 border-red-200 hover:border-red-400 hover:bg-red-50"
              >
                <span className="text-xs text-gray-600">NO</span>
                <span className="font-bold text-red-600">{formatPrice(noPrice)}</span>
                <span className="text-xs text-red-600">{formatPercentage(noPercentage)}</span>
              </Button>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-600">
              <span>YES {formatPercentage(yesPercentage)}</span>
              <span>NO {formatPercentage(noPercentage)}</span>
            </div>
            <Progress value={yesPercentage} className="h-2" />
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <DollarSign className="w-3 h-3" />
              <span>{formatNumber(volume)} Vol</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{formatNumber(participants)}</span>
            </div>
            <div className={getTrendingColor()}>
              <span>Ends {endDate}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}