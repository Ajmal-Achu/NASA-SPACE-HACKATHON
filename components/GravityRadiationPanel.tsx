'use client';

import { useState } from 'react';
import { Destination } from '@/types';
import { Activity, Shield, AlertTriangle } from 'lucide-react';

interface GravityRadiationPanelProps {
  destination: Destination;
}

const ENVIRONMENT_DATA = {
  Moon: {
    gravity: 1.62,
    gravityPercent: 16.5,
    radiation: 'High',
    radiationLevel: 80,
    temperature: { min: -173, max: 127 },
    atmosphere: 'None',
    shielding: 'Critical',
    recommendations: [
      'Thick radiation shielding required (regolith or water)',
      'Exercise 2+ hours daily to prevent bone loss',
      'Pressurized habitat essential',
      'Temperature regulation critical',
    ],
  },
  Mars: {
    gravity: 3.71,
    gravityPercent: 38,
    radiation: 'Moderate',
    radiationLevel: 50,
    temperature: { min: -125, max: 20 },
    atmosphere: 'Thin CO₂',
    shielding: 'Important',
    recommendations: [
      'Moderate radiation shielding needed',
      'Daily exercise to maintain muscle mass',
      'Dust storm protection required',
      'CO₂ scrubbers essential',
    ],
  },
  Orbit: {
    gravity: 0,
    gravityPercent: 0,
    radiation: 'Very High',
    radiationLevel: 95,
    temperature: { min: -100, max: 100 },
    atmosphere: 'None',
    shielding: 'Critical',
    recommendations: [
      'Maximum radiation shielding (Van Allen belt exposure)',
      'Extensive exercise regime (3+ hours daily)',
      'Artificial gravity consideration',
      'Solar flare warning system',
    ],
  },
};

export default function GravityRadiationPanel({ destination }: GravityRadiationPanelProps) {
  const [showDetails, setShowDetails] = useState(false);
  const env = ENVIRONMENT_DATA[destination];

  return (
    <div className="glass-strong rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Activity className="w-5 h-5 text-cosmic-400" />
          Environmental Conditions
        </h3>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs btn-secondary py-1 px-3"
        >
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>

      {/* Destination Badge */}
      <div className="mb-4 inline-flex items-center gap-2 glass px-4 py-2 rounded-full">
        <span className="text-2xl">
          {destination === 'Moon' ? '🌙' : destination === 'Mars' ? '🔴' : '🛰️'}
        </span>
        <span className="font-bold">{destination}</span>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Gravity */}
        <div className="glass p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-400">Gravity</span>
          </div>
          <div className="text-2xl font-bold text-blue-400">{env.gravityPercent}%</div>
          <div className="text-xs text-gray-500 mt-1">{env.gravity} m/s²</div>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
            <div
              className="bg-blue-400 h-2 rounded-full transition-all"
              style={{ width: `${env.gravityPercent}%` }}
            />
          </div>
        </div>

        {/* Radiation */}
        <div className="glass p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-400">Radiation</span>
          </div>
          <div className={`text-2xl font-bold ${
            env.radiationLevel >= 80 ? 'text-red-400' :
            env.radiationLevel >= 50 ? 'text-yellow-400' :
            'text-green-400'
          }`}>
            {env.radiation}
          </div>
          <div className="text-xs text-gray-500 mt-1">Level: {env.radiationLevel}/100</div>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
            <div
              className={`h-2 rounded-full transition-all ${
                env.radiationLevel >= 80 ? 'bg-red-400' :
                env.radiationLevel >= 50 ? 'bg-yellow-400' :
                'bg-green-400'
              }`}
              style={{ width: `${env.radiationLevel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Temperature Range */}
      <div className="glass p-4 rounded-lg mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Temperature Range</span>
          <span className="text-xs glass px-2 py-1 rounded">{env.atmosphere}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-500">Min</div>
            <div className="text-lg font-bold text-blue-400">{env.temperature.min}°C</div>
          </div>
          <div className="flex-1 mx-4">
            <div className="h-2 bg-gradient-to-r from-blue-500 via-yellow-500 to-red-500 rounded-full" />
          </div>
          <div>
            <div className="text-xs text-gray-500">Max</div>
            <div className="text-lg font-bold text-red-400">{env.temperature.max}°C</div>
          </div>
        </div>
      </div>

      {/* Shielding Requirement */}
      <div className={`p-4 rounded-lg mb-4 ${
        env.shielding === 'Critical' ? 'bg-red-500/10 border border-red-500/30' :
        'bg-yellow-500/10 border border-yellow-500/30'
      }`}>
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className={`w-4 h-4 ${
            env.shielding === 'Critical' ? 'text-red-400' : 'text-yellow-400'
          }`} />
          <span className="text-sm font-bold">Shielding: {env.shielding}</span>
        </div>
      </div>

      {/* Detailed Recommendations */}
      {showDetails && (
        <div className="glass p-4 rounded-lg">
          <h4 className="text-sm font-bold mb-3">Design Recommendations</h4>
          <div className="space-y-2">
            {env.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <span className="text-cosmic-400 mt-0.5">•</span>
                <span className="text-gray-300">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Health Impact */}
      <div className="mt-4 p-3 glass rounded-lg">
        <h4 className="text-xs font-bold mb-2 text-gray-400">Crew Health Impact</h4>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div>
            <div className="text-gray-500">Bone Loss</div>
            <div className={`font-bold ${
              env.gravityPercent < 20 ? 'text-red-400' :
              env.gravityPercent < 50 ? 'text-yellow-400' :
              'text-green-400'
            }`}>
              {env.gravityPercent < 20 ? 'High' : env.gravityPercent < 50 ? 'Moderate' : 'Low'}
            </div>
          </div>
          <div>
            <div className="text-gray-500">Muscle Loss</div>
            <div className={`font-bold ${
              env.gravityPercent < 20 ? 'text-red-400' :
              env.gravityPercent < 50 ? 'text-yellow-400' :
              'text-green-400'
            }`}>
              {env.gravityPercent < 20 ? 'High' : env.gravityPercent < 50 ? 'Moderate' : 'Low'}
            </div>
          </div>
          <div>
            <div className="text-gray-500">Radiation Risk</div>
            <div className={`font-bold ${
              env.radiationLevel >= 80 ? 'text-red-400' :
              env.radiationLevel >= 50 ? 'text-yellow-400' :
              'text-green-400'
            }`}>
              {env.radiationLevel >= 80 ? 'High' : env.radiationLevel >= 50 ? 'Moderate' : 'Low'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
