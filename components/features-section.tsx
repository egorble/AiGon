'use client'

import { motion } from 'framer-motion'
import { Brain, Shield, Zap, TrendingUp, Users, Award } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analytics',
    description: 'Advanced machine learning algorithms analyze market trends and provide intelligent insights for better predictions.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Shield,
    title: 'Secure & Transparent',
    description: 'Blockchain-based smart contracts ensure fair play and transparent resolution of all prediction markets.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Get instant notifications and live updates on market movements and prediction outcomes.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: TrendingUp,
    title: 'High Accuracy',
    description: 'Our platform maintains a 94.2% accuracy rate through collective intelligence and AI validation.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Join thousands of predictors worldwide and benefit from collective wisdom and shared insights.',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: Award,
    title: 'Rewards System',
    description: 'Earn tokens and climb the leaderboard by making accurate predictions and contributing to the community.',
    color: 'from-pink-500 to-rose-500'
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="ai-text-gradient">AiGon</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of prediction markets with cutting-edge technology, 
            unparalleled accuracy, and a thriving community of forecasters.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                variant="3d" 
                className="h-full bg-white/80 backdrop-blur-sm border-ai-purple-100 hover:border-ai-purple-300 transition-all duration-300 group"
              >
                <CardHeader className="text-center pb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="mx-auto mb-4"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center ai-glow group-hover:ai-pulse-glow transition-all duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                  <CardTitle className="text-xl font-semibold group-hover:ai-text-gradient transition-all duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl ai-glass border border-ai-purple-200">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full ai-gradient-bg border-2 border-white flex items-center justify-center text-white font-bold text-sm"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-800">Join 50,000+ Predictors</div>
              <div className="text-sm text-gray-600">Start making accurate predictions today</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}