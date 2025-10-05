import { HabitatModule, Mission, ValidationResult } from '@/types';
import { MODULE_CONFIGS } from './moduleConfig';
import { generateId } from './utils';
import { validateHabitat } from './validation';

// AI Habitat Optimizer - Optimizes module placement
export function optimizeHabitatLayout(
  modules: HabitatModule[],
  mission: Mission,
  optimizationGoal: 'energy' | 'safety' | 'comfort' | 'efficiency' = 'efficiency'
): HabitatModule[] {
  const optimizedModules = [...modules];
  
  // Sort modules by priority based on optimization goal
  const priorityOrder = getPriorityOrder(optimizationGoal);
  
  // Reposition modules for optimal layout
  let currentX = 2;
  let currentY = 2;
  const maxWidth = 18;
  
  priorityOrder.forEach(type => {
    const modulesOfType = optimizedModules.filter(m => m.type === type);
    
    modulesOfType.forEach(module => {
      const config = MODULE_CONFIGS[module.type];
      
      if (currentX + module.width > maxWidth) {
        currentX = 2;
        currentY += 5;
      }
      
      module.x = currentX;
      module.y = currentY;
      
      currentX += module.width + 1;
    });
  });
  
  return optimizedModules;
}

function getPriorityOrder(goal: string): string[] {
  switch (goal) {
    case 'energy':
      return ['Life Support', 'Greenhouse', 'Water Recycling', 'Command', 'Lab', 'Sleep', 'Kitchen', 'Medical', 'Gym', 'Hygiene', 'Storage'];
    case 'safety':
      return ['Life Support', 'Medical', 'Command', 'Storage', 'Sleep', 'Hygiene', 'Kitchen', 'Water Recycling', 'Greenhouse', 'Lab', 'Gym'];
    case 'comfort':
      return ['Sleep', 'Hygiene', 'Kitchen', 'Gym', 'Greenhouse', 'Life Support', 'Medical', 'Lab', 'Storage', 'Command', 'Water Recycling'];
    default:
      return ['Life Support', 'Command', 'Sleep', 'Kitchen', 'Hygiene', 'Medical', 'Storage', 'Gym', 'Lab', 'Greenhouse', 'Water Recycling'];
  }
}

// AI Issue Fixer - Automatically fixes validation issues
export function autoFixIssues(
  modules: HabitatModule[],
  mission: Mission,
  validation: ValidationResult
): { modules: HabitatModule[], fixes: string[] } {
  const fixedModules = [...modules];
  const fixes: string[] = [];
  
  // Fix 1: Add missing essential systems
  if (!fixedModules.some(m => m.type === 'Life Support')) {
    fixedModules.push(createModule('Life Support', 1, 1));
    fixes.push('Added missing Life Support system');
  }
  
  if (!fixedModules.some(m => m.type === 'Sleep')) {
    fixedModules.push(createModule('Sleep', 5, 1));
    fixes.push('Added missing Sleep Quarters');
  }
  
  if (!fixedModules.some(m => m.type === 'Hygiene')) {
    fixedModules.push(createModule('Hygiene', 9, 1));
    fixes.push('Added missing Hygiene facilities');
  }
  
  // Fix 2: Add water recycling for long missions
  if (mission.duration > 30 && !fixedModules.some(m => m.type === 'Water Recycling')) {
    fixedModules.push(createModule('Water Recycling', 1, 5));
    fixes.push('Added Water Recycling for long-duration mission');
  }
  
  // Fix 3: Add backup life support for very long missions
  if (mission.duration > 90 && fixedModules.filter(m => m.type === 'Life Support').length < 2) {
    fixedModules.push(createModule('Life Support', 5, 5));
    fixes.push('Added backup Life Support system');
  }
  
  // Fix 4: Separate noisy zones from quiet zones
  const sleepModules = fixedModules.filter(m => m.type === 'Sleep');
  const gymModules = fixedModules.filter(m => m.type === 'Gym');
  
  sleepModules.forEach(sleep => {
    gymModules.forEach(gym => {
      const distance = Math.sqrt(Math.pow(sleep.x - gym.x, 2) + Math.pow(sleep.y - gym.y, 2));
      if (distance < 4) {
        gym.x = sleep.x + 8;
        gym.y = sleep.y;
        fixes.push('Moved Gym away from Sleep quarters for noise isolation');
      }
    });
  });
  
  // Fix 5: Resolve overlaps
  for (let i = 0; i < fixedModules.length; i++) {
    for (let j = i + 1; j < fixedModules.length; j++) {
      if (modulesOverlap(fixedModules[i], fixedModules[j])) {
        fixedModules[j].x += fixedModules[i].width + 1;
        fixes.push(`Resolved overlap between ${fixedModules[i].type} and ${fixedModules[j].type}`);
      }
    }
  }
  
  return { modules: fixedModules, fixes };
}

