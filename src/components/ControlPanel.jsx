import React, { useState } from 'react';
import { SketchPicker } from 'react-color';
import { 
  FaUpload, 
  FaExpand, 
  FaRedo, 
  FaExchangeAlt, 
  FaEye,
  FaPalette,
  FaPlay,
  FaStop,
  FaMagic,
  FaDownload,
  FaImage,
  FaVideo
} from 'react-icons/fa';
import useStore from '../store';
import { generateAIDesign } from '../utils/aiGenerator';
import { exportAsImage, exportAsVideo } from '../utils/exportUtils';

const ControlPanel = () => {
  const {
    tshirtColor,
    fabricType,
    designScale,
    designRotation,
    designFlipX,
    designFlipY,
    designOpacity,
    currentAnimation,
    isAnimating,
    backgroundColor,
    backgroundType,
    aiPrompt,
    isGenerating,
    setTshirtColor,
    setFabricType,
    setDesignImage,
    setDesignScale,
    setDesignRotation,
    setDesignFlipX,
    setDesignFlipY,
    setDesignOpacity,
    setCurrentAnimation,
    setIsAnimating,
    setBackgroundColor,
    setBackgroundType,
    setBackground360Image,
    setAiPrompt,
    setIsGenerating,
    resetDesign
  } = useStore();

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showBgColorPicker, setShowBgColorPicker] = useState(false);
  const [activeTab, setActiveTab] = useState('design');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setDesignImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handle360BackgroundUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBackground360Image(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;

    setIsGenerating(true);
    try {
      const imageUrl = await generateAIDesign(aiPrompt);
      setDesignImage(imageUrl);
    } catch (error) {
      console.error('AI generation failed:', error);
      alert('AI generation failed. Please check your API key.');
    }
    setIsGenerating(false);
  };

  const animations = [
    { id: 'rotate360', name: '360° Rotation' },
    { id: 'walking', name: 'Walking' },
    { id: 'floating', name: 'Floating' },
    { id: 'bounce', name: 'Bounce' }
  ];

  const fabricTypes = [
    { id: 'cotton', name: 'Cotton' },
    { id: 'polyester', name: 'Polyester' },
    { id: 'blend', name: 'Cotton Blend' },
    { id: 'silk', name: 'Silk' }
  ];

  return (
    <div className="w-80 h-full bg-gray-900 text-white overflow-y-auto p-6">
      <h1 className="text-2xl font-bold mb-6">3D T-Shirt Studio</h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-700">
        <button
          className={`px-4 py-2 ${activeTab === 'design' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-400'}`}
          onClick={() => setActiveTab('design')}
        >
          Design
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'tshirt' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-400'}`}
          onClick={() => setActiveTab('tshirt')}
        >
          T-Shirt
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'animation' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-400'}`}
          onClick={() => setActiveTab('animation')}
        >
          Animation
        </button>
      </div>

      {/* Design Tab */}
      {activeTab === 'design' && (
        <div className="space-y-6">
          {/* Upload Design */}
          <div>
            <label className="block text-sm font-medium mb-2">Upload Design</label>
            <label className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition">
              <FaUpload />
              <span>Choose File</span>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* AI Generation */}
          <div>
            <label className="block text-sm font-medium mb-2">
              <FaMagic className="inline mr-2" />
              AI Design Generator
            </label>
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Describe your design..."
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded mb-2"
            />
            <button
              onClick={handleAIGenerate}
              disabled={isGenerating}
              className="w-full px-4 py-2 bg-purple-600 rounded hover:bg-purple-700 transition disabled:opacity-50"
            >
              {isGenerating ? 'Generating...' : 'Generate with AI'}
            </button>
            <p className="text-xs text-gray-400 mt-1">
              Add your Gemini API key in .env file
            </p>
          </div>

          {/* Scale */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <FaExpand />
              Scale: {designScale.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={designScale}
              onChange={(e) => setDesignScale(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Rotation */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <FaRedo />
              Rotation: {designRotation}°
            </label>
            <input
              type="range"
              min="0"
              max="360"
              step="1"
              value={designRotation}
              onChange={(e) => setDesignRotation(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Flip */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <FaExchangeAlt />
              Flip
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setDesignFlipX(!designFlipX)}
                className={`flex-1 px-4 py-2 rounded transition ${designFlipX ? 'bg-blue-600' : 'bg-gray-700'}`}
              >
                Flip X
              </button>
              <button
                onClick={() => setDesignFlipY(!designFlipY)}
                className={`flex-1 px-4 py-2 rounded transition ${designFlipY ? 'bg-blue-600' : 'bg-gray-700'}`}
              >
                Flip Y
              </button>
            </div>
          </div>

          {/* Opacity */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <FaEye />
              Opacity: {Math.round(designOpacity * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={designOpacity}
              onChange={(e) => setDesignOpacity(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Reset */}
          <button
            onClick={resetDesign}
            className="w-full px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
          >
            Reset Design
          </button>
        </div>
      )}

      {/* T-Shirt Tab */}
      {activeTab === 'tshirt' && (
        <div className="space-y-6">
          {/* T-Shirt Color */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <FaPalette />
              T-Shirt Color
            </label>
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="w-full px-4 py-2 bg-gray-800 rounded flex items-center gap-2"
              >
                <div 
                  className="w-6 h-6 rounded border-2 border-white"
                  style={{ backgroundColor: tshirtColor }}
                />
                <span>{tshirtColor}</span>
              </button>
              {showColorPicker && (
                <div className="absolute z-10 mt-2">
                  <div 
                    className="fixed inset-0" 
                    onClick={() => setShowColorPicker(false)}
                  />
                  <SketchPicker
                    color={tshirtColor}
                    onChange={(color) => setTshirtColor(color.hex)}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Fabric Type */}
          <div>
            <label className="block text-sm font-medium mb-2">Fabric Type</label>
            <select
              value={fabricType}
              onChange={(e) => setFabricType(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded"
            >
              {fabricTypes.map(fabric => (
                <option key={fabric.id} value={fabric.id}>
                  {fabric.name}
                </option>
              ))}
            </select>
          </div>

          {/* Background Color */}
          <div>
            <label className="block text-sm font-medium mb-2">Background Type</label>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setBackgroundType('solid')}
                className={`flex-1 px-4 py-2 rounded transition ${backgroundType === 'solid' ? 'bg-blue-600' : 'bg-gray-700'}`}
              >
                Solid Color
              </button>
              <button
                onClick={() => setBackgroundType('360')}
                className={`flex-1 px-4 py-2 rounded transition ${backgroundType === '360' ? 'bg-blue-600' : 'bg-gray-700'}`}
              >
                360° HDR
              </button>
            </div>
          </div>

          {backgroundType === 'solid' && (
            <div>
              <label className="block text-sm font-medium mb-2">Background Color</label>
              <div className="relative">
                <button
                  onClick={() => setShowBgColorPicker(!showBgColorPicker)}
                  className="w-full px-4 py-2 bg-gray-800 rounded flex items-center gap-2"
                >
                  <div 
                    className="w-6 h-6 rounded border-2 border-white"
                    style={{ backgroundColor: backgroundColor }}
                  />
                  <span>{backgroundColor}</span>
                </button>
                {showBgColorPicker && (
                  <div className="absolute z-10 mt-2">
                    <div 
                      className="fixed inset-0" 
                      onClick={() => setShowBgColorPicker(false)}
                    />
                    <SketchPicker
                      color={backgroundColor}
                      onChange={(color) => setBackgroundColor(color.hex)}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {backgroundType === '360' && (
            <div>
              <label className="block text-sm font-medium mb-2">360° Background Image</label>
              <label className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition">
                <FaUpload />
                <span>Upload HDR/Image</span>
                <input 
                  type="file" 
                  accept="image/*,.hdr" 
                  onChange={handle360BackgroundUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>
      )}

      {/* Animation Tab */}
      {activeTab === 'animation' && (
        <div className="space-y-6">
          {/* Animation Controls */}
          <div>
            <label className="block text-sm font-medium mb-2">Select Animation</label>
            <div className="grid grid-cols-2 gap-2">
              {animations.map(anim => (
                <button
                  key={anim.id}
                  onClick={() => setCurrentAnimation(anim.id)}
                  className={`px-4 py-2 rounded transition ${
                    currentAnimation === anim.id ? 'bg-blue-600' : 'bg-gray-700'
                  }`}
                >
                  {anim.name}
                </button>
              ))}
            </div>
          </div>

          {/* Play/Stop Animation */}
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className={`w-full px-4 py-2 rounded flex items-center justify-center gap-2 transition ${
              isAnimating ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {isAnimating ? (
              <>
                <FaStop />
                Stop Animation
              </>
            ) : (
              <>
                <FaPlay />
                Start Animation
              </>
            )}
          </button>

          {/* Export Section */}
          <div className="pt-6 border-t border-gray-700">
            <label className="block text-sm font-medium mb-3">
              <FaDownload className="inline mr-2" />
              Export Mockup
            </label>
            <div className="space-y-2">
              <button
                onClick={() => exportAsImage()}
                className="w-full px-4 py-2 bg-purple-600 rounded hover:bg-purple-700 transition flex items-center justify-center gap-2"
              >
                <FaImage />
                Export as Image (PNG)
              </button>
              <button
                onClick={() => exportAsVideo()}
                className="w-full px-4 py-2 bg-purple-600 rounded hover:bg-purple-700 transition flex items-center justify-center gap-2"
              >
                <FaVideo />
                Export as Video (GIF)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;