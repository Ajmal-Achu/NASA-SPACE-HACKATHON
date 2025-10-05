import { HabitatModule, Mission, ValidationResult, ValidationIssue } from '@/types';

export function validateHabitat(
  modules: HabitatModule[],
  mission: Mission
): ValidationResult {
  const issues: ValidationIssue[] = [];
  
  // Calculate metrics
  const totalVolume = modules.reduce((sum, m) => sum + (m.width * m.height * 2.5), 0); // Assume 2.5m height
  const volumePerCrew = totalVolume / mission.crewSize;
  const totalPower = modules.reduce((sum, m) => sum + m.powerUsage, 0);
  const powerPerCrew = totalPower / mission.crewSize;
  const oxygenProduction = modules.reduce((sum, m) => sum + m.oxygenProduction, 0);
  const oxygenConsumption = modules.reduce((sum, m) => sum + (m.oxygenConsumption * mission.crewSize), 0);
  const oxygenBalance = ((oxygenProduction - oxygenConsumption) / oxygenConsumption) * 100;

  // Check critical volume requirements
  if (volumePerCrew < 25) {
    issues.push({
      type: 'critical',
      message: `Habitat too cramped! Each crew member needs ≥25m³. Current: ${volumePerCrew.toFixed(1)}m³`,
    });
  } else if (volumePerCrew < 35) {
    issues.push({
      type: 'warning',
      message: `Volume per crew is below recommended 35m³. Current: ${volumePerCrew.toFixed(1)}m³`,
    });
  } else {
    issues.push({
      type: 'success',
      message: `Excellent volume allocation: ${volumePerCrew.toFixed(1)}m³ per crew member`,
    });
  }

  // Check essential systems
  const hasLifeSupport = modules.some(m => m.type === 'Life Support');
  const hasSleep = modules.some(m => m.type === 'Sleep');
  const hasHygiene = modules.some(m => m.type === 'Hygiene');
  const hasKitchen = modules.some(m => m.type === 'Kitchen');
  const hasMedical = modules.some(m => m.type === 'Medical');
  const hasWaterRecycling = modules.some(m => m.type === 'Water Recycling');
  const hasGreenhouse = modules.some(m => m.type === 'Greenhouse');

  if (!hasLifeSupport) {
    issues.push({
      type: 'critical',
      message: 'Missing Life Support system - Critical for survival!',
    });
  }

  if (!hasSleep) {
    issues.push({
      type: 'critical',
      message: 'Missing Sleep Quarters - Crew needs rest areas!',
    });
  }

  if (!hasHygiene) {
    issues.push({
      type: 'critical',
      message: 'Missing Hygiene facilities - Essential for crew health!',
    });
  }

  if (!hasKitchen) {
    issues.push({
      type: 'warning',
      message: 'No Kitchen module - Food preparation area recommended',
    });
  }

  if (mission.crewSize >= 4 && !hasMedical) {
    issues.push({
      type: 'warning',
      message: 'Medical Bay recommended for crews of 4 or more',
    });
  }

  // Duration-based requirements
  if (mission.duration > 30 && !hasWaterRecycling) {
    issues.push({
      type: 'critical',
      message: 'Water Recycling required for missions longer than 30 days',
    });
  }

  if (mission.duration > 90 && modules.filter(m => m.type === 'Life Support').length < 2) {
    issues.push({
      type: 'warning',
      message: 'Backup Life Support recommended for missions longer than 90 days',
    });
  }

  if (mission.duration > 60 && !hasGreenhouse) {
    issues.push({
      type: 'warning',
      message: 'Greenhouse recommended for long-duration missions (fresh food & O₂)',
    });
  }

  // Check adjacency rules (noise isolation)
  const sleepModules = modules.filter(m => m.type === 'Sleep');
  const gymModules = modules.filter(m => m.type === 'Gym');
  
  sleepModules.forEach(sleep => {
    gymModules.forEach(gym => {
      const distance = Math.sqrt(
        Math.pow(sleep.x - gym.x, 2) + Math.pow(sleep.y - gym.y, 2)
      );
      if (distance < 3) {
        issues.push({
          type: 'warning',
          message: 'Sleep quarters too close to Gym - noise isolation recommended',
          moduleId: sleep.id,
        });
      }
    });
  });

  // Check for overlapping modules
  for (let i = 0; i < modules.length; i++) {
    for (let j = i + 1; j < modules.length; j++) {
      if (modulesOverlap(modules[i], modules[j])) {
        issues.push({
          type: 'critical',
          message: `Modules overlap: ${modules[i].type} and ${modules[j].type}`,
          moduleId: modules[i].id,
        });
      }
    }
  }

  // Check oxygen balance
  if (oxygenBalance < -10) {
    issues.push({
      type: 'critical',
      message: `Oxygen deficit! Production is ${Math.abs(oxygenBalance).toFixed(0)}% below consumption`,
    });
  } else if (oxygenBalance < 0) {
    issues.push({
      type: 'warning',
      message: `Oxygen production slightly below consumption (${oxygenBalance.toFixed(0)}%)`,
    });
  } else {
    issues.push({
      type: 'success',
      message: `Oxygen balance positive: ${oxygenBalance.toFixed(0)}% surplus`,
    });
  }

  // Check greenhouse + water recycling dependency
  if (hasGreenhouse && !hasWaterRecycling) {
    issues.push({
      type: 'warning',
      message: 'Greenhouse requires Water Recycling system for optimal operation',
    });
  }

  // Check command center positioning (should be central)
  const commandModule = modules.find(m => m.type === 'Command');
  if (commandModule) {
    const avgX = modules.reduce((sum, m) => sum + m.x, 0) / modules.length;
    const avgY = modules.reduce((sum, m) => sum + m.y, 0) / modules.length;
    const distanceFromCenter = Math.sqrt(
      Math.pow(commandModule.x - avgX, 2) + Math.pow(commandModule.y - avgY, 2)
    );
    if (distanceFromCenter > 5) {
      issues.push({
        type: 'warning',
        message: 'Command Center should be centrally located for optimal access',
        moduleId: commandModule.id,
      });
    }
  }

  // Calculate scores
  const criticalIssues = issues.filter(i => i.type === 'critical').length;
  const warnings = issues.filter(i => i.type === 'warning').length;
  
  const safety = Math.max(0, 100 - (criticalIssues * 25) - (warnings * 5));
  const comfort = Math.min(100, (volumePerCrew / 35) * 100);
  const efficiency = Math.min(100, 100 - (powerPerCrew - 2) * 10);
  const accessibility = commandModule ? 90 : 70;
  const redundancy = modules.filter(m => m.type === 'Life Support').length >= 2 ? 100 : 60;
  const overall = (safety + comfort + efficiency + accessibility + redundancy) / 5;

  // Calculate environmental metrics
  const thermalStability = Math.max(0, 100 - (totalPower / 10) * 5);
  const wasteRecycling = hasWaterRecycling ? (hasGreenhouse ? 85 : 70) : 40;
  const crewComfort = Math.min(100, (volumePerCrew / 40) * 100);

  return {
    issues,
    scores: {
      safety: Math.round(safety),
      comfort: Math.round(comfort),
      efficiency: Math.round(efficiency),
      accessibility: Math.round(accessibility),
      redundancy: Math.round(redundancy),
      overall: Math.round(overall),
    },
    metrics: {
      totalVolume: Math.round(totalVolume * 10) / 10,
      volumePerCrew: Math.round(volumePerCrew * 10) / 10,
      totalPower: Math.round(totalPower * 10) / 10,
      powerPerCrew: Math.round(powerPerCrew * 10) / 10,
      oxygenBalance: Math.round(oxygenBalance),
      thermalStability: Math.round(thermalStability),
      wasteRecycling: Math.round(wasteRecycling),
      crewComfort: Math.round(crewComfort),
    },
  };
}

function modulesOverlap(m1: HabitatModule, m2: HabitatModule): boolean {
  return !(
    m1.x + m1.width <= m2.x ||
    m2.x + m2.width <= m1.x ||
    m1.y + m1.height <= m2.y ||
    m2.y + m2.height <= m1.y
  );
}
