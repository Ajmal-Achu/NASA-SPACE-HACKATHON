'use client';

import { ValidationResult } from '@/types';
import { CheckCircle, AlertCircle, Target } from 'lucide-react';

interface MissionReadinessProps {
  validation: ValidationResult | null;
}

export default function MissionReadiness({ validation }: MissionReadinessProps) {
  if (!validation) {
    return (
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">Mission Readiness</h3>
        <p className="text-gray-400 text-sm">Add modules to see readiness status</p>
      </div>
    );
  }

  const score = validation.scores.overall;
  const criticalIssues = validation.issues.filter(i => i.type === 'critical').length;
  const warnings = validation.issues.filter(i => i.type === 'warning').length;

  const getReadinessStatus = () => {
    if (criticalIssues > 0) return { text: 'NOT READY', color: 'text-red-400', bg: 'bg-red-500/20' };
    if (score >= 90) return { text: 'MISSION READY', color: 'text-green-400', bg: 'bg-green-500/20' };
    if (score >= 75) return { text: 'READY WITH CAUTION', color: 'text-yellow-400', bg: 'bg-yellow-500/20' };
    if (score >= 60) return { text: 'NEEDS IMPROVEMENT', color: 'text-orange-400', bg: 'bg-orange-500/20' };
    return { text: 'NOT READY', color: 'text-red-400', bg: 'bg-red-500/20' };
  };

  const status = getReadinessStatus();
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="glass-strong rounded-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <Target className="w-5 h-5 text-cosmic-400" />
        <h3 className="text-lg font-bold">Mission Readiness</h3>
      </div>

      {/* Circular Progress */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            {/* Background circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="12"
              fill="none"
            />
            {/* Progress circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke={score >= 90 ? '#10b981' : score >= 75 ? '#f59e0b' : score >= 60 ? '#f97316' : '#ef4444'}
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`text-5xl font-bold ${status.color}`}>
              {score}
            </div>
            <div className="text-sm text-gray-400 mt-1">out of 100</div>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`mt-4 px-6 py-2 rounded-full ${status.bg} ${status.color} font-bold text-sm`}>
          {status.text}
        </div>
      </div>

      {/* Issue Summary */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className={`p-4 rounded-lg ${criticalIssues > 0 ? 'bg-red-500/10 border border-red-500/30' : 'glass'}`}>
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle className={`w-4 h-4 ${criticalIssues > 0 ? 'text-red-400' : 'text-gray-500'}`} />
            <span className="text-xs text-gray-400">Critical</span>
          </div>
          <div className={`text-2xl font-bold ${criticalIssues > 0 ? 'text-red-400' : 'text-gray-600'}`}>
            {criticalIssues}
          </div>
        </div>

        <div className={`p-4 rounded-lg ${warnings > 0 ? 'bg-yellow-500/10 border border-yellow-500/30' : 'glass'}`}>
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle className={`w-4 h-4 ${warnings > 0 ? 'text-yellow-400' : 'text-gray-500'}`} />
            <span className="text-xs text-gray-400">Warnings</span>
          </div>
          <div className={`text-2xl font-bold ${warnings > 0 ? 'text-yellow-400' : 'text-gray-600'}`}>
            {warnings}
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-2">
        <h4 className="text-sm font-bold mb-3">Launch Checklist</h4>
        
        <ChecklistItem
          label="Essential Systems"
          passed={criticalIssues === 0}
          description="Life Support, Sleep, Hygiene"
        />
        
        <ChecklistItem
          label="Safety Score"
          passed={validation.scores.safety >= 80}
          description={`${validation.scores.safety}/100`}
        />
        
        <ChecklistItem
          label="Crew Comfort"
          passed={validation.scores.comfort >= 70}
          description={`${validation.scores.comfort}/100`}
        />
        
        <ChecklistItem
          label="System Efficiency"
          passed={validation.scores.efficiency >= 70}
          description={`${validation.scores.efficiency}/100`}
        />
        
        <ChecklistItem
          label="Redundancy"
          passed={validation.scores.redundancy >= 60}
          description={`${validation.scores.redundancy}/100`}
        />
      </div>

      {/* Action Required */}
      {criticalIssues > 0 && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-red-400 mb-1">Action Required</div>
              <div className="text-sm text-red-300">
                Critical issues must be resolved before mission launch. Check validation panel for details.
              </div>
            </div>
          </div>
        </div>
      )}

      {criticalIssues === 0 && score >= 90 && (
        <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-green-400 mb-1">Ready for Launch!</div>
              <div className="text-sm text-green-300">
                All systems nominal. Habitat meets NASA standards for mission deployment.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ChecklistItem({ label, passed, description }: { label: string; passed: boolean; description: string }) {
  return (
    <div className="flex items-center justify-between p-3 glass rounded-lg">
      <div className="flex items-center gap-3">
        {passed ? (
          <CheckCircle className="w-5 h-5 text-green-400" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-400" />
        )}
        <div>
          <div className="text-sm font-semibold">{label}</div>
          <div className="text-xs text-gray-400">{description}</div>
        </div>
      </div>
      <div className={`text-xs font-bold ${passed ? 'text-green-400' : 'text-red-400'}`}>
        {passed ? 'PASS' : 'FAIL'}
      </div>
    </div>
  );
}
