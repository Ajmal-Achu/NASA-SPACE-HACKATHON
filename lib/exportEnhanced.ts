import { Design } from '@/types';
import { exportToPDF, exportToJSON } from './export';

// Generate shareable link (simulated - in production would use a backend)
export function generateShareableLink(design: Design): string {
  const designData = btoa(JSON.stringify(design));
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  return `${baseUrl}/shared/${design.id}?data=${designData.substring(0, 50)}...`;
}

// Export as NASA-standard JSON
export function exportNASAStandard(design: Design): void {
  const nasaFormat = {
    metadata: {
      version: '1.0',
      standard: 'NASA-HEOMD-2024',
      generated: new Date().toISOString(),
      tool: 'HABINETICS',
    },
    mission: {
      name: design.mission.name,
      destination: design.mission.destination,
      crew_size: design.mission.crewSize,
      duration_days: design.mission.duration,
      habitat_type: design.mission.habitatType,
    },
    habitat: {
      modules: design.modules.map(m => ({
        id: m.id,
        type: m.type,
        position: { x: m.x, y: m.y },
        dimensions: { width: m.width, height: m.height },
        rotation_degrees: m.rotation,
        power_consumption_kw: m.powerUsage,
        oxygen_production_kg_day: m.oxygenProduction,
        oxygen_consumption_kg_day: m.oxygenConsumption,
      })),
      total_volume_m3: design.validation.metrics.totalVolume,
      total_power_kw: design.validation.metrics.totalPower,
    },
    validation: {
      overall_score: design.validation.scores.overall,
      safety_score: design.validation.scores.safety,
      comfort_score: design.validation.scores.comfort,
      efficiency_score: design.validation.scores.efficiency,
      critical_issues: design.validation.issues.filter(i => i.type === 'critical').length,
      warnings: design.validation.issues.filter(i => i.type === 'warning').length,
    },
    environmental_metrics: {
      oxygen_balance_percent: design.validation.metrics.oxygenBalance,
      thermal_stability_percent: design.validation.metrics.thermalStability,
      waste_recycling_percent: design.validation.metrics.wasteRecycling,
      crew_comfort_index: design.validation.metrics.crewComfort,
    },
  };

  const dataStr = JSON.stringify(nasaFormat, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `NASA_${design.mission.name}_${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

// Export 3D model data (OBJ format - simplified)
export function export3DModel(design: Design): void {
  let objContent = '# HABINETICS 3D Model Export\n';
  objContent += `# Mission: ${design.mission.name}\n`;
  objContent += `# Generated: ${new Date().toISOString()}\n\n`;

  let vertexIndex = 1;

  design.modules.forEach((module, moduleIdx) => {
    objContent += `\n# Module: ${module.type}\n`;
    objContent += `o ${module.type}_${moduleIdx}\n`;

    const x = module.x;
    const y = 0;
    const z = module.y;
    const w = module.width;
    const h = 2.5; // Height in meters
    const d = module.height;

    // Define 8 vertices of the box
    const vertices = [
      [x, y, z],
      [x + w, y, z],
      [x + w, y + h, z],
      [x, y + h, z],
      [x, y, z + d],
      [x + w, y, z + d],
      [x + w, y + h, z + d],
      [x, y + h, z + d],
    ];

    vertices.forEach(v => {
      objContent += `v ${v[0]} ${v[1]} ${v[2]}\n`;
    });

    // Define faces (using vertex indices)
    const faces = [
      [1, 2, 3, 4], // Front
      [5, 6, 7, 8], // Back
      [1, 2, 6, 5], // Bottom
      [4, 3, 7, 8], // Top
      [1, 4, 8, 5], // Left
      [2, 3, 7, 6], // Right
    ];

    faces.forEach(face => {
      const indices = face.map(i => vertexIndex + i - 1);
      objContent += `f ${indices[0]} ${indices[1]} ${indices[2]} ${indices[3]}\n`;
    });

    vertexIndex += 8;
  });

  const dataBlob = new Blob([objContent], { type: 'text/plain' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `HABINETICS_${design.mission.name}_3D.obj`;
  link.click();
  URL.revokeObjectURL(url);
}

// Export with AI summary
export async function exportWithAISummary(design: Design): Promise<void> {
  // This would call the AI summary generator
  const summary = generateTextSummary(design);
  
  const fullExport = {
    ...design,
    ai_summary: summary,
    export_timestamp: new Date().toISOString(),
  };

  const dataStr = JSON.stringify(fullExport, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `HABINETICS_Full_${design.mission.name}_${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function generateTextSummary(design: Design): string {
  const score = design.validation.scores.overall;
  const criticals = design.validation.issues.filter(i => i.type === 'critical').length;
  
  let summary = `Mission: ${design.mission.name}\n`;
  summary += `Destination: ${design.mission.destination}\n`;
  summary += `Crew: ${design.mission.crewSize} astronauts\n`;
  summary += `Duration: ${design.mission.duration} days\n\n`;
  summary += `Overall Score: ${score}/100\n`;
  summary += `Status: ${criticals === 0 ? 'Mission Ready' : 'Needs Attention'}\n\n`;
  summary += `Modules: ${design.modules.length}\n`;
  summary += `Total Volume: ${design.validation.metrics.totalVolume}m³\n`;
  summary += `Volume per Crew: ${design.validation.metrics.volumePerCrew}m³\n`;
  
  return summary;
}

// Compress design data for storage
export function compressDesignData(design: Design): string {
  const jsonStr = JSON.stringify(design);
  // Simple compression using base64 (in production, use lz-string or similar)
  return btoa(jsonStr);
}

// Decompress design data
export function decompressDesignData(compressed: string): Design {
  const jsonStr = atob(compressed);
  return JSON.parse(jsonStr);
}
