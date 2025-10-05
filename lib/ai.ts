import { HabitatModule, Mission, AIAdvice } from '@/types';
import { MODULE_CONFIGS } from './moduleConfig';
import { generateId } from './utils';

export async function generateAIAdvice(
  modules: HabitatModule[],
  mission: Mission
): Promise<AIAdvice[]> {
  // Simulate AI analysis with realistic recommendations
  const advice: AIAdvice[] = [];

  // Engineer Perspective
  const engineerRecommendations: string[] = [];
  const totalPower = modules.reduce((sum, m) => sum + m.powerUsage, 0);
  const hasBackupLifeSupport = modules.filter(m => m.type === 'Life Support').length >= 2;
  
  if (totalPower > 30) {
    engineerRecommendations.push('⚡ Power consumption is high. Consider adding solar panel arrays or reducing non-essential systems.');
  }
  
  if (!hasBackupLifeSupport && mission.duration > 90) {
    engineerRecommendations.push('🔄 Add redundant Life Support system for mission-critical backup on long-duration missions.');
  }
  
  const commandModule = modules.find(m => m.type === 'Command');
  if (!commandModule) {
    engineerRecommendations.push('🎮 Command Center missing - essential for mission control and communications.');
  }
  
  engineerRecommendations.push('🔧 Ensure all critical systems have accessible maintenance pathways.');
  engineerRecommendations.push('📡 Position communication arrays with clear line-of-sight to Earth/relay satellites.');
  
  if (modules.length > 8) {
    engineerRecommendations.push('🔌 Consider modular power distribution to prevent single-point failures.');
  }

  advice.push({
    perspective: 'Engineer',
    icon: '🤖',
    recommendations: engineerRecommendations,
    score: hasBackupLifeSupport ? 92 : 78,
    priority: totalPower > 40 ? 'high' : 'medium',
  });

  // Doctor Perspective
  const doctorRecommendations: string[] = [];
  const totalVolume = modules.reduce((sum, m) => sum + (m.width * m.height * 2.5), 0);
  const volumePerCrew = totalVolume / mission.crewSize;
  const hasGym = modules.some(m => m.type === 'Gym');
  const hasMedical = modules.some(m => m.type === 'Medical');
  const hasGreenhouse = modules.some(m => m.type === 'Greenhouse');
  
  if (volumePerCrew < 30) {
    doctorRecommendations.push('🏠 Increase personal space to reduce psychological stress. Target: 35m³ per crew member.');
  }
  
  if (!hasGym) {
    doctorRecommendations.push('💪 Exercise facility critical for preventing muscle atrophy and bone density loss in low gravity.');
  } else {
    doctorRecommendations.push('✅ Exercise area present - ensure 2 hours daily crew workout schedule.');
  }
  
  if (!hasMedical && mission.crewSize >= 4) {
    doctorRecommendations.push('⚕️ Medical bay required for crews of 4+. Include emergency surgical capability.');
  }
  
  if (!hasGreenhouse && mission.duration > 60) {
    doctorRecommendations.push('🌱 Fresh food from greenhouse improves crew morale and provides nutritional variety.');
  }
  
  const sleepModules = modules.filter(m => m.type === 'Sleep');
  if (sleepModules.length === 0) {
    doctorRecommendations.push('🛏️ Private sleep quarters essential for circadian rhythm and mental health.');
  }
  
  doctorRecommendations.push('💡 Ensure full-spectrum lighting to maintain vitamin D levels and prevent depression.');

  advice.push({
    perspective: 'Doctor',
    icon: '🩺',
    recommendations: doctorRecommendations,
    score: (hasGym && hasMedical) ? 88 : 72,
    priority: volumePerCrew < 25 ? 'high' : 'medium',
  });

  // Architect Perspective
  const architectRecommendations: string[] = [];
  const hasStorage = modules.some(m => m.type === 'Storage');
  const sleepCount = modules.filter(m => m.type === 'Sleep').length;
  const gymModules = modules.filter(m => m.type === 'Gym');
  
  architectRecommendations.push('🏗️ Optimize traffic flow - place high-traffic areas (Kitchen, Hygiene) centrally.');
  
  if (!hasStorage) {
    architectRecommendations.push('📦 Add storage modules for equipment, supplies, and personal items.');
  }
  
  // Check sleep-gym proximity
  let noisyProximity = false;
  sleepModules.forEach(sleep => {
    gymModules.forEach(gym => {
      const distance = Math.sqrt(Math.pow(sleep.x - gym.x, 2) + Math.pow(sleep.y - gym.y, 2));
      if (distance < 4) {
        noisyProximity = true;
      }
    });
  });
  
  if (noisyProximity) {
    architectRecommendations.push('🔇 Separate noisy zones (Gym) from quiet zones (Sleep) by at least 4 grid units.');
  }
  
  if (sleepCount < mission.crewSize / 2) {
    architectRecommendations.push('🛌 Consider individual sleep pods for privacy - improves crew satisfaction by 40%.');
  }
  
  architectRecommendations.push('🪟 Position observation windows in common areas for psychological benefit.');
  architectRecommendations.push('🎨 Use color coding and clear signage for intuitive navigation in emergency situations.');
  
  if (modules.length > 10) {
    architectRecommendations.push('🚪 Design multiple evacuation routes - NASA requires 2+ emergency exits.');
  }

  advice.push({
    perspective: 'Architect',
    icon: '🧱',
    recommendations: architectRecommendations,
    score: noisyProximity ? 75 : 85,
    priority: noisyProximity ? 'high' : 'low',
  });

  return advice;
}

export function generateAutoLayout(mission: Mission): HabitatModule[] {
  const modules: HabitatModule[] = [];
  let currentX = 1;
  let currentY = 1;
  const maxWidth = 18;

  // Helper to add module
  const addModule = (type: keyof typeof MODULE_CONFIGS) => {
    const config = MODULE_CONFIGS[type];
    
    // Check if we need to move to next row
    if (currentX + config.defaultWidth > maxWidth) {
      currentX = 1;
      currentY += 5;
    }

    modules.push({
      id: generateId(),
      type: config.type,
      x: currentX,
      y: currentY,
      width: config.defaultWidth,
      height: config.defaultHeight,
      rotation: 0,
      powerUsage: config.powerUsage,
      oxygenProduction: config.oxygenProduction,
      oxygenConsumption: config.oxygenConsumption,
    });

    currentX += config.defaultWidth + 1;
  };

  // Essential systems first
  addModule('Life Support');
  addModule('Command');
  
  // Crew quarters based on crew size
  const sleepModules = Math.ceil(mission.crewSize / 3);
  for (let i = 0; i < sleepModules; i++) {
    addModule('Sleep');
  }

  // Basic facilities
  addModule('Kitchen');
  addModule('Hygiene');
  addModule('Storage');

  // Add gym for crew health
  addModule('Gym');

  // Medical for larger crews
  if (mission.crewSize >= 4) {
    addModule('Medical');
  }

  // Duration-based additions
  if (mission.duration > 30) {
    addModule('Water Recycling');
  }

  if (mission.duration > 60) {
    addModule('Greenhouse');
    addModule('Lab');
  }

  // Backup life support for long missions
  if (mission.duration > 90) {
    addModule('Life Support');
  }

  // Destination-specific additions
  if (mission.destination === 'Mars' && mission.duration > 180) {
    addModule('Greenhouse'); // Extra food production
    addModule('Storage'); // More supplies needed
  }

  return modules;
}
