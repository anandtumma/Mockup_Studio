import { create } from 'zustand';

const useStore = create((set) => ({
  // T-Shirt Settings
  tshirtColor: '#ffffff',
  fabricType: 'cotton',

  // Design Settings
  designImage: null,
  designScale: 1,
  designRotation: 0,
  designFlipX: false,
  designFlipY: false,
  designOpacity: 1,
  designPosition: { x: 0, y: 0 },

  // Animation Settings
  currentAnimation: 'rotate360',
  isAnimating: false,

  // Background Settings
  backgroundColor: '#f0f0f0',
  backgroundType: 'solid', // 'solid' or '360'
  background360Image: null,

  // AI Generation
  aiPrompt: '',
  isGenerating: false,

  // Export Settings
  isExporting: false,

  // Actions
  setTshirtColor: (color) => set({ tshirtColor: color }),
  setFabricType: (type) => set({ fabricType: type }),

  setDesignImage: (image) => set({ designImage: image }),
  setDesignScale: (scale) => set({ designScale: scale }),
  setDesignRotation: (rotation) => set({ designRotation: rotation }),
  setDesignFlipX: (flip) => set({ designFlipX: flip }),
  setDesignFlipY: (flip) => set({ designFlipY: flip }),
  setDesignOpacity: (opacity) => set({ designOpacity: opacity }),
  setDesignPosition: (position) => set({ designPosition: position }),

  setCurrentAnimation: (animation) => set({ currentAnimation: animation }),
  setIsAnimating: (animating) => set({ isAnimating: animating }),

  setBackgroundColor: (color) => set({ backgroundColor: color }),
  setBackgroundType: (type) => set({ backgroundType: type }),
  setBackground360Image: (image) => set({ background360Image: image }),

  setAiPrompt: (prompt) => set({ aiPrompt: prompt }),
  setIsGenerating: (generating) => set({ isGenerating: generating }),

  setIsExporting: (exporting) => set({ isExporting: exporting }),

  resetDesign: () => set({
    designImage: null,
    designScale: 1,
    designRotation: 0,
    designFlipX: false,
    designFlipY: false,
    designOpacity: 1,
    designPosition: { x: 0, y: 0 }
  })
}));

export default useStore;