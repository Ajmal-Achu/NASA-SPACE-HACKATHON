'use client';

import { AIAdvice } from '@/types';
import { Brain, Sparkles } from 'lucide-react';

interface AIAssistantProps {
  advice: AIAdvice[];
  isAnalyzing: boolean;
  onAnalyze: () => void;
}

export default function AIAssistant({ advice, isAnalyzing, onAnalyze }: AIAssistantProps) {
  return (
    <div className="space-y-4">
      <div className="glass-strong rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Brain className="w-5 h-5 text-cosmic-400" />
            AI Copilot
          </h3>
          <button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="loading" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analyze
              </>
            )}
          </button>
        </div>

        {advice.length === 0 && !isAnalyzing && (
          <p className="text-gray-400 text-sm">
            Click "Analyze" to get AI-powered recommendations from our expert advisors
          </p>
        )}

        {isAnalyzing && (
          <div className="flex items-center justify-center py-8">
            <div className="loading mr-3" />
            <span className="text-gray-400">AI analyzing your habitat design...</span>
          </div>
        )}
      </div>

      {advice.map((adv) => (
        <div key={adv.perspective} className="glass-strong rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{adv.icon}</div>
              <div>
                <h4 className="font-bold text-lg">{adv.perspective}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-400">Score:</span>
                  <span className={`text-sm font-bold ${
                    adv.score >= 85 ? 'text-green-400' :
                    adv.score >= 70 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {adv.score}/100
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    adv.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                    adv.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {adv.priority}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {adv.recommendations.map((rec, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 glass rounded-lg hover:glass-strong transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-cosmic-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-cosmic-400">{index + 1}</span>
                </div>
                <div className="text-sm text-gray-200 flex-1">{rec}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
