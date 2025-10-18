'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, TrendingUp, Zap, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import Link from 'next/link'

export function HeroSection() {
  const floatingElements = [
    { image: '/trump.png', alt: 'Trump', delay: 0, x: 180, y: 80 },
    { image: '/Bitcoin-Logo.png', alt: 'Bitcoin', delay: 0.5, x: -150, y: 120 },
    { image: '/gpt.png', alt: 'GPT', delay: 1, x: 200, y: -100 },
    { image: '/russia-x-ukraine-ceasefire-in-2025-w2voYOygx80B.jpg', alt: 'Russia Ukraine Ceasefire', delay: 1.5, x: -180, y: -80 },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {floatingElements.map((element, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1],
              x: [element.x, element.x + 20, element.x],
              y: [element.y, element.y - 20, element.y]
            }}
            transition={{
              duration: 4,
              delay: element.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute ai-float"
            style={{
              left: `${50 + element.x / 10}%`,
              top: `${50 + element.y / 10}%`
            }}
          >
            <div className="w-16 h-16 ai-gradient-bg rounded-full flex items-center justify-center ai-glow overflow-hidden">
              <Image 
                src={element.image} 
                alt={element.alt}
                width={48}
                height={48}
                className="object-cover rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full ai-glass border border-ai-purple-300 mb-8"
          >
            <Sparkles className="w-4 h-4 text-ai-purple-600" />
            <span className="text-sm font-medium text-ai-purple-700">
              Powered by Advanced AI Analytics
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="ai-text-gradient">Predict</span> the Future
            <br />
            <span className="text-gray-800">with</span>{' '}
            <span className="ai-text-gradient">AiGon</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Bet on the world's most popular events using Ai and copy trading
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex justify-center items-center mb-16"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/markets">
                <Button 
                  variant="gradient" 
                  size="lg" 
                  className="text-lg px-8 py-4 rounded-full ai-pulse-glow"
                >
                  Start Predicting
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              { label: 'Active Markets', value: '2,847', icon: TrendingUp },
              { label: 'Total Volume', value: '$12.4M', icon: Zap },
              { label: 'Accuracy Rate', value: '94.2%', icon: Shield },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card variant="glass" className="p-6 text-center border-ai-purple-200">
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 ai-gradient-bg rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold ai-text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-ai-purple-50/50 via-transparent to-ai-purple-100/30 pointer-events-none" />
    </section>
  )
}