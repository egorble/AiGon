'use client'

import { motion } from 'framer-motion'
import { Brain, Search, Bell, User, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-ai-purple-200 ai-glass backdrop-blur-md"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <div className="w-10 h-10 ai-gradient-bg rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold ai-text-gradient">AiGon</h1>
            <p className="text-xs text-gray-600">Predict the Future</p>
          </div>
        </motion.div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search predictions..."
              className="pl-10 bg-white/50 border-ai-purple-200 focus:border-ai-purple-400"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="text-gray-700 hover:text-ai-purple-600 font-medium transition-colors"
          >
            Markets
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="text-gray-700 hover:text-ai-purple-600 font-medium transition-colors"
          >
            Portfolio
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="text-gray-700 hover:text-ai-purple-600 font-medium transition-colors"
          >
            Leaderboard
          </motion.a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"
              />
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/markets">
              <Button variant="gradient" className="hidden sm:flex">
                Connect Wallet
              </Button>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}