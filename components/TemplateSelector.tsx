'use client';

import { HABITAT_TEMPLATES, loadTemplate } from '@/lib/templates';
import { motion } from 'framer-motion';
import { X, Check, Users, Calendar, MapPin } from 'lucide-react';

interface TemplateSelectorProps {
  onSelectTemplate: (modules: any[]) => void;
  onClose: () => void;
}

export default function TemplateSelector({ onSelectTemplate, onClose }: TemplateSelectorProps) {
  const handleSelectTemplate = (templateId: string) => {
    const modules = loadTemplate(templateId);
    onSelectTemplate(modules);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong rounded-2xl p-6 max-w-6xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-cosmic-400 to-purple-400 bg-clip-text text-transparent">
              Professional Templates
            </h2>
            <p className="text-gray-400 mt-1">
              NASA-inspired habitat designs ready to use
            </p>
          </div>
          <button
            onClick={onClose}
            className="glass hover:glass-strong p-2 rounded-lg transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HABITAT_TEMPLATES.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 hover:glass-strong transition-all group cursor-pointer border-2 border-transparent hover:border-cosmic-500"
              onClick={() => handleSelectTemplate(template.id)}
            >
              {/* Template Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-5xl">{template.thumbnail}</div>
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-cosmic-400 transition-colors">
                      {template.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`text-2xl font-bold ${
                        template.score >= 90 ? 'text-green-400' :
                        template.score >= 80 ? 'text-yellow-400' :
                        'text-orange-400'
                      }`}>
                        {template.score}
                      </div>
                      <span className="text-sm text-gray-400">Score</span>
                    </div>
                  </div>
                </div>
                <div className="glass px-3 py-1 rounded-full text-sm font-semibold">
                  {template.modules.length} modules
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4">
                {template.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="glass p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                    <MapPin className="w-3 h-3" />
                    Destination
                  </div>
                  <div className="font-bold text-sm">{template.destination}</div>
                </div>
                <div className="glass p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                    <Users className="w-3 h-3" />
                    Crew Size
                  </div>
                  <div className="font-bold text-sm">{template.crewSize} people</div>
                </div>
                <div className="glass p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                    <Calendar className="w-3 h-3" />
                    Duration
                  </div>
                  <div className="font-bold text-sm">{template.duration} days</div>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {template.modules.some(m => m.type === 'Greenhouse') && (
                  <span className="glass px-2 py-1 rounded text-xs">🌱 Greenhouse</span>
                )}
                {template.modules.filter(m => m.type === 'Life Support').length >= 2 && (
                  <span className="glass px-2 py-1 rounded text-xs">🔄 Redundant Life Support</span>
                )}
                {template.modules.some(m => m.type === 'Lab') && (
                  <span className="glass px-2 py-1 rounded text-xs">🔬 Research Lab</span>
                )}
                {template.modules.some(m => m.type === 'Observation Deck') && (
                  <span className="glass px-2 py-1 rounded text-xs">🔭 Observation</span>
                )}
              </div>

              {/* Load Button */}
              <button className="w-full btn-primary py-3 flex items-center justify-center gap-2 group-hover:scale-105 transition-transform">
                <Check className="w-5 h-5" />
                Load Template
              </button>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-6 glass rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">
            💡 <strong>Pro Tip:</strong> These templates are optimized for their specific missions and validated against NASA standards. 
            You can modify them after loading!
          </p>
        </div>
      </motion.div>
    </div>
  );
}
