export type Destination = 'Moon' | 'Mars' | 'Orbit';
export type HabitatType = 'Metallic' | 'Inflatable' | 'Modular' | 'In-Situ';

export type ModuleType = 
  | 'Sleep'
  | 'Life Support'
  | 'Lab'
  | 'Gym'
  | 'Kitchen'
  | 'Hygiene'
  | 'Storage'
  | 'Medical'
  | 'Thermal Control'
  | 'Command'
  | 'Greenhouse'
  | 'Water Recycling'
  | 'Airlock'
  | 'Power Generation'
  | 'Communications'
  | 'Workshop'
  | 'Recreation'
  | 'Observation Deck'
  | 'Docking Port'
  | 'Waste Management';

export interface Mission {
  id: string;
  name: string;
  destination: Destination;
  crewSize: number;
  duration: number;
  habitatType: HabitatType;
  createdAt: string;
}

export interface HabitatModule {
  id: string;
  type: ModuleType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  powerUsage: number;
  oxygenProduction: number;
  oxygenConsumption: number;
}

export interface ValidationIssue {
  type: 'critical' | 'warning' | 'success';
  message: string;
  moduleId?: string;
}

export interface ValidationResult {
  issues: ValidationIssue[];
  scores: {
    safety: number;
    comfort: number;
    efficiency: number;
    accessibility: number;
    redundancy: number;
    overall: number;
  };
  metrics: {
    totalVolume: number;
    volumePerCrew: number;
    totalPower: number;
    powerPerCrew: number;
    oxygenBalance: number;
    thermalStability: number;
    wasteRecycling: number;
    crewComfort: number;
  };
}

export interface AIAdvice {
  perspective: 'Engineer' | 'Doctor' | 'Architect';
  icon: string;
  recommendations: string[];
  score: number;
  priority: 'high' | 'medium' | 'low';
}

export interface EnvironmentalData {
  timestamp: number;
  oxygenBalance: number;
  powerUsage: number;
  thermalStability: number;
  wasteRecycling: number;
  crewComfort: number;
}

export interface Design {
  id: string;
  mission: Mission;
  modules: HabitatModule[];
  validation: ValidationResult;
  aiAdvice: AIAdvice[];
  environmentalHistory: EnvironmentalData[];
  createdAt: string;
  updatedAt: string;
}
