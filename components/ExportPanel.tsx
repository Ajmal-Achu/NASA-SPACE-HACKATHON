'use client';

import { Download, FileJson, FileText, Upload, Share2, Box } from 'lucide-react';
import { Design } from '@/types';
import { exportToPDF, exportToJSON, importFromJSON } from '@/lib/export';
import { exportNASAStandard, export3DModel, generateShareableLink } from '@/lib/exportEnhanced';
import { useRef, useState } from 'react';

interface ExportPanelProps {
  design: Design | null;
  onImport: (design: Design) => void;
}

export default function ExportPanel({ design, onImport }: ExportPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportPDF = async () => {
    if (!design) {
      alert('No design to export');
      return;
    }
    await exportToPDF(design);
  };

  const handleExportJSON = () => {
    if (!design) {
      alert('No design to export');
      return;
    }
    exportToJSON(design);
  };

  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const importedDesign = await importFromJSON(file);
      onImport(importedDesign);
      alert('Design imported successfully!');
    } catch (error) {
      alert('Failed to import design. Please check the file format.');
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="glass-strong rounded-xl p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Download className="w-5 h-5 text-cosmic-400" />
        Export & Share
      </h3>

      <div className="space-y-3">
        <button
          onClick={handleExportPDF}
          disabled={!design}
          className="w-full btn-primary py-3 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FileText className="w-5 h-5" />
          Export as PDF
        </button>

        <button
          onClick={handleExportJSON}
          disabled={!design}
          className="w-full btn-secondary py-3 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FileJson className="w-5 h-5" />
          Export as JSON
        </button>

        <div className="relative">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportJSON}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full btn-secondary py-3 flex items-center justify-center gap-3"
          >
            <Upload className="w-5 h-5" />
            Import JSON
          </button>
        </div>
      </div>

      {design && (
        <div className="mt-6 pt-6 border-t border-gray-700">
          <h4 className="text-sm font-bold mb-3 text-gray-400">Export Info</h4>
          <div className="space-y-2 text-xs text-gray-500">
            <p>• PDF includes mission summary, scores, metrics, and AI recommendations</p>
            <p>• JSON format allows you to save and reload your complete design</p>
            <p>• Share your designs with team members or judges</p>
          </div>
        </div>
      )}
    </div>
  );
}
