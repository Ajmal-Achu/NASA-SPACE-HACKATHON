'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Sparkles, Box, RotateCcw, BarChart3, Cpu, Download, Eye, Layout } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { ModuleType, HabitatModule, Design } from '@/types';
import { MODULE_CONFIGS } from '@/lib/moduleConfig';
import { generateId } from '@/lib/utils';
import { validateHabitat } from '@/lib/validation';
import { generateAIAdvice, generateAutoLayout } from '@/lib/ai';
import ModuleLibrary from '@/components/ModuleLibrary';
import LayoutCanvas from '@/components/LayoutCanvas';
import ValidationPanel from '@/components/ValidationPanel';
import EnvironmentalPanel from '@/components/EnvironmentalPanel';
import AIAssistant from '@/components/AIAssistant';
import ExportPanel from '@/components/ExportPanel';
import dynamic from 'next/dynamic';

// Advanced features
const Habitat3D = dynamic(() => import('@/components/Habitat3D'), { ssr: false });
const ConversationalAI = dynamic(() => import('@/components/ConversationalAI'), { ssr: false });
const AdvancedSimulation = dynamic(() => import('@/components/AdvancedSimulation'), { ssr: false });
const GravityRadiationPanel = dynamic(() => import('@/components/GravityRadiationPanel'), { ssr: false });
const MiniMap = dynamic(() => import('@/components/MiniMap'), { ssr: false });
const MissionReadiness = dynamic(() => import('@/components/MissionReadiness'), { ssr: false });
const TemplateSelector = dynamic(() => import('@/components/TemplateSelector'), { ssr: false });

