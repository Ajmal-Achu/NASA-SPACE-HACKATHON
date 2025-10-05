'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { HabitatModule, Mission } from '@/types';
import { predictEnvironmentalMetrics } from '@/lib/aiEnhanced';
import { TrendingUp, Droplet, Zap, Wind, Utensils } from 'lucide-react';

interface AdvancedSimulationProps {
  modules: HabitatModule[];
  mission: Mission | null;
}

export default function AdvancedSimulation({ modules, mission }: AdvancedSimulationProps) {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<'all' | 'oxygen' | 'power' | 'water' | 'food'>('all');
  const [simulationDays, setSimulationDays] = useState(30);

  useEffect(() => {
    if (mission && modules.length > 0) {
      const data = predictEnvironmentalMetrics(modules, mission, simulationDays);
      setPredictions(data);
    }
  }, [modules, mission, simulationDays]);

  if (!mission) {
    return (
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Advanced Simulation</h3>
        <p className="text-gray-400 text-sm">Create a mission to see environmental predictions</p>
      </div>
    );
  }

  const metrics = [
    { key: 'all', label: 'All Metrics', icon: TrendingUp, color: '#6366f1' },
    { key: 'oxygen', label: 'Oxygen', icon: Wind, color: '#10b981' },
    { key: 'power', label: 'Power', icon: Zap, color: '#f59e0b' },
    { key: 'water', label: 'Water', icon: Droplet, color: '#06b6d4' },
    { key: 'food', label: 'Food', icon: Utensils, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-4">
      <div className="glass-strong rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cosmic-400" />
            Environmental Prediction
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Days:</span>
            <select
              value={simulationDays}
              onChange={(e) => setSimulationDays(parseInt(e.target.value))}
              className="input py-1 px-2 text-sm"
            >
              <option value={7}>7 days</option>
              <option value={14}>14 days</option>
              <option value={30}>30 days</option>
              <option value={60}>60 days</option>
              <option value={90}>90 days</option>
            </select>
          </div>
        </div>

        {/* Metric Selector */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <button
                key={metric.key}
                onClick={() => setSelectedMetric(metric.key as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  selectedMetric === metric.key
                    ? 'bg-cosmic-500 text-white'
                    : 'glass hover:glass-strong'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-semibold">{metric.label}</span>
              </button>
            );
          })}
        </div>

        {/* Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {selectedMetric === 'all' ? (
              <LineChart data={predictions}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="day"
                  stroke="#9ca3af"
                  label={{ value: 'Days', position: 'insideBottom', offset: -5, fill: '#9ca3af' }}
                />
                <YAxis stroke="#9ca3af" label={{ value: '%', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="oxygen" stroke="#10b981" strokeWidth={2} dot={false} name="Oxygen %" />
                <Line type="monotone" dataKey="power" stroke="#f59e0b" strokeWidth={2} dot={false} name="Power %" />
                <Line type="monotone" dataKey="water" stroke="#06b6d4" strokeWidth={2} dot={false} name="Water %" />
                <Line type="monotone" dataKey="food" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Food %" />
              </LineChart>
            ) : (
              <AreaChart data={predictions}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="day"
                  stroke="#9ca3af"
                  label={{ value: 'Days', position: 'insideBottom', offset: -5, fill: '#9ca3af' }}
                />
                <YAxis stroke="#9ca3af" label={{ value: '%', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Area
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke={metrics.find(m => m.key === selectedMetric)?.color}
                  fill={metrics.find(m => m.key === selectedMetric)?.color}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Predictions Summary */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {predictions.length > 0 && (
            <>
              <div className="glass p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Wind className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-gray-400">O₂ (Day {simulationDays})</span>
                </div>
                <div className={`text-xl font-bold ${
                  predictions[predictions.length - 1].oxygen >= 80 ? 'text-green-400' :
                  predictions[predictions.length - 1].oxygen >= 50 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {predictions[predictions.length - 1].oxygen}%
                </div>
              </div>

              <div className="glass p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs text-gray-400">Power (Day {simulationDays})</span>
                </div>
                <div className={`text-xl font-bold ${
                  predictions[predictions.length - 1].power >= 60 ? 'text-green-400' :
                  predictions[predictions.length - 1].power >= 30 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {predictions[predictions.length - 1].power}%
                </div>
              </div>

              <div className="glass p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Droplet className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-gray-400">Water (Day {simulationDays})</span>
                </div>
                <div className={`text-xl font-bold ${
                  predictions[predictions.length - 1].water >= 70 ? 'text-green-400' :
                  predictions[predictions.length - 1].water >= 40 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {predictions[predictions.length - 1].water}%
                </div>
              </div>

              <div className="glass p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Utensils className="w-4 h-4 text-purple-400" />
                  <span className="text-xs text-gray-400">Food (Day {simulationDays})</span>
                </div>
                <div className={`text-xl font-bold ${
                  predictions[predictions.length - 1].food >= 70 ? 'text-green-400' :
                  predictions[predictions.length - 1].food >= 40 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {predictions[predictions.length - 1].food}%
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Warnings */}
      {predictions.length > 0 && (
        <div className="glass-strong rounded-xl p-4">
          <h4 className="text-sm font-bold mb-2">Sustainability Analysis</h4>
          <div className="space-y-2 text-sm">
            {predictions[predictions.length - 1].oxygen < 50 && (
              <div className="flex items-start gap-2 text-red-400">
                <span>⚠️</span>
                <span>Critical: Oxygen levels will drop below safe levels. Add more Life Support or Greenhouse modules.</span>
              </div>
            )}
            {predictions[predictions.length - 1].water < 40 && (
              <div className="flex items-start gap-2 text-yellow-400">
                <span>⚡</span>
                <span>Warning: Water reserves running low. Ensure Water Recycling system is operational.</span>
              </div>
            )}
            {predictions[predictions.length - 1].food < 40 && (
              <div className="flex items-start gap-2 text-yellow-400">
                <span>⚡</span>
                <span>Warning: Food supplies depleting. Consider adding Greenhouse for sustainable food production.</span>
              </div>
            )}
            {predictions[predictions.length - 1].oxygen >= 70 &&
             predictions[predictions.length - 1].water >= 70 &&
             predictions[predictions.length - 1].food >= 70 && (
              <div className="flex items-start gap-2 text-green-400">
                <span>✅</span>
                <span>Excellent: All resources sustainable for the mission duration!</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
