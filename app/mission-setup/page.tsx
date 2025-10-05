'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Rocket, Users, Calendar, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { Destination, HabitatType } from '@/types';
import { generateId } from '@/lib/utils';

export default function MissionSetup() {
  const router = useRouter();
  const setCurrentMission = useStore((state) => state.setCurrentMission);
  const clearCurrentDesign = useStore((state) => state.clearCurrentDesign);

  const [missionName, setMissionName] = useState('');
  const [destination, setDestination] = useState<Destination>('Mars');
  const [crewSize, setCrewSize] = useState(4);
  const [duration, setDuration] = useState(90);
  const [habitatType, setHabitatType] = useState<HabitatType>('Modular');

  const handleStartDesigning = () => {
    if (!missionName.trim()) {
      alert('Please enter a mission name');
      return;
    }

    const mission = {
      id: generateId(),
      name: missionName,
      destination,
      crewSize,
      duration,
      habitatType,
      createdAt: new Date().toISOString(),
    };

    clearCurrentDesign();
    setCurrentMission(mission);
    router.push('/design');
  };

  return (
    <div className="min-h-screen p-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <button
          onClick={() => router.push('/')}
          className="btn-secondary flex items-center gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cosmic-400 to-purple-400 bg-clip-text text-transparent">
            Mission Setup
          </h1>
          <p className="text-xl text-gray-400">
            Configure your space habitat mission parameters
          </p>
        </motion.div>
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto card"
      >
        {/* Mission Name */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-3 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-cosmic-400" />
            Mission Name
          </label>
          <input
            type="text"
            value={missionName}
            onChange={(e) => setMissionName(e.target.value)}
            placeholder="e.g., Artemis Base Alpha"
            className="input w-full text-lg"
          />
        </div>

        {/* Destination */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-3">
            Destination
          </label>
          <div className="grid grid-cols-3 gap-6">
            {(['Moon', 'Mars', 'Orbit'] as Destination[]).map((dest) => {
              const destInfo = {
                Moon: {
                  emoji: '🌙',
                  gradient: 'from-gray-400 to-gray-600',
                  bgColor: 'bg-gray-500/10',
                  borderColor: 'border-gray-400',
                  description: 'Low gravity, 3-day journey',
                  stats: '1/6 Earth gravity'
                },
                Mars: {
                  emoji: '🔴',
                  gradient: 'from-red-500 to-orange-600',
                  bgColor: 'bg-red-500/10',
                  borderColor: 'border-red-400',
                  description: '6-9 month journey',
                  stats: '38% Earth gravity'
                },
                Orbit: {
                  emoji: '🛰️',
                  gradient: 'from-blue-400 to-cyan-500',
                  bgColor: 'bg-blue-500/10',
                  borderColor: 'border-blue-400',
                  description: 'Low Earth Orbit',
                  stats: 'Microgravity'
                }
              };
              const info = destInfo[dest];
              
              return (
                <button
                  key={dest}
                  onClick={() => setDestination(dest)}
                  className={`relative p-6 rounded-2xl border-2 transition-all overflow-hidden group ${
                    destination === dest
                      ? `border-cosmic-500 bg-cosmic-500/20 shadow-lg shadow-cosmic-500/50`
                      : `${info.borderColor} glass hover:border-cosmic-400 hover:scale-105`
                  }`}
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                  
                  <div className="relative z-10">
                    <div className="text-5xl mb-3">{info.emoji}</div>
                    <div className="font-bold text-xl mb-2">{dest}</div>
                    <div className="text-xs text-gray-400 mb-1">{info.description}</div>
                    <div className="text-xs text-cosmic-400 font-semibold">{info.stats}</div>
                  </div>
                  
                  {destination === dest && (
                    <motion.div
                      layoutId="destination-indicator"
                      className="absolute top-2 right-2 w-3 h-3 bg-cosmic-400 rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crew Size */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-3 flex items-center gap-2">
            <Users className="w-5 h-5 text-cosmic-400" />
            Crew Size: {crewSize} astronauts
          </label>
          <input
            type="range"
            min="2"
            max="12"
            value={crewSize}
            onChange={(e) => setCrewSize(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cosmic-500"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>2</span>
            <span>12</span>
          </div>
        </div>

        {/* Mission Duration */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cosmic-400" />
            Mission Duration: {duration} days
          </label>
          <input
            type="range"
            min="14"
            max="365"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cosmic-500"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>14 days</span>
            <span>365 days</span>
          </div>
        </div>

        {/* Habitat Type */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-3 flex items-center gap-2">
            <Home className="w-5 h-5 text-cosmic-400" />
            Habitat Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(['Metallic', 'Inflatable', 'Modular', 'In-Situ'] as HabitatType[]).map((type) => {
              const typeInfo = {
                Metallic: { icon: '🏗️', color: 'from-gray-400 to-slate-500' },
                Inflatable: { icon: '🎈', color: 'from-purple-400 to-pink-500' },
                Modular: { icon: '🧩', color: 'from-blue-400 to-cyan-500' },
                'In-Situ': { icon: '⛏️', color: 'from-orange-400 to-red-500' }
              };
              const info = typeInfo[type];
              
              return (
                <button
                  key={type}
                  onClick={() => setHabitatType(type)}
                  className={`relative p-5 rounded-xl border-2 transition-all group ${
                    habitatType === type
                      ? 'border-cosmic-500 bg-cosmic-500/20 shadow-lg shadow-cosmic-500/30'
                      : 'border-gray-600 glass hover:border-cosmic-400 hover:scale-105'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-5 group-hover:opacity-10 transition-opacity rounded-xl`} />
                  <div className="relative z-10">
                    <div className="text-3xl mb-2">{info.icon}</div>
                    <div className="font-bold text-sm">{type}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mission Summary */}
        <div className="glass-strong rounded-xl p-6 mb-8">
          <h3 className="text-xl font-bold mb-4 text-cosmic-400">Mission Summary</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Mission:</span>
              <span className="ml-2 font-semibold">{missionName || 'Not set'}</span>
            </div>
            <div>
              <span className="text-gray-400">Destination:</span>
              <span className="ml-2 font-semibold">{destination}</span>
            </div>
            <div>
              <span className="text-gray-400">Crew:</span>
              <span className="ml-2 font-semibold">{crewSize} astronauts</span>
            </div>
            <div>
              <span className="text-gray-400">Duration:</span>
              <span className="ml-2 font-semibold">{duration} days</span>
            </div>
            <div>
              <span className="text-gray-400">Habitat:</span>
              <span className="ml-2 font-semibold">{habitatType}</span>
            </div>
            <div>
              <span className="text-gray-400">Min Volume:</span>
              <span className="ml-2 font-semibold">{crewSize * 25}m³</span>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStartDesigning}
          className="btn-primary w-full text-xl py-4 flex items-center justify-center gap-3 group"
        >
          <Rocket className="w-6 h-6 group-hover:animate-bounce" />
          Start Designing
        </button>
      </motion.div>
    </div>
  );
}