function modulesOverlap(m1: HabitatModule, m2: HabitatModule): boolean {
  return !(
    m1.x + m1.width <= m2.x ||
    m2.x + m2.width <= m1.x ||
    m1.y + m1.height <= m2.y ||
    m2.y + m2.height <= m1.y
  );
}

function createModule(type: any, x: number, y: number): HabitatModule {
  const config = MODULE_CONFIGS[type as keyof typeof MODULE_CONFIGS];
  return {
    id: generateId(),
    type,
    x,
    y,
    width: config.defaultWidth,
    height: config.defaultHeight,
    rotation: 0,
    powerUsage: config.powerUsage,
    oxygenProduction: config.oxygenProduction,
    oxygenConsumption: config.oxygenConsumption,
  };
}

// AI Environmental Predictor - Predicts future metrics
export function predictEnvironmentalMetrics(
  modules: HabitatModule[],
  mission: Mission,
  days: number = 30
): Array<{
  day: number;
  oxygen: number;
  power: number;
  water: number;
  food: number;
}> {
  const predictions = [];
  
  const oxygenProduction = modules.reduce((sum, m) => sum + m.oxygenProduction, 0);
  const oxygenConsumption = modules.reduce((sum, m) => sum + (m.oxygenConsumption * mission.crewSize), 0);
  const dailyOxygenBalance = oxygenProduction - oxygenConsumption;
  
  const totalPower = modules.reduce((sum, m) => sum + m.powerUsage, 0);
  
  let currentOxygen = 100;
  let currentPower = 100;
  let currentWater = 100;
  let currentFood = 100;
  
  const hasWaterRecycling = modules.some(m => m.type === 'Water Recycling');
  const hasGreenhouse = modules.some(m => m.type === 'Greenhouse');
  
  for (let day = 0; day <= days; day++) {
    // Oxygen trends
    currentOxygen = Math.max(0, Math.min(100, currentOxygen + dailyOxygenBalance * 2));
    
    // Power trends (solar panels recharge)
    currentPower = Math.max(20, Math.min(100, currentPower - (totalPower / 10) + 5));
    
    // Water trends
    const waterConsumption = mission.crewSize * 0.5;
    const waterRecycling = hasWaterRecycling ? waterConsumption * 0.85 : 0;
    currentWater = Math.max(0, Math.min(100, currentWater - waterConsumption + waterRecycling));
    
    // Food trends
    const foodConsumption = mission.crewSize * 0.3;
    const foodProduction = hasGreenhouse ? mission.crewSize * 0.15 : 0;
    currentFood = Math.max(0, Math.min(100, currentFood - foodConsumption + foodProduction));
    
    predictions.push({
      day,
      oxygen: Math.round(currentOxygen),
      power: Math.round(currentPower),
      water: Math.round(currentWater),
      food: Math.round(currentFood),
    });
  }
  
  return predictions;
}

