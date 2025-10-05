'use client';

import { useEffect, useRef, useState } from 'react';
import { HabitatModule } from '@/types';
import { MODULE_CONFIGS, GRID_SIZE } from '@/lib/moduleConfig';
import { RotateCw, Trash2, Settings2 } from 'lucide-react';

interface LayoutCanvasProps {
  modules: HabitatModule[];
  selectedModuleId: string | null;
  onSelectModule: (id: string | null) => void;
  onUpdateModule: (id: string, updates: Partial<HabitatModule>) => void;
  onDeleteModule: (id: string) => void;
}

export default function LayoutCanvas({
  modules,
  selectedModuleId,
  onSelectModule,
  onUpdateModule,
  onDeleteModule,
}: LayoutCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showSettings, setShowSettings] = useState<string | null>(null);

  const handleMouseDown = (e: React.MouseEvent, moduleId: string) => {
    if (e.button !== 0) return; // Only left click
    
    const module = modules.find(m => m.id === moduleId);
    if (!module) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = e.clientX - rect.left - module.x * GRID_SIZE;
    const offsetY = e.clientY - rect.top - module.y * GRID_SIZE;

    setDraggingId(moduleId);
    setDragOffset({ x: offsetX, y: offsetY });
    onSelectModule(moduleId);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!draggingId || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.round((e.clientX - rect.left - dragOffset.x) / GRID_SIZE));
    const y = Math.max(0, Math.round((e.clientY - rect.top - dragOffset.y) / GRID_SIZE));

    onUpdateModule(draggingId, { x, y });
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  useEffect(() => {
    if (draggingId) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggingId, dragOffset]);

  const handleRotate = (moduleId: string) => {
    const module = modules.find(m => m.id === moduleId);
    if (!module) return;
    onUpdateModule(moduleId, { rotation: (module.rotation + 45) % 360 });
  };

  const handleResize = (moduleId: string, width: number, height: number) => {
    onUpdateModule(moduleId, { width: Math.max(1, width), height: Math.max(1, height) });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Habitat Layout</h2>
        <p className="text-sm text-gray-400">Drag modules to position them</p>
      </div>

      <div className="flex-1 relative glass-strong rounded-xl overflow-auto">
        <div
          ref={canvasRef}
          className="relative grid-pattern cursor-crosshair min-w-[1200px] min-h-[800px]"
          style={{ width: '1200px', height: '800px' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onSelectModule(null);
              setShowSettings(null);
            }
          }}
        >
        {modules.map((module) => {
          const config = MODULE_CONFIGS[module.type];
          const isSelected = selectedModuleId === module.id;
          const isDragging = draggingId === module.id;

          return (
            <div
              key={module.id}
              className={`module ${isSelected ? 'selected' : ''} ${isDragging ? 'opacity-70' : ''}`}
              style={{
                left: `${module.x * GRID_SIZE}px`,
                top: `${module.y * GRID_SIZE}px`,
                width: `${module.width * GRID_SIZE}px`,
                height: `${module.height * GRID_SIZE}px`,
                backgroundColor: `${config.color}20`,
                borderColor: config.color,
                transform: `rotate(${module.rotation}deg)`,
              }}
              onMouseDown={(e) => handleMouseDown(e, module.id)}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-2 pointer-events-none">
                <div className="text-2xl mb-1">{config.icon}</div>
                <div className="text-xs font-bold text-center">{module.type}</div>
                <div className="text-xs text-gray-300">
                  {module.width}×{module.height}
                </div>
              </div>

              {isSelected && (
                <div className="absolute -top-12 left-0 right-0 flex items-center justify-center gap-2 pointer-events-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowSettings(showSettings === module.id ? null : module.id);
                    }}
                    className="glass-strong p-2 rounded-lg hover:bg-cosmic-500/20 transition-colors"
                    title="Settings"
                  >
                    <Settings2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRotate(module.id);
                    }}
                    className="glass-strong p-2 rounded-lg hover:bg-cosmic-500/20 transition-colors"
                    title="Rotate"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteModule(module.id);
                    }}
                    className="glass-strong p-2 rounded-lg hover:bg-red-500/20 transition-colors text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {showSettings === module.id && (
                <div className="absolute -bottom-32 left-0 glass-strong p-4 rounded-lg z-50 pointer-events-auto min-w-[200px]">
                  <div className="text-sm font-bold mb-3">Resize Module</div>
                  <div className="space-y-2">
                    <div>
                      <label className="text-xs text-gray-400">Width: {module.width}</label>
                      <input
                        type="range"
                        min="1"
                        max="8"
                        value={module.width}
                        onChange={(e) => handleResize(module.id, parseInt(e.target.value), module.height)}
                        className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cosmic-500"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400">Height: {module.height}</label>
                      <input
                        type="range"
                        min="1"
                        max="8"
                        value={module.height}
                        onChange={(e) => handleResize(module.id, module.width, parseInt(e.target.value))}
                        className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cosmic-500"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {modules.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">🏗️</div>
              <div className="text-lg font-bold mb-1">Empty Canvas</div>
              <div className="text-sm">Add modules from the library to start designing</div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
