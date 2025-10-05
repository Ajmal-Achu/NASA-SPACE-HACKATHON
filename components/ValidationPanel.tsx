'use client';

import { ValidationResult } from '@/types';
import { AlertCircle, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

interface ValidationPanelProps {
  validation: ValidationResult | null;
  isValidating: boolean;
}

export default function ValidationPanel({ validation, isValidating }: ValidationPanelProps) {
  if (isValidating) {
    return (
      <div className="glass-strong rounded-xl p-6">
        <div className="flex items-center justify-center py-8">
          <div className="loading mr-3" />
          <span className="text-gray-400">Validating habitat...</span>
        </div>
      </div>
    );
  }

  if (!validation) {
    return (
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Validation</h3>
        <p className="text-gray-400 text-sm">Add modules to see validation results</p>
      </div>
    );
  }

  const criticalIssues = validation.issues.filter(i => i.type === 'critical');
  const warnings = validation.issues.filter(i => i.type === 'warning');
  const successes = validation.issues.filter(i => i.type === 'success');

  return (
    <div className="space-y-4">
      {/* Overall Score */}
      <div className="glass-strong rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Overall Score</h3>
          <div className={`text-4xl font-bold ${
            validation.scores.overall >= 80 ? 'text-green-400' :
            validation.scores.overall >= 60 ? 'text-yellow-400' :
            'text-red-400'
          }`}>
            {validation.scores.overall}
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${
              validation.scores.overall >= 80 ? 'bg-green-400' :
              validation.scores.overall >= 60 ? 'bg-yellow-400' :
              'bg-red-400'
            }`}
            style={{ width: `${validation.scores.overall}%` }}
          />
        </div>
      </div>

      {/* Detailed Scores */}
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cosmic-400" />
          Detailed Scores
        </h3>
        <div className="space-y-3">
          {Object.entries(validation.scores).filter(([key]) => key !== 'overall').map(([key, value]) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm capitalize">{key}</span>
                <span className={`font-bold ${
                  value >= 80 ? 'text-green-400' :
                  value >= 60 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {value}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    value >= 80 ? 'bg-green-400' :
                    value >= 60 ? 'bg-yellow-400' :
                    'bg-red-400'
                  }`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Issues */}
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Validation Results</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {criticalIssues.map((issue, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-200">{issue.message}</div>
            </div>
          ))}
          {warnings.map((issue, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-200">{issue.message}</div>
            </div>
          ))}
          {successes.map((issue, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-green-200">{issue.message}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics */}
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Key Metrics</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="glass p-3 rounded-lg">
            <div className="text-gray-400 mb-1">Total Volume</div>
            <div className="font-bold text-lg">{validation.metrics.totalVolume}m³</div>
          </div>
          <div className="glass p-3 rounded-lg">
            <div className="text-gray-400 mb-1">Per Crew</div>
            <div className="font-bold text-lg">{validation.metrics.volumePerCrew}m³</div>
          </div>
          <div className="glass p-3 rounded-lg">
            <div className="text-gray-400 mb-1">Total Power</div>
            <div className="font-bold text-lg">{validation.metrics.totalPower}kW</div>
          </div>
          <div className="glass p-3 rounded-lg">
            <div className="text-gray-400 mb-1">Power/Crew</div>
            <div className="font-bold text-lg">{validation.metrics.powerPerCrew}kW</div>
          </div>
        </div>
      </div>
    </div>
  );
}
