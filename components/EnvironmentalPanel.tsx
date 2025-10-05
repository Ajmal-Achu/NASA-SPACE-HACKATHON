'use client';

import { ValidationResult } from '@/types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface EnvironmentalPanelProps {
  validation: ValidationResult | null;
}

export default function EnvironmentalPanel({ validation }: EnvironmentalPanelProps) {
  if (!validation) {
    return (
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Environmental Metrics</h3>
        <p className="text-gray-400 text-sm">Add modules to see environmental data</p>
      </div>
    );
  }

  const metrics = validation.metrics;

  const radarData = [
    { metric: 'O₂ Balance', value: Math.max(0, Math.min(100, metrics.oxygenBalance + 50)) },
    { metric: 'Power', value: Math.max(0, 100 - metrics.powerPerCrew * 10) },
    { metric: 'Thermal', value: metrics.thermalStability },
    { metric: 'Recycling', value: metrics.wasteRecycling },
    { metric: 'Comfort', value: metrics.crewComfort },
  ];

  return (
    <div className="space-y-4">
      {/* Radar Chart */}
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Environmental Overview</h3>
        <ResponsiveContainer width="100%" height={250}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(99, 102, 241, 0.3)" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280' }} />
            <Radar
              name="Metrics"
              dataKey="value"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Individual Metrics */}
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Live Metrics</h3>
        <div className="space-y-4">
          {/* Oxygen Balance */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm flex items-center gap-2">
                <span className="text-xl">🌬️</span>
                O₂ Balance
              </span>
              <span className={`font-bold ${
                metrics.oxygenBalance >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {metrics.oxygenBalance > 0 ? '+' : ''}{metrics.oxygenBalance}%
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  metrics.oxygenBalance >= 0 ? 'bg-green-400' : 'bg-red-400'
                }`}
                style={{ width: `${Math.max(0, Math.min(100, metrics.oxygenBalance + 50))}%` }}
              />
            </div>
          </div>

          {/* Power Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm flex items-center gap-2">
                <span className="text-xl">⚡</span>
                Power Usage
              </span>
              <span className="font-bold text-yellow-400">
                {metrics.totalPower}kW ({metrics.powerPerCrew}kW/crew)
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-yellow-400 transition-all"
                style={{ width: `${Math.min(100, (metrics.totalPower / 50) * 100)}%` }}
              />
            </div>
          </div>

          {/* Thermal Stability */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm flex items-center gap-2">
                <span className="text-xl">🌡️</span>
                Thermal Stability
              </span>
              <span className={`font-bold ${
                metrics.thermalStability >= 80 ? 'text-green-400' :
                metrics.thermalStability >= 60 ? 'text-yellow-400' :
                'text-red-400'
              }`}>
                {metrics.thermalStability}%
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  metrics.thermalStability >= 80 ? 'bg-green-400' :
                  metrics.thermalStability >= 60 ? 'bg-yellow-400' :
                  'bg-red-400'
                }`}
                style={{ width: `${metrics.thermalStability}%` }}
              />
            </div>
          </div>

          {/* Waste Recycling */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm flex items-center gap-2">
                <span className="text-xl">♻️</span>
                Waste Recycling
              </span>
              <span className={`font-bold ${
                metrics.wasteRecycling >= 70 ? 'text-green-400' :
                metrics.wasteRecycling >= 50 ? 'text-yellow-400' :
                'text-red-400'
              }`}>
                {metrics.wasteRecycling}%
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  metrics.wasteRecycling >= 70 ? 'bg-green-400' :
                  metrics.wasteRecycling >= 50 ? 'bg-yellow-400' :
                  'bg-red-400'
                }`}
                style={{ width: `${metrics.wasteRecycling}%` }}
              />
            </div>
          </div>

          {/* Crew Comfort */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm flex items-center gap-2">
                <span className="text-xl">😊</span>
                Crew Comfort
              </span>
              <span className={`font-bold ${
                metrics.crewComfort >= 80 ? 'text-green-400' :
                metrics.crewComfort >= 60 ? 'text-yellow-400' :
                'text-red-400'
              }`}>
                {metrics.crewComfort}%
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  metrics.crewComfort >= 80 ? 'bg-green-400' :
                  metrics.crewComfort >= 60 ? 'bg-yellow-400' :
                  'bg-red-400'
                }`}
                style={{ width: `${metrics.crewComfort}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
