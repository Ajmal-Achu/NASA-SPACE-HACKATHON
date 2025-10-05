'use client';

import { MODULE_CONFIGS } from '@/lib/moduleConfig';
import { ModuleType } from '@/types';
import { Plus } from 'lucide-react';

interface ModuleLibraryProps {
  onAddModule: (type: ModuleType) => void;
}

export default function ModuleLibrary({ onAddModule }: ModuleLibraryProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Module Library</h2>
        <p className="text-sm text-gray-400">Click to add modules to your habitat</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2">
        {Object.values(MODULE_CONFIGS).map((config) => (
          <button
            key={config.type}
            onClick={() => onAddModule(config.type)}
            className="w-full glass hover:glass-strong rounded-lg p-3 transition-all hover:scale-105 group text-left"
            style={{ borderLeft: `4px solid ${config.color}` }}
          >
            <div className="flex items-center gap-3">
              <div className="text-3xl">{config.icon}</div>
              <div className="flex-1">
                <div className="font-bold text-sm mb-1">{config.type}</div>
                <div className="text-xs text-gray-400 line-clamp-2">{config.description}</div>
              </div>
              <Plus className="w-5 h-5 text-cosmic-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-2 flex gap-2 text-xs">
              <span className="glass px-2 py-1 rounded">⚡ {config.powerUsage}kW</span>
              {config.oxygenProduction > 0 && (
                <span className="glass px-2 py-1 rounded text-green-400">
                  🌬️ +{config.oxygenProduction}
                </span>
              )}
              {config.oxygenConsumption > 0 && (
                <span className="glass px-2 py-1 rounded text-red-400">
                  🌬️ -{config.oxygenConsumption}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
