import { HabitatModule } from '@/types';

export class DesignHistory {
  private history: HabitatModule[][] = [];
  private currentIndex: number = -1;
  private maxHistory: number = 50;

  push(modules: HabitatModule[]) {
    // Remove any future states if we're not at the end
    this.history = this.history.slice(0, this.currentIndex + 1);
    
    // Add new state
    this.history.push(JSON.parse(JSON.stringify(modules)));
    
    // Limit history size
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    } else {
      this.currentIndex++;
    }
  }

  undo(): HabitatModule[] | null {
    if (!this.canUndo()) return null;
    this.currentIndex--;
    return JSON.parse(JSON.stringify(this.history[this.currentIndex]));
  }

  redo(): HabitatModule[] | null {
    if (!this.canRedo()) return null;
    this.currentIndex++;
    return JSON.parse(JSON.stringify(this.history[this.currentIndex]));
  }

  canUndo(): boolean {
    return this.currentIndex > 0;
  }

  canRedo(): boolean {
    return this.currentIndex < this.history.length - 1;
  }

  clear() {
    this.history = [];
    this.currentIndex = -1;
  }

  getCurrentState(): HabitatModule[] | null {
    if (this.currentIndex >= 0 && this.currentIndex < this.history.length) {
      return JSON.parse(JSON.stringify(this.history[this.currentIndex]));
    }
    return null;
  }
}

// Snap to grid helper
export function snapToGrid(value: number, gridSize: number = 1): number {
  return Math.round(value / gridSize) * gridSize;
}

// Magnetic alignment helper
export function getMagneticAlignment(
  module: HabitatModule,
  allModules: HabitatModule[],
  threshold: number = 0.5
): { x: number; y: number; snapped: boolean } {
  let newX = module.x;
  let newY = module.y;
  let snapped = false;

  for (const other of allModules) {
    if (other.id === module.id) continue;

    // Check horizontal alignment
    if (Math.abs(module.y - other.y) < threshold) {
      newY = other.y;
      snapped = true;
    }
    if (Math.abs((module.y + module.height) - (other.y + other.height)) < threshold) {
      newY = other.y + other.height - module.height;
      snapped = true;
    }

    // Check vertical alignment
    if (Math.abs(module.x - other.x) < threshold) {
      newX = other.x;
      snapped = true;
    }
    if (Math.abs((module.x + module.width) - (other.x + other.width)) < threshold) {
      newX = other.x + other.width - module.width;
      snapped = true;
    }

    // Check edge-to-edge snapping
    if (Math.abs((module.x + module.width) - other.x) < threshold && Math.abs(module.y - other.y) < threshold) {
      newX = other.x - module.width;
      snapped = true;
    }
    if (Math.abs(module.x - (other.x + other.width)) < threshold && Math.abs(module.y - other.y) < threshold) {
      newX = other.x + other.width;
      snapped = true;
    }
  }

  return { x: newX, y: newY, snapped };
}

// Collision detection
export function checkCollision(
  module: HabitatModule,
  allModules: HabitatModule[]
): boolean {
  for (const other of allModules) {
    if (other.id === module.id) continue;

    if (
      module.x < other.x + other.width &&
      module.x + module.width > other.x &&
      module.y < other.y + other.height &&
      module.y + module.height > other.y
    ) {
      return true;
    }
  }
  return false;
}

// Find nearest valid position
export function findNearestValidPosition(
  module: HabitatModule,
  allModules: HabitatModule[],
  maxAttempts: number = 20
): { x: number; y: number } | null {
  const directions = [
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 0, dy: -1 },
    { dx: 1, dy: 1 },
    { dx: -1, dy: 1 },
    { dx: 1, dy: -1 },
    { dx: -1, dy: -1 },
  ];

  for (let distance = 1; distance <= maxAttempts; distance++) {
    for (const dir of directions) {
      const testModule = {
        ...module,
        x: module.x + dir.dx * distance,
        y: module.y + dir.dy * distance,
      };

      if (!checkCollision(testModule, allModules)) {
        return { x: testModule.x, y: testModule.y };
      }
    }
  }

  return null;
}