export default function DesignPage() {
  const router = useRouter();
  const {
    currentMission,
    currentModules,
    currentValidation,
    currentAIAdvice,
    selectedModuleId,
    is3DView,
    isAutoRotate,
    setCurrentMission,
    addModule,
    updateModule,
    deleteModule,
    setModules,
    setValidation,
    setAIAdvice,
    setSelectedModuleId,
    toggle3DView,
    toggleAutoRotate,
    saveDesign,
  } = useStore();

  const [isValidating, setIsValidating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'simulation' | 'ai' | 'export'>('overview');
  const [showTemplates, setShowTemplates] = useState(false);

  // Redirect if no mission
  useEffect(() => {
    if (!currentMission) {
      router.push('/mission-setup');
    }
  }, [currentMission, router]);

  // Auto-validate on module changes
  useEffect(() => {
    if (currentMission && currentModules.length > 0) {
      const timer = setTimeout(() => {
        handleValidate();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [currentModules, currentMission]);

  const handleValidate = useCallback(() => {
    if (!currentMission) return;
    setIsValidating(true);
    setTimeout(() => {
      const validation = validateHabitat(currentModules, currentMission);
      setValidation(validation);
      setIsValidating(false);
    }, 500);
  }, [currentModules, currentMission, setValidation]);

  const handleAddModule = (type: ModuleType) => {
    const config = MODULE_CONFIGS[type];
    const newModule: HabitatModule = {
      id: generateId(),
      type,
      x: Math.floor(Math.random() * 10) + 2,
      y: Math.floor(Math.random() * 10) + 2,
      width: config.defaultWidth,
      height: config.defaultHeight,
      rotation: 0,
      powerUsage: config.powerUsage,
      oxygenProduction: config.oxygenProduction,
      oxygenConsumption: config.oxygenConsumption,
    };
    addModule(newModule);
  };

  const handleAutoGenerate = () => {
    if (!currentMission) return;
    const autoModules = generateAutoLayout(currentMission);
    setModules(autoModules);
  };

  const handleAIAnalyze = async () => {
    if (!currentMission || currentModules.length === 0) {
      alert('Add modules before requesting AI analysis');
      return;
    }

    setIsAnalyzing(true);
    setTimeout(async () => {
      const advice = await generateAIAdvice(currentModules, currentMission);
      setAIAdvice(advice);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleSave = () => {
    if (!currentMission || currentModules.length === 0) {
      alert('Add modules before saving');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      saveDesign();
      setIsSaving(false);
      alert('Design saved successfully!');
    }, 500);
  };

  const handleImport = (design: Design) => {
    setCurrentMission(design.mission);
    setModules(design.modules);
    setValidation(design.validation);
    setAIAdvice(design.aiAdvice);
  };

  const handleLoadTemplate = (modules: HabitatModule[]) => {
    setModules(modules);
    setShowTemplates(false);
  };

  const getCurrentDesign = (): Design | null => {
    if (!currentMission || !currentValidation) return null;
    return {
      id: generateId(),
      mission: currentMission,
      modules: currentModules,
      validation: currentValidation,
      aiAdvice: currentAIAdvice,
      environmentalHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  if (!currentMission) {
    return null;
  }

  return (
    <div className="min-h-screen p-4">
      {/* Top Bar */}
      <div className="max-w-[1920px] mx-auto mb-4">
        <div className="glass-strong rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-cosmic-500/10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="btn-secondary py-2 px-4 flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-4 h-4" />
              Dashboard
            </button>
            <div className="border-l border-cosmic-500/30 pl-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cosmic-400 to-purple-400 bg-clip-text text-transparent">
                {currentMission.name}
              </h1>
              <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                <span className="flex items-center gap-1">
                  {currentMission.destination === 'Moon' ? '🌙' : 
                   currentMission.destination === 'Mars' ? '🔴' : '🛰️'}
                  {currentMission.destination}
                </span>
                <span>•</span>
                <span>👥 {currentMission.crewSize} crew</span>
                <span>•</span>
                <span>📅 {currentMission.duration} days</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTemplates(true)}
              className="btn-secondary py-2 px-4 flex items-center gap-2 hover:scale-105 transition-transform bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30"
            >
              <Layout className="w-4 h-4" />
              Templates
            </button>

            <button
              onClick={handleAutoGenerate}
              className="btn-secondary py-2 px-4 flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <Sparkles className="w-4 h-4" />
              Auto-Generate
            </button>

            <button
              onClick={handleAIAnalyze}
              disabled={isAnalyzing || currentModules.length === 0}
              className="btn-primary py-2 px-4 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
            >
              {isAnalyzing ? (
                <>
                  <div className="loading" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  AI Analyze
                </>
              )}
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving || currentModules.length === 0}
              className="btn-success py-2 px-4 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
            >
              {isSaving ? (
                <>
                  <div className="loading" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save
                </>
              )}
            </button>

            <div className="border-l border-cosmic-500/30 pl-3 flex items-center gap-2">
              <button
                onClick={toggle3DView}
                className={`py-2 px-4 rounded-lg transition-all hover:scale-105 ${
                  is3DView
                    ? 'bg-gradient-to-r from-cosmic-500 to-purple-500 text-white shadow-lg shadow-cosmic-500/30'
                    : 'glass hover:glass-strong'
                }`}
                title={is3DView ? '2D View' : '3D View'}
              >
                <Box className="w-4 h-4" />
              </button>
              {is3DView && (
                <button
                  onClick={toggleAutoRotate}
                  className={`py-2 px-4 rounded-lg transition-all hover:scale-105 ${
                    isAutoRotate
                      ? 'bg-gradient-to-r from-cosmic-500 to-purple-500 text-white shadow-lg shadow-cosmic-500/30'
                      : 'glass hover:glass-strong'
                  }`}
                  title={isAutoRotate ? 'Stop Rotation' : 'Auto Rotate'}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-[1920px] mx-auto grid grid-cols-12 gap-4">
        {/* Left Sidebar - Module Library */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-12 lg:col-span-2 glass-strong rounded-2xl p-4 h-[calc(100vh-180px)] overflow-hidden shadow-lg shadow-cosmic-500/10"
        >
          <ModuleLibrary onAddModule={handleAddModule} />
        </motion.div>

        {/* Center - Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-12 lg:col-span-7 glass-strong rounded-2xl p-4 h-[calc(100vh-180px)] shadow-lg shadow-cosmic-500/10"
        >
          {is3DView ? (
            <div className="h-full">
              <div className="mb-4">
                <h2 className="text-xl font-bold mb-2">3D Visualization</h2>
                <p className="text-sm text-gray-400">
                  {isAutoRotate ? 'Auto-rotating' : 'Drag to rotate • Scroll to zoom'}
                </p>
              </div>
              <div className="h-[calc(100%-60px)]">
                <Habitat3D modules={currentModules} autoRotate={isAutoRotate} />
              </div>
            </div>
          ) : (
            <LayoutCanvas
              modules={currentModules}
              selectedModuleId={selectedModuleId}
              onSelectModule={setSelectedModuleId}
              onUpdateModule={updateModule}
              onDeleteModule={deleteModule}
            />
          )}
        </motion.div>

        {/* Right Sidebar - Tabbed Panels */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-12 lg:col-span-3 h-[calc(100vh-180px)] flex flex-col glass-strong rounded-2xl shadow-lg shadow-cosmic-500/10"
        >
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-700">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-3 px-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'overview'
                  ? 'bg-cosmic-500/20 text-cosmic-400 border-b-2 border-cosmic-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('simulation')}
              className={`flex-1 py-3 px-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'simulation'
                  ? 'bg-cosmic-500/20 text-cosmic-400 border-b-2 border-cosmic-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Simulation
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-3 px-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'ai'
                  ? 'bg-cosmic-500/20 text-cosmic-400 border-b-2 border-cosmic-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <Cpu className="w-4 h-4" />
              AI
            </button>
            <button
              onClick={() => setActiveTab('export')}
              className={`flex-1 py-3 px-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'export'
                  ? 'bg-cosmic-500/20 text-cosmic-400 border-b-2 border-cosmic-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'overview' && (
              <>
                {/* Mission Readiness Dashboard */}
                <MissionReadiness validation={currentValidation} />

                {/* Mini Map */}
                <MiniMap
                  modules={currentModules}
                  selectedModuleId={selectedModuleId}
                  onModuleClick={setSelectedModuleId}
                />

                {/* Validation */}
                <ValidationPanel validation={currentValidation} isValidating={isValidating} />

                {/* Environmental Metrics */}
                <EnvironmentalPanel validation={currentValidation} />
              </>
            )}

            {activeTab === 'simulation' && (
              <>
                {/* Gravity & Radiation */}
                {currentMission && (
                  <GravityRadiationPanel destination={currentMission.destination} />
                )}

                {/* Advanced Simulation */}
                <AdvancedSimulation modules={currentModules} mission={currentMission} />
              </>
            )}

            {activeTab === 'ai' && (
              <>
                {/* Conversational AI */}
                <ConversationalAI modules={currentModules} mission={currentMission} />

                {/* AI Assistant */}
                <AIAssistant
                  advice={currentAIAdvice}
                  isAnalyzing={isAnalyzing}
                  onAnalyze={handleAIAnalyze}
                />
              </>
            )}

            {activeTab === 'export' && (
              <>
                {/* Export */}
                <ExportPanel design={getCurrentDesign()} onImport={handleImport} />
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Template Selector Modal */}
      {showTemplates && (
        <TemplateSelector
          onSelectTemplate={handleLoadTemplate}
          onClose={() => setShowTemplates(false)}
        />
      )}
    </div>
  );
}
