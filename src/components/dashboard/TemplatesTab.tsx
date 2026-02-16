'use client';

import { useState } from 'react';
import ReceiptTemplatePreview from './ReceiptTemplatePreview';
import TemplateEditor, { receiptTemplates, ReceiptTemplate } from './TemplateEditor';

interface TemplatesTabProps {
  selectedTemplate: string;
  setSelectedTemplate: (template: string) => void;
  customColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  setCustomColors: (colors: { primary: string; secondary: string; accent: string }) => void;
  customFont: string;
  setCustomFont: (font: string) => void;
  layoutOptions: {
    showLogo: boolean;
    showQr: boolean;
    compactMode: boolean;
  };
  setLayoutOptions: (options: { showLogo: boolean; showQr: boolean; compactMode: boolean }) => void;
  showAdvanced: boolean;
  setShowAdvanced: (show: boolean) => void;
  handleTemplateSubmit: () => void;
  handleCustomizationsSubmit: () => void;
  saving: boolean;
  error: string;
  success: string;
}

const fonts = [
  { id: 'inter', name: 'Inter', family: 'Inter, sans-serif' },
  { id: 'roboto', name: 'Roboto', family: 'Roboto, sans-serif' },
  { id: 'opensans', name: 'Open Sans', family: 'Open Sans, sans-serif' },
  { id: 'lato', name: 'Lato', family: 'Lato, sans-serif' },
  { id: 'playfair', name: 'Playfair Display', family: 'Playfair Display, serif' },
  { id: 'merriweather', name: 'Merriweather', family: 'Merriweather, serif' }
];

