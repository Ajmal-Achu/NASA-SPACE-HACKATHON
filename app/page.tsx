'use client';

import { useRouter } from 'next/navigation';
import { Rocket, Sparkles, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-cosmic-500 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 max-w-5xl"
      >
        {/* Logo/Title */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Rocket className="w-16 h-16 text-cosmic-400 animate-float" />
            <h1 className="text-7xl font-bold bg-gradient-to-r from-cosmic-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              HABINETICS
            </h1>
          </div>
          <p className="text-2xl text-gray-300 font-rajdhani">
            AI-Powered Space Habitat Design Simulator
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto"
        >
          Design, validate, and simulate complete space habitats for Moon, Mars, and Orbital missions.
          Powered by NASA-grade validation and multi-perspective AI analysis.
        </motion.p>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="card group hover:scale-105 transition-transform">
            <Sparkles className="w-12 h-12 text-cosmic-400 mb-4 mx-auto group-hover:animate-pulse" />
            <h3 className="text-xl font-bold mb-2">AI Auto-Layout</h3>
            <p className="text-gray-400">
              Generate optimal habitat designs instantly with AI-powered layout generation
            </p>
          </div>

          <div className="card group hover:scale-105 transition-transform">
            <Target className="w-12 h-12 text-green-400 mb-4 mx-auto group-hover:animate-pulse" />
            <h3 className="text-xl font-bold mb-2">NASA Validation</h3>
            <p className="text-gray-400">
              Real-time validation against NASA safety standards and life-support requirements
            </p>
          </div>

          <div className="card group hover:scale-105 transition-transform">
            <Zap className="w-12 h-12 text-yellow-400 mb-4 mx-auto group-hover:animate-pulse" />
            <h3 className="text-xl font-bold mb-2">Live Simulation</h3>
            <p className="text-gray-400">
              Monitor oxygen, power, thermal stability, and crew comfort in real-time
            </p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => router.push('/mission-setup')}
            className="btn-primary text-lg px-8 py-4 flex items-center gap-3 group"
          >
            <Rocket className="w-6 h-6 group-hover:animate-bounce" />
            Start New Mission
          </button>
          
          <button
            onClick={() => router.push('/dashboard')}
            className="btn-secondary text-lg px-8 py-4"
          >
            View My Designs
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="relative glass rounded-xl p-6 overflow-hidden group hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-cosmic-500/20 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="text-4xl font-bold bg-gradient-to-r from-cosmic-400 to-purple-400 bg-clip-text text-transparent mb-1">19</div>
              <div className="text-sm text-gray-400 font-semibold">Module Types</div>
            </div>
          </div>
          <div className="relative glass rounded-xl p-6 overflow-hidden group hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="text-4xl font-bold text-green-400 mb-1">3</div>
              <div className="text-sm text-gray-400 font-semibold">AI Advisors</div>
            </div>
          </div>
          <div className="relative glass rounded-xl p-6 overflow-hidden group hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="text-4xl font-bold text-purple-400 mb-1">6</div>
              <div className="text-sm text-gray-400 font-semibold">Validation Scores</div>
            </div>
          </div>
          <div className="relative glass rounded-xl p-6 overflow-hidden group hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="text-4xl font-bold text-yellow-400 mb-1">8</div>
              <div className="text-sm text-gray-400 font-semibold">Live Metrics</div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-16 text-gray-500 text-sm"
        >
          <p>NASA Space Apps Challenge 2025</p>
          <p className="mt-2">Advancing Human Space Exploration Through AI-Powered Design</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