// AI Design Summary Generator
export function generateDesignSummary(
  modules: HabitatModule[],
  mission: Mission,
  validation: ValidationResult
): string {
  const moduleCounts: Record<string, number> = {};
  modules.forEach(m => {
    moduleCounts[m.type] = (moduleCounts[m.type] || 0) + 1;
  });
  
  const score = validation.scores.overall;
  const scoreText = score >= 90 ? 'excellent' : score >= 75 ? 'good' : score >= 60 ? 'adequate' : 'needs improvement';
  
  const criticalIssues = validation.issues.filter(i => i.type === 'critical').length;
  const warnings = validation.issues.filter(i => i.type === 'warning').length;
  
  let summary = `This ${mission.habitatType} habitat design for a ${mission.duration}-day ${mission.destination} mission `;
  summary += `with ${mission.crewSize} crew members is ${scoreText} (${score}/100). `;
  
  summary += `\n\nThe habitat includes ${modules.length} modules: `;
  summary += Object.entries(moduleCounts).map(([type, count]) => `${count}x ${type}`).join(', ') + '. ';
  
  if (criticalIssues > 0) {
    summary += `\n\n⚠️ Critical: ${criticalIssues} critical issue${criticalIssues > 1 ? 's' : ''} must be addressed before mission launch. `;
  }
  
  if (warnings > 0) {
    summary += `\n\n⚡ Warnings: ${warnings} warning${warnings > 1 ? 's' : ''} should be reviewed for optimization. `;
  }
  
  if (criticalIssues === 0 && warnings === 0) {
    summary += `\n\n✅ All NASA safety standards met. This design is mission-ready!`;
  }
  
  summary += `\n\nKey Metrics:\n`;
  summary += `• Volume: ${validation.metrics.volumePerCrew}m³ per crew (NASA min: 25m³)\n`;
  summary += `• Oxygen Balance: ${validation.metrics.oxygenBalance}%\n`;
  summary += `• Power: ${validation.metrics.totalPower}kW total\n`;
  summary += `• Crew Comfort: ${validation.metrics.crewComfort}%`;
  
  return summary;
}

// Conversational AI Response Generator
export function generateAIResponse(question: string, modules: HabitatModule[], mission: Mission): string {
  const lowerQ = question.toLowerCase();
  
  if (lowerQ.includes('safe') || lowerQ.includes('safety')) {
    const hasBackup = modules.filter(m => m.type === 'Life Support').length >= 2;
    return hasBackup
      ? "Your habitat has good safety redundancy with backup life support systems. Consider adding a medical bay if you haven't already."
      : "To improve safety, add a backup Life Support system and ensure you have a Medical Bay for emergencies.";
  }
  
  if (lowerQ.includes('oxygen') || lowerQ.includes('o2') || lowerQ.includes('air')) {
    const hasGreenhouse = modules.some(m => m.type === 'Greenhouse');
    return hasGreenhouse
      ? "Your greenhouse will help with oxygen production. Ensure you have adequate water recycling to support plant growth."
      : "Consider adding a Greenhouse module to supplement oxygen production and provide fresh food for the crew.";
  }
  
  if (lowerQ.includes('power') || lowerQ.includes('energy')) {
    const totalPower = modules.reduce((sum, m) => sum + m.powerUsage, 0);
    return `Your habitat uses ${totalPower}kW total. Consider solar panels and minimize non-essential systems during low-power periods.`;
  }
  
  if (lowerQ.includes('comfort') || lowerQ.includes('crew')) {
    return "Crew comfort depends on adequate personal space (35m³ recommended), exercise facilities, and separation of noisy areas from sleep quarters.";
  }
  
  if (lowerQ.includes('food')) {
    const hasGreenhouse = modules.some(m => m.type === 'Greenhouse');
    return hasGreenhouse
      ? "Your greenhouse will provide fresh food. Supplement with stored provisions for variety and backup."
      : "Add a Greenhouse for fresh food production, which also boosts crew morale and provides oxygen.";
  }
  
  return "I can help you optimize your habitat design. Ask me about safety, oxygen, power, comfort, or specific modules!";
}