export default function TemplatesTab({
  selectedTemplate,
  setSelectedTemplate,
  customColors,
  setCustomColors,
  customFont,
  setCustomFont,
  layoutOptions,
  setLayoutOptions,
  showAdvanced,
  setShowAdvanced,
  handleTemplateSubmit,
  handleCustomizationsSubmit,
  saving,
  error,
  success,
}: TemplatesTabProps) {
  const [showEditor, setShowEditor] = useState(false);
  const [editorMode, setEditorMode] = useState<'select' | 'create'>('select');

  const handleSaveTemplate = (template: ReceiptTemplate) => {
    console.log('Saved template:', template);
    // Here you would save the custom template to the backend
    setShowEditor(false);
  };

  return (
    <div className="space-y-6">
      {/* Quick Template Selection */}
      <div className="bg-primary p-6 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-medium text-primary">Choose Receipt Template</h2>
            <p className="text-secondary mt-1">Select a template for your receipts or create your own custom design.</p>
          </div>
          <button
            onClick={() => setShowEditor(true)}
            className="px-4 py-2 bg-gradient-to-r from-accent to-purple-600 text-white rounded-lg font-medium transition-all hover:shadow-lg hover:scale-105 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Design Your Own
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {receiptTemplates.slice(0, 4).map((template) => (
            <div
              key={template.id}
              onClick={() => {
                setSelectedTemplate(template.id);
                handleTemplateSubmit();
              }}
              className={`cursor-pointer border-2 rounded-xl p-3 transition-all hover:shadow-lg ${
                selectedTemplate === template.id
                  ? 'border-accent bg-accent/10 shadow-md'
                  : 'border-gray-200 hover:border-accent hover:shadow-md'
              }`}
            >
              <div className="relative">
                <div className="w-full h-24 mb-3 bg-secondary rounded-lg flex items-center justify-center overflow-hidden">
                  <ReceiptTemplatePreview templateId={template.id} />
                </div>
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="text-center">
                <span className="text-2xl mb-2 block">{template.thumbnail}</span>
                <h3 className="font-semibold text-primary">{template.name}</h3>
                <p className="text-xs text-secondary mt-1">{template.category}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-sm text-accent hover:text-accent/80 flex items-center gap-1"
          >
            {showAdvanced ? 'Hide' : 'Show'} more options
            <svg 
              className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Advanced Options */}
      {showAdvanced && (
        <div className="bg-primary p-6 rounded-lg shadow-sm animate-fadeIn">
          <h2 className="text-lg font-medium text-primary mb-4">Advanced Customization</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Color Scheme */}
            <div className="bg-secondary p-4 rounded-lg">
              <h3 className="text-md font-medium text-primary mb-3">Color Scheme</h3>
              <div className="space-y-3">
                <div>
                  <label htmlFor="primaryColor" className="block text-sm font-medium text-secondary mb-1">Primary Color</label>
                  <div className="flex gap-2">
                    <input
                      id="primaryColor"
                      type="color"
                      value={customColors.primary}
                      onChange={(e) => setCustomColors({...customColors, primary: e.target.value})}
                      className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
                      title="Primary Color"
                    />
                    <input
                      type="text"
                      value={customColors.primary}
                      onChange={(e) => setCustomColors({...customColors, primary: e.target.value})}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="secondaryColor" className="block text-sm font-medium text-secondary mb-1">Secondary Color</label>
                  <div className="flex gap-2">
                    <input
                      id="secondaryColor"
                      type="color"
                      value={customColors.secondary}
                      onChange={(e) => setCustomColors({...customColors, secondary: e.target.value})}
                      className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
                      title="Secondary Color"
                    />
                    <input
                      type="text"
                      value={customColors.secondary}
                      onChange={(e) => setCustomColors({...customColors, secondary: e.target.value})}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="accentColor" className="block text-sm font-medium text-secondary mb-1">Accent Color</label>
                  <div className="flex gap-2">
                    <input
                      id="accentColor"
                      type="color"
                      value={customColors.accent}
                      onChange={(e) => setCustomColors({...customColors, accent: e.target.value})}
                      className="w-customColors, accent12 h-10 rounded border border-gray-300 cursor-pointer"
                      title="Accent Color"
                    />
                    <input
                      type="text"
                      value={customColors.accent}
                      onChange={(e) => setCustomColors({...customColors, accent: e.target.value})}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="bg-secondary p-4 rounded-lg">
              <h3 className="text-md font-medium text-primary mb-3">Typography</h3>
              <div>
                <label htmlFor="fontFamily" className="block text-sm font-medium text-secondary mb-1">Font Family</label>
                <select
                  id="fontFamily"
                  value={customFont}
                  onChange={(e) => setCustomFont(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  title="Font Family"
                >
                  {fonts.map((font) => (
                    <option key={font.id} value={font.id} style={{ fontFamily: font.family }}>
                      {font.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-medium text-secondary mb-2">Preview</h4>
                <div
                  className="p-4 bg-primary rounded border"
                  style={{ fontFamily: fonts.find(f => f.id === customFont)?.family }}
                >
                  <p className="text-sm">Sample receipt text</p>
                  <p className="text-xs text-secondary mt-1">₦1,250.00</p>
                  <p className="text-lg font-bold mt-1">Total: ₦1,250.00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Layout Options */}
          <div className="mt-6 bg-secondary p-4 rounded-lg">
            <h3 className="text-md font-medium text-primary mb-3">Layout Options</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center p-3 bg-primary rounded-lg">
                <input
                  type="checkbox"
                  id="showLogo"
                  checked={layoutOptions.showLogo}
                  onChange={(e) => setLayoutOptions({...layoutOptions, showLogo: e.target.checked})}
                  className="h-5 w-5 text-accent focus:ring-accent border-gray-300 rounded"
                />
                <label htmlFor="showLogo" className="ml-3 text-sm text-primary flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Show business logo
                </label>
              </div>
              <div className="flex items-center p-3 bg-primary rounded-lg">
                <input
                  type="checkbox"
                  id="showQr"
                  checked={layoutOptions.showQr}
                  onChange={(e) => setLayoutOptions({...layoutOptions, showQr: e.target.checked})}
                  className="h-5 w-5 text-accent focus:ring-accent border-gray-300 rounded"
                />
                <label htmlFor="showQr" className="ml-3 text-sm text-primary flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  Include QR code
                </label>
              </div>
              <div className="flex items-center p-3 bg-primary rounded-lg">
                <input
                  type="checkbox"
                  id="compactMode"
                  checked={layoutOptions.compactMode}
                  onChange={(e) => setLayoutOptions({...layoutOptions, compactMode: e.target.checked})}
                  className="h-5 w-5 text-accent focus:ring-accent border-gray-300 rounded"
                />
                <label htmlFor="compactMode" className="ml-3 text-sm text-primary flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h12" />
                  </svg>
                  Compact layout
                </label>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleCustomizationsSubmit}
              disabled={saving}
              className="px-6 py-3 rounded-lg font-medium transition-colors duration-200 bg-accent text-white focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/90"
            >
              {saving ? 'Saving...' : 'Save Customizations'}
            </button>
          </div>
        </div>
      )}

      {/* All Templates Gallery */}
      <div className="bg-primary p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium text-primary mb-4">All Templates</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {receiptTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => {
                setSelectedTemplate(template.id);
                handleTemplateSubmit();
              }}
              className={`cursor-pointer border-2 rounded-xl p-3 transition-all hover:shadow-lg ${
                selectedTemplate === template.id
                  ? 'border-accent bg-accent/10 shadow-md'
                  : 'border-gray-200 hover:border-accent'
              }`}
            >
              <div className="text-center">
                <span className="text-3xl mb-2 block">{template.thumbnail}</span>
                <h3 className="font-semibold text-primary text-sm">{template.name}</h3>
                <p className="text-xs text-secondary mt-1">{template.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Template Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-primary w-[95vw] h-[90vh] rounded-xl overflow-hidden flex flex-col">
            {/* Editor Header */}
            <div className="h-14 bg-gradient-to-r from-purple-600 to-accent flex items-center justify-between px-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowEditor(false)}
                  className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <h2 className="text-white font-semibold text-lg">Template Editor</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/80 text-sm">Canva-like Receipt Designer</span>
              </div>
            </div>
            
            {/* Editor Content */}
            <div className="flex-1 overflow-hidden">
              <TemplateEditor 
                initialTemplate={selectedTemplate} 
                onSave={handleSaveTemplate}
              />
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {success}
        </div>
      )}
    </div>
  );
}
