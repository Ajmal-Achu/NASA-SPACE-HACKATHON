'use client';

import { HabitatModule } from '@/types';
import { MODULE_CONFIGS } from '@/lib/moduleConfig';
import { Map } from 'lucide-react';

interface MiniMapProps {
  modules: HabitatModule[];
  selectedModuleId: string | null;
  onModuleClick?: (id: string) => void;
}

export default function MiniMap({ modules, selectedModuleId, onModuleClick }: MiniMapProps) {
  const scale = 4; // Scale down factor
  const mapWidth = 200;
  const mapHeight = 150;

  return (
    <div className="glass-strong rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Map className="w-4 h-4 text-cosmic-400" />
        <h4 className="text-sm font-bold">Mini Map</h4>
      </div>
      
      <div
        className="relative bg-space-dark rounded-lg overflow-hidden border border-cosmic-500/30"
        style={{ width: mapWidth, height: mapHeight }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: `${scale * 2}px ${scale * 2}px`,
          }}
        />

        {/* Modules */}
        {modules.map((module) => {
          const config = MODULE_CONFIGS[module.type];
          const isSelected = selectedModuleId === module.id;

          return (
            <div
              key={module.id}
              className={`absolute cursor-pointer transition-all ${
                isSelected ? 'ring-2 ring-yellow-400 z-10' : 'hover:opacity-80'
              }`}
              style={{
                left: `${module.x * scale}px`,
                top: `${module.y * scale}px`,
                width: `${module.width * scale}px`,
                height: `${module.height * scale}px`,
                backgroundColor: config.color,
                opacity: isSelected ? 1 : 0.7,
                transform: `rotate(${module.rotation}deg)`,
              }}
              onClick={() => onModuleClick?.(module.id)}
              title={module.type}
            />
          );
        })}

        {modules.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-xs">
            No modules
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-3 text-xs text-gray-400">
        <div className="flex items-center justify-between">
          <span>{modules.length} modules</span>
          <span>Click to select</span>
        </div>
      </div>
    </div>
  );
}
