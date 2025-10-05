import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Mission, HabitatModule, Design, ValidationResult, AIAdvice, EnvironmentalData } from '@/types';

interface StoreState {
  // Current mission and design
  currentMission: Mission | null;
  currentModules: HabitatModule[];
  currentValidation: ValidationResult | null;
  currentAIAdvice: AIAdvice[];
  environmentalHistory: EnvironmentalData[];
  
  // All saved designs
  savedDesigns: Design[];
  
  // UI state
  selectedModuleId: string | null;
  is3DView: boolean;
  isAutoRotate: boolean;
  isDragging: boolean;
  
  // Actions
  setCurrentMission: (mission: Mission) => void;
  addModule: (module: HabitatModule) => void;
  updateModule: (id: string, updates: Partial<HabitatModule>) => void;
  deleteModule: (id: string) => void;
  setModules: (modules: HabitatModule[]) => void;
  setValidation: (validation: ValidationResult) => void;
  setAIAdvice: (advice: AIAdvice[]) => void;
  addEnvironmentalData: (data: EnvironmentalData) => void;
  setSelectedModuleId: (id: string | null) => void;
  toggle3DView: () => void;
  toggleAutoRotate: () => void;
  setIsDragging: (isDragging: boolean) => void;
  saveDesign: () => void;
  loadDesign: (designId: string) => void;
  deleteDesign: (designId: string) => void;
  clearCurrentDesign: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentMission: null,
      currentModules: [],
      currentValidation: null,
      currentAIAdvice: [],
      environmentalHistory: [],
      savedDesigns: [],
      selectedModuleId: null,
      is3DView: false,
      isAutoRotate: false,
      isDragging: false,

      // Actions
      setCurrentMission: (mission) => set({ currentMission: mission }),

      addModule: (module) =>
        set((state) => ({
          currentModules: [...state.currentModules, module],
        })),

      updateModule: (id, updates) =>
        set((state) => ({
          currentModules: state.currentModules.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),

      deleteModule: (id) =>
        set((state) => ({
          currentModules: state.currentModules.filter((m) => m.id !== id),
          selectedModuleId: state.selectedModuleId === id ? null : state.selectedModuleId,
        })),

      setModules: (modules) => set({ currentModules: modules }),

      setValidation: (validation) => set({ currentValidation: validation }),

      setAIAdvice: (advice) => set({ currentAIAdvice: advice }),

      addEnvironmentalData: (data) =>
        set((state) => ({
          environmentalHistory: [...state.environmentalHistory, data].slice(-100), // Keep last 100 entries
        })),

      setSelectedModuleId: (id) => set({ selectedModuleId: id }),

      toggle3DView: () => set((state) => ({ is3DView: !state.is3DView })),

      toggleAutoRotate: () => set((state) => ({ isAutoRotate: !state.isAutoRotate })),

      setIsDragging: (isDragging) => set({ isDragging }),

      saveDesign: () => {
        const state = get();
        if (!state.currentMission || state.currentModules.length === 0) return;

        const design: Design = {
          id: Date.now().toString(),
          mission: state.currentMission,
          modules: state.currentModules,
          validation: state.currentValidation || {
            issues: [],
            scores: {
              safety: 0,
              comfort: 0,
              efficiency: 0,
              accessibility: 0,
              redundancy: 0,
              overall: 0,
            },
            metrics: {
              totalVolume: 0,
              volumePerCrew: 0,
              totalPower: 0,
              powerPerCrew: 0,
              oxygenBalance: 0,
              thermalStability: 0,
              wasteRecycling: 0,
              crewComfort: 0,
            },
          },
          aiAdvice: state.currentAIAdvice,
          environmentalHistory: state.environmentalHistory,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          savedDesigns: [...state.savedDesigns, design],
        }));
      },

      loadDesign: (designId) => {
        const state = get();
        const design = state.savedDesigns.find((d) => d.id === designId);
        if (design) {
          set({
            currentMission: design.mission,
            currentModules: design.modules,
            currentValidation: design.validation,
            currentAIAdvice: design.aiAdvice,
            environmentalHistory: design.environmentalHistory,
          });
        }
      },

      deleteDesign: (designId) =>
        set((state) => ({
          savedDesigns: state.savedDesigns.filter((d) => d.id !== designId),
        })),

      clearCurrentDesign: () =>
        set({
          currentMission: null,
          currentModules: [],
          currentValidation: null,
          currentAIAdvice: [],
          environmentalHistory: [],
          selectedModuleId: null,
        }),
    }),
    {
      name: 'habinetics-storage',
    }
  )
);
