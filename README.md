# 3D T-Shirt Mockup Generator

A professional 3D T-shirt mockup generator built with React, Three.js, and AI integration. Create stunning t-shirt designs with real-time 3D preview, animations, and AI-powered design generation.

![3D T-Shirt Mockup](https://img.shields.io/badge/React-18.2.0-blue) ![Three.js](https://img.shields.io/badge/Three.js-0.158.0-green) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)

## 🚀 Features

### Design Tools
- ✅ **Upload Custom Designs** - Upload any image to apply on the t-shirt
- ✅ **AI Design Generation** - Generate designs using Gemini AI or Stability AI
- ✅ **Design Adjustments**
  - Scale (0.1x - 3x)
  - Rotate (0° - 360°)
  - Flip horizontally and vertically
  - Opacity control (0% - 100%)
  - Position adjustment

### T-Shirt Customization
- ✅ **Color Picker** - Choose any color for your t-shirt
- ✅ **Fabric Types** - Cotton, Polyester, Blend, Silk
- ✅ **Background Options**
  - Solid color backgrounds
  - 360° HDR environment backgrounds
  - Custom background image upload

### Animations
- ✅ **360° Rotation** - Smooth rotating animation
- ✅ **Walking Animation** - Simulated walking motion
- ✅ **Floating Animation** - Floating effect with rotation
- ✅ **Bounce Animation** - Bouncing motion effect

### Export Options
- ✅ **Export as Image** - Download high-quality PNG mockups
- ✅ **Export as Video** - Record 5-second animation videos (WebM format)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or extract the project**
```bash
cd 3d-tshirt-mockup
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

4. **Add your API keys in `.env` file**
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_STABILITY_API_KEY=your_stability_api_key_here (optional)
```

5. **Start the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to `http://localhost:3000`

## 🔑 Getting API Keys

### Gemini API Key (Free)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy and paste into `.env` file

### Stability AI API Key (Optional, for better image generation)
1. Visit [Stability AI Platform](https://platform.stability.ai/)
2. Sign up for an account
3. Navigate to API Keys section
4. Generate a new API key
5. Copy and paste into `.env` file

## 🎮 Usage

### 1. Design Tab
- **Upload Design**: Click "Choose File" to upload your design image
- **AI Generate**: Enter a description and click "Generate with AI"
- **Adjust Scale**: Use the slider to resize your design
- **Rotate**: Use the rotation slider to rotate your design
- **Flip**: Toggle flip X or flip Y buttons
- **Opacity**: Adjust transparency of your design
- **Reset**: Clear all design settings

### 2. T-Shirt Tab
- **T-Shirt Color**: Click the color box to open color picker
- **Fabric Type**: Select from dropdown menu
- **Background Type**: Choose between Solid Color or 360° HDR
- **Background Color**: Set solid background color
- **360° Background**: Upload HDR or panoramic image

### 3. Animation Tab
- **Select Animation**: Choose from 4 animation presets
- **Start/Stop**: Control animation playback
- **Export Image**: Download current view as PNG
- **Export Video**: Record 5-second animation video

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Three.js** - 3D Graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Google Generative AI** - AI design generation
- **html2canvas** - Screenshot functionality

## 📁 Project Structure

```
3d-tshirt-mockup/
├── src/
│   ├── components/
│   │   ├── Scene.jsx           # Main 3D scene container
│   │   └── ControlPanel.jsx    # Left sidebar controls
│   ├── models/
│   │   └── TShirtModel.jsx     # 3D T-shirt model
│   ├── utils/
│   │   ├── aiGenerator.js      # AI design generation
│   │   └── exportUtils.js      # Export functionality
│   ├── store.js                # Zustand state management
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── package.json                # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
└── .env                       # Environment variables
```

## 🎨 Customization

### Adding Custom T-Shirt Models
Replace the geometry in `src/models/TShirtModel.jsx` with your own GLTF model:

```jsx
import { useGLTF } from '@react-three/drei';

const TShirtModel = () => {
  const { scene } = useGLTF('/path/to/your/model.gltf');
  return <primitive object={scene} />;
};
```

### Adding More Animations
Add new animations in `src/models/TShirtModel.jsx`:

```jsx
case 'customAnimation':
  meshRef.current.rotation.x += delta * 0.5;
  // Your custom animation logic
  break;
```

### Styling
Modify `tailwind.config.js` and `src/index.css` for custom themes.

## 🚀 Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder, ready for deployment.

## 📝 Features Coming Soon

- [ ] Multiple t-shirt views (front, back, side)
- [ ] GLTF model import support
- [ ] More fabric textures
- [ ] Design templates library
- [ ] Social media sharing
- [ ] Batch export functionality
- [ ] Advanced lighting controls

## 🐛 Known Issues

- AI design generation requires API setup
- Video export only works in Chrome/Edge (MediaRecorder API)
- Large designs may affect performance

## 💡 Tips

1. Use high-resolution images (1024x1024 or higher) for best quality
2. PNG images with transparency work best for designs
3. Keep designs centered for optimal placement
4. Use HDR images for realistic 360° backgrounds
5. Enable hardware acceleration in browser for smooth animations

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Three.js team for the amazing 3D library
- Pmndrs team for react-three-fiber and drei
- Google for Gemini AI API
- Stability AI for image generation capabilities

## 📧 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ using React & Three.js**

Happy designing! 🎨