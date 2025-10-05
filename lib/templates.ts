import { HabitatModule, Mission } from '@/types';
import { generateId } from './utils';

export interface HabitatTemplate {
  id: string;
  name: string;
  description: string;
  destination: 'Moon' | 'Mars' | 'Orbit';
  crewSize: number;
  duration: number;
  thumbnail: string;
  modules: Omit<HabitatModule, 'id'>[];
  score: number;
}

export const HABITAT_TEMPLATES: HabitatTemplate[] = [
  {
    id: 'artemis-base',
    name: 'Artemis Lunar Base',
    description: 'NASA-inspired Moon base for 4 crew, 90-day mission. Optimized for lunar gravity and radiation protection.',
    destination: 'Moon',
    crewSize: 4,
    duration: 90,
    thumbnail: '🌙',
    score: 92,
    modules: [
      // Central Life Support
      { type: 'Life Support', x: 10, y: 10, width: 3, height: 3, rotation: 0, powerUsage: 5.0, oxygenProduction: 1.0, oxygenConsumption: 0 },
      // Backup Life Support
      { type: 'Life Support', x: 18, y: 10, width: 3, height: 3, rotation: 0, powerUsage: 5.0, oxygenProduction: 1.0, oxygenConsumption: 0 },
      
      // Command Center (central)
      { type: 'Command', x: 13, y: 8, width: 4, height: 3, rotation: 0, powerUsage: 3.5, oxygenProduction: 0, oxygenConsumption: 0.1 },
      
      // Sleep Quarters (quiet area)
      { type: 'Sleep', x: 6, y: 15, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      { type: 'Sleep', x: 20, y: 15, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      
      // Medical Bay (near sleep)
      { type: 'Medical', x: 11, y: 15, width: 3, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.05 },
      
      // Hygiene
      { type: 'Hygiene', x: 15, y: 15, width: 2, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Kitchen + Storage
      { type: 'Kitchen', x: 8, y: 5, width: 3, height: 3, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0.05 },
      { type: 'Storage', x: 12, y: 4, width: 3, height: 2, rotation: 0, powerUsage: 0.2, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Lab
      { type: 'Lab', x: 18, y: 4, width: 5, height: 4, rotation: 0, powerUsage: 3.0, oxygenProduction: 0, oxygenConsumption: 0.1 },
      
      // Gym (away from sleep)
      { type: 'Gym', x: 24, y: 10, width: 4, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.3 },
      
      // Water Recycling
      { type: 'Water Recycling', x: 16, y: 5, width: 3, height: 2, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Greenhouse
      { type: 'Greenhouse', x: 3, y: 8, width: 5, height: 4, rotation: 0, powerUsage: 4.0, oxygenProduction: 0.8, oxygenConsumption: 0 },
      
      // Power Generation
      { type: 'Power Generation', x: 24, y: 4, width: 4, height: 3, rotation: 0, powerUsage: -10.0, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Airlocks (at edges)
      { type: 'Airlock', x: 2, y: 4, width: 2, height: 2, rotation: 0, powerUsage: 0.8, oxygenProduction: 0, oxygenConsumption: 0.02 },
      { type: 'Airlock', x: 28, y: 14, width: 2, height: 2, rotation: 0, powerUsage: 0.8, oxygenProduction: 0, oxygenConsumption: 0.02 },
      
      // Communications
      { type: 'Communications', x: 5, y: 2, width: 3, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
    ],
  },
  
  {
    id: 'mars-colony',
    name: 'Mars Colony Alpha',
    description: 'Long-duration Mars habitat for 6 crew, 180-day mission. Features extensive life support and research facilities.',
    destination: 'Mars',
    crewSize: 6,
    duration: 180,
    thumbnail: '🔴',
    score: 88,
    modules: [
      // Triple Life Support (redundancy)
      { type: 'Life Support', x: 12, y: 8, width: 3, height: 3, rotation: 0, powerUsage: 5.0, oxygenProduction: 1.0, oxygenConsumption: 0 },
      { type: 'Life Support', x: 16, y: 8, width: 3, height: 3, rotation: 0, powerUsage: 5.0, oxygenProduction: 1.0, oxygenConsumption: 0 },
      
      // Central Command
      { type: 'Command', x: 13, y: 12, width: 4, height: 3, rotation: 0, powerUsage: 3.5, oxygenProduction: 0, oxygenConsumption: 0.1 },
      
      // Sleep Quarters (3 modules for 6 crew)
      { type: 'Sleep', x: 4, y: 14, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      { type: 'Sleep', x: 9, y: 14, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      { type: 'Sleep', x: 18, y: 14, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      
      // Medical + Hygiene
      { type: 'Medical', x: 14, y: 14, width: 3, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.05 },
      { type: 'Hygiene', x: 23, y: 15, width: 2, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      { type: 'Hygiene', x: 26, y: 15, width: 2, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Kitchen + Storage
      { type: 'Kitchen', x: 8, y: 4, width: 3, height: 3, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0.05 },
      { type: 'Storage', x: 12, y: 4, width: 3, height: 2, rotation: 0, powerUsage: 0.2, oxygenProduction: 0, oxygenConsumption: 0 },
      { type: 'Storage', x: 16, y: 4, width: 3, height: 2, rotation: 0, powerUsage: 0.2, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Large Lab (Mars research)
      { type: 'Lab', x: 20, y: 3, width: 5, height: 4, rotation: 0, powerUsage: 3.0, oxygenProduction: 0, oxygenConsumption: 0.1 },
      
      // Gym + Recreation
      { type: 'Gym', x: 26, y: 8, width: 4, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.3 },
      { type: 'Recreation', x: 26, y: 4, width: 4, height: 3, rotation: 0, powerUsage: 1.0, oxygenProduction: 0, oxygenConsumption: 0.05 },
      
      // Water + Waste Management
      { type: 'Water Recycling', x: 4, y: 8, width: 3, height: 2, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0 },
      { type: 'Waste Management', x: 4, y: 11, width: 2, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Large Greenhouse (food production)
      { type: 'Greenhouse', x: 2, y: 2, width: 5, height: 4, rotation: 0, powerUsage: 4.0, oxygenProduction: 0.8, oxygenConsumption: 0 },
      { type: 'Greenhouse', x: 8, y: 8, width: 5, height: 4, rotation: 0, powerUsage: 4.0, oxygenProduction: 0.8, oxygenConsumption: 0 },
      
      // Power Generation (2 units)
      { type: 'Power Generation', x: 20, y: 8, width: 4, height: 3, rotation: 0, powerUsage: -10.0, oxygenProduction: 0, oxygenConsumption: 0 },
      { type: 'Power Generation', x: 20, y: 12, width: 4, height: 3, rotation: 0, powerUsage: -10.0, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Airlocks
      { type: 'Airlock', x: 2, y: 7, width: 2, height: 2, rotation: 0, powerUsage: 0.8, oxygenProduction: 0, oxygenConsumption: 0.02 },
      { type: 'Airlock', x: 28, y: 12, width: 2, height: 2, rotation: 0, powerUsage: 0.8, oxygenProduction: 0, oxygenConsumption: 0.02 },
      
      // Workshop + Communications
      { type: 'Workshop', x: 7, y: 11, width: 4, height: 3, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0.1 },
      { type: 'Communications', x: 4, y: 4, width: 3, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Observation Deck
      { type: 'Observation Deck', x: 23, y: 12, width: 3, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0 },
    ],
  },
  
  {
    id: 'orbital-station',
    name: 'Orbital Research Station',
    description: 'Compact orbital station for 3 crew, 60-day mission. Optimized for microgravity research and efficiency.',
    destination: 'Orbit',
    crewSize: 3,
    duration: 60,
    thumbnail: '🛰️',
    score: 85,
    modules: [
      // Life Support
      { type: 'Life Support', x: 12, y: 10, width: 3, height: 3, rotation: 0, powerUsage: 5.0, oxygenProduction: 1.0, oxygenConsumption: 0 },
      
      // Command Center
      { type: 'Command', x: 16, y: 10, width: 4, height: 3, rotation: 0, powerUsage: 3.5, oxygenProduction: 0, oxygenConsumption: 0.1 },
      
      // Sleep
      { type: 'Sleep', x: 10, y: 14, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      { type: 'Sleep', x: 15, y: 14, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      
      // Medical + Hygiene
      { type: 'Medical', x: 20, y: 14, width: 3, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.05 },
      { type: 'Hygiene', x: 24, y: 14, width: 2, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Kitchen + Storage
      { type: 'Kitchen', x: 8, y: 10, width: 3, height: 3, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0.05 },
      { type: 'Storage', x: 8, y: 6, width: 3, height: 2, rotation: 0, powerUsage: 0.2, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Lab (main research)
      { type: 'Lab', x: 12, y: 5, width: 5, height: 4, rotation: 0, powerUsage: 3.0, oxygenProduction: 0, oxygenConsumption: 0.1 },
      
      // Gym (compact)
      { type: 'Gym', x: 21, y: 10, width: 4, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.3 },
      
      // Water Recycling
      { type: 'Water Recycling', x: 18, y: 5, width: 3, height: 2, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Power Generation
      { type: 'Power Generation', x: 22, y: 5, width: 4, height: 3, rotation: 0, powerUsage: -10.0, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Docking Ports
      { type: 'Docking Port', x: 6, y: 10, width: 3, height: 2, rotation: 0, powerUsage: 1.0, oxygenProduction: 0, oxygenConsumption: 0 },
      { type: 'Docking Port', x: 26, y: 10, width: 3, height: 2, rotation: 0, powerUsage: 1.0, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Communications
      { type: 'Communications', x: 12, y: 2, width: 3, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Observation Deck
      { type: 'Observation Deck', x: 16, y: 2, width: 3, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0 },
    ],
  },
  
  {
    id: 'minimal-survival',
    name: 'Minimal Survival Habitat',
    description: 'Emergency shelter for 2 crew, 30-day mission. Essential systems only for survival.',
    destination: 'Moon',
    crewSize: 2,
    duration: 30,
    thumbnail: '🏠',
    score: 72,
    modules: [
      // Life Support
      { type: 'Life Support', x: 12, y: 10, width: 3, height: 3, rotation: 0, powerUsage: 5.0, oxygenProduction: 1.0, oxygenConsumption: 0 },
      
      // Sleep
      { type: 'Sleep', x: 10, y: 14, width: 4, height: 3, rotation: 0, powerUsage: 0.5, oxygenProduction: 0, oxygenConsumption: 0.18 },
      
      // Hygiene
      { type: 'Hygiene', x: 15, y: 14, width: 2, height: 2, rotation: 0, powerUsage: 1.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Kitchen
      { type: 'Kitchen', x: 8, y: 10, width: 3, height: 3, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0.05 },
      
      // Storage
      { type: 'Storage', x: 16, y: 10, width: 3, height: 2, rotation: 0, powerUsage: 0.2, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Medical
      { type: 'Medical', x: 18, y: 14, width: 3, height: 3, rotation: 0, powerUsage: 2.0, oxygenProduction: 0, oxygenConsumption: 0.05 },
      
      // Water Recycling
      { type: 'Water Recycling', x: 12, y: 6, width: 3, height: 2, rotation: 0, powerUsage: 2.5, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Power Generation
      { type: 'Power Generation', x: 16, y: 6, width: 4, height: 3, rotation: 0, powerUsage: -10.0, oxygenProduction: 0, oxygenConsumption: 0 },
      
      // Airlock
      { type: 'Airlock', x: 8, y: 6, width: 2, height: 2, rotation: 0, powerUsage: 0.8, oxygenProduction: 0, oxygenConsumption: 0.02 },
    ],
  },
];

export function loadTemplate(templateId: string): HabitatModule[] {
  const template = HABITAT_TEMPLATES.find(t => t.id === templateId);
  if (!template) return [];
  
  return template.modules.map(module => ({
    ...module,
    id: generateId(),
  }));
}

export function getTemplateForMission(destination: string, crewSize: number, duration: number): HabitatTemplate | null {
  // Find best matching template
  return HABITAT_TEMPLATES.find(t => 
    t.destination === destination &&
    Math.abs(t.crewSize - crewSize) <= 2 &&
    Math.abs(t.duration - duration) <= 30
  ) || HABITAT_TEMPLATES[0]; // Default to Artemis Base
}
