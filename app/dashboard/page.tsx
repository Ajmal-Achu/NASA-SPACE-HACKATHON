'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Rocket, Trash2, Eye, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { formatDateTime } from '@/lib/utils';
import { exportToPDF, exportToJSON } from '@/lib/export';

export default function Dashboard() {
  const router = useRouter();
  const savedDesigns = useStore((state) => state.savedDesigns);
  const loadDesign = useStore((state) => state.loadDesign);
  const deleteDesign = useStore((state) => state.deleteDesign);

  const handleLoadDesign = (designId: string) => {
    loadDesign(designId);
    router.push('/design');
  };

  const handleDeleteDesign = (designId: string) => {
    if (confirm('Are you sure you want to delete this design?')) {
      deleteDesign(designId);
    }
  };

  const handleExportPDF = async (designId: string) => {
    const design = savedDesigns.find((d) => d.id === designId);
    if (design) {
      await exportToPDF(design);
    }
  };

  const handleExportJSON = (designId: string) => {
    const design = savedDesigns.find((d) => d.id === designId);
    if (design) {
      exportToJSON(design);
    }
  };

  const stats = {
    totalDesigns: savedDesigns.length,
    avgScore: savedDesigns.length > 0
      ? Math.round(savedDesigns.reduce((sum, d) => sum + d.validation.scores.overall, 0) / savedDesigns.length)
      : 0,
    moonMissions: savedDesigns.filter((d) => d.mission.destination === 'Moon').length,
    marsMissions: savedDesigns.filter((d) => d.mission.destination === 'Mars').length,
  };

  return (
    <div className="min-h-screen p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <button
          onClick={() => router.push('/')}
          className="btn-secondary flex items-center gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cosmic-400 to-purple-400 bg-clip-text text-transparent">
              Mission Dashboard
            </h1>
            <p className="text-xl text-gray-400">
              View and manage your saved habitat designs
            </p>
          </div>
          <button
            onClick={() => router.push('/mission-setup')}
            className="btn-primary flex items-center gap-2"
          >
            <Rocket className="w-5 h-5" />
            New Mission
          </button>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        <div className="relative card overflow-hidden group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-cosmic-500/20 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="text-4xl font-bold bg-gradient-to-r from-cosmic-400 to-purple-400 bg-clip-text text-transparent mb-2">{stats.totalDesigns}</div>
            <div className="text-gray-400 font-semibold">Total Designs</div>
          </div>
        </div>
        <div className="relative card overflow-hidden group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="text-4xl font-bold text-green-400 mb-2">{stats.avgScore}</div>
            <div className="text-gray-400 font-semibold">Average Score</div>
          </div>
        </div>
        <div className="relative card overflow-hidden group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-500/20 to-slate-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="text-4xl font-bold text-gray-300 mb-2">🌙 {stats.moonMissions}</div>
            <div className="text-gray-400 font-semibold">Moon Missions</div>
          </div>
        </div>
        <div className="relative card overflow-hidden group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="text-4xl font-bold text-red-400 mb-2">🔴 {stats.marsMissions}</div>
            <div className="text-gray-400 font-semibold">Mars Missions</div>
          </div>
        </div>
      </motion.div>

      {/* Designs Grid */}
      <div className="max-w-7xl mx-auto">
        {savedDesigns.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="card text-center py-16"
          >
            <Rocket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2 text-gray-400">No Designs Yet</h3>
            <p className="text-gray-500 mb-6">Start your first mission to create habitat designs</p>
            <button
              onClick={() => router.push('/mission-setup')}
              className="btn-primary"
            >
              Create First Design
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedDesigns.map((design, index) => (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="card group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{design.mission.name}</h3>
                    <p className="text-sm text-gray-400">{formatDateTime(design.createdAt)}</p>
                  </div>
                  <div className="text-3xl">
                    {design.mission.destination === 'Moon' ? '🌙' : 
                     design.mission.destination === 'Mars' ? '🔴' : '🛰️'}
                  </div>
                </div>

                {/* Mission Info */}
                <div className="glass-strong rounded-lg p-3 mb-4 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-400">Crew:</span>
                      <span className="ml-2 font-semibold">{design.mission.crewSize}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Duration:</span>
                      <span className="ml-2 font-semibold">{design.mission.duration}d</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Modules:</span>
                      <span className="ml-2 font-semibold">{design.modules.length}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Type:</span>
                      <span className="ml-2 font-semibold text-xs">{design.mission.habitatType}</span>
                    </div>
                  </div>
                </div>

                {/* Score */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Overall Score</span>
                    <span className={`text-2xl font-bold ${
                      design.validation.scores.overall >= 80 ? 'text-green-400' :
                      design.validation.scores.overall >= 60 ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {design.validation.scores.overall}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        design.validation.scores.overall >= 80 ? 'bg-green-400' :
                        design.validation.scores.overall >= 60 ? 'bg-yellow-400' :
                        'bg-red-400'
                      }`}
                      style={{ width: `${design.validation.scores.overall}%` }}
                    />
                  </div>
                </div>

                {/* Module Distribution */}
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Modules</div>
                  <div className="flex flex-wrap gap-1">
                    {Array.from(new Set(design.modules.map(m => m.type))).slice(0, 6).map((type) => (
                      <span
                        key={type}
                        className="text-xs glass px-2 py-1 rounded"
                      >
                        {type}
                      </span>
                    ))}
                    {Array.from(new Set(design.modules.map(m => m.type))).length > 6 && (
                      <span className="text-xs glass px-2 py-1 rounded">
                        +{Array.from(new Set(design.modules.map(m => m.type))).length - 6}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleLoadDesign(design.id)}
                    className="btn-primary py-2 text-sm flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleExportPDF(design.id)}
                      className="btn-secondary py-2 px-3 flex-1 flex items-center justify-center"
                      title="Export PDF"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteDesign(design.id)}
                      className="btn-danger py-2 px-3 flex items-center justify-center"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
