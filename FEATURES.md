# Features Documentation

## Complete Feature List

### 1. Design Upload & Management

#### Upload Custom Design
- Supports: JPG, PNG, GIF, WebP
- Recommended: 1024x1024 or higher
- Transparent PNG works best
- Drag & drop support

#### Design Adjustments
- **Scale**: 0.1x to 3x scaling
- **Rotation**: 0° to 360° rotation
- **Flip**: Horizontal (X) and Vertical (Y) flip
- **Opacity**: 0% to 100% transparency
- **Position**: Drag to reposition (coming soon)

### 2. AI Design Generation

#### Gemini AI Integration
- Text-to-image prompt enhancement
- Natural language design descriptions
- Optimized prompts for better results

#### Stability AI Integration (Optional)
- Direct image generation
- High-quality outputs
- Multiple style options

#### Usage
```
1. Enter description: "A cool dragon breathing fire"
2. Click "Generate with AI"
3. Wait 5-10 seconds
4. Design appears on t-shirt
```

### 3. T-Shirt Customization

#### Color Selection
- Full color picker with HEX values
- Recent colors history
- Common presets
- Real-time preview

#### Fabric Types
1. **Cotton** - Classic matte finish
2. **Polyester** - Smooth, shiny appearance
3. **Cotton Blend** - Mixed texture
4. **Silk** - Premium glossy look

*Note: Visual differences are subtle in current version*

### 4. Background Options

#### Solid Color Background
- Any color selection
- HEX color input
- Smooth color transitions
- Studio-quality appearance

#### 360° HDR Background
- Upload panoramic images
- HDR image support
- Realistic environment lighting
- Professional studio setups
- Outdoor scenes

**Recommended 360° image sources:**
- polyhaven.com (free HDRs)
- hdrihaven.com
- Your own panoramic photos

### 5. Animation System

#### Available Animations

**1. 360° Rotation**
- Smooth continuous rotation
- Complete product view
- Perfect for showcases
- Speed: Customizable

**2. Walking Animation**
- Simulated walking motion
- Bouncing effect
- Slight rotation
- Realistic movement

**3. Floating Animation**
- Weightless hovering
- Slow rotation
- Smooth up/down motion
- Dreamy effect

**4. Bounce Animation**
- Spring-like bouncing
- Energetic feel
- Vertical motion
- Attention-grabbing

#### Animation Controls
- Start/Stop button
- Switch between animations
- Real-time preview
- Smooth transitions

### 6. Export Options

#### Image Export (PNG)
- High resolution
- Transparent background option
- Current view capture
- Instant download
- Perfect for mockups

**Use cases:**
- Product listings
- Social media posts
- Marketing materials
- Portfolio

#### Video Export (WebM)
- 5-second recording
- 30 FPS
- Animation capture
- Smooth playback

**Use cases:**
- Instagram stories
- Product demos
- Animated ads
- Website headers

**Browser Support:**
- ✅ Chrome
- ✅ Edge
- ✅ Opera
- ⚠️ Firefox (limited)
- ❌ Safari (not supported)

### 7. 3D Controls

#### Mouse Controls
- **Left Click + Drag**: Rotate view
- **Right Click + Drag**: Pan camera
- **Scroll Wheel**: Zoom in/out

#### Touch Controls (Mobile)
- **One Finger**: Rotate
- **Two Fingers**: Pinch to zoom
- **Two Finger Drag**: Pan

### 8. User Interface

#### Control Panel (Left Sidebar)
- Tabbed interface
- Organized sections
- Real-time previews
- Color pickers
- Slider controls

#### Tabs
1. **Design** - Upload, AI, adjustments
2. **T-Shirt** - Colors, fabrics, background
3. **Animation** - Animations, export

### 9. State Management

#### Persistent State
- Design settings saved
- Color selections remembered
- Last used animation
- Session persistence

#### Reset Functionality
- Clear design
- Reset to defaults
- Quick restart

### 10. Performance Features

#### Optimization
- WebGL rendering
- 60 FPS target
- Efficient texture loading
- Minimal re-renders

#### Loading States
- Skeleton screens
- Progress indicators
- Smooth transitions

## Advanced Features (Customization)

### Custom T-Shirt Models
Replace built-in model with your GLTF:

```jsx
import { useGLTF } from '@react-three/drei';

const { scene } = useGLTF('/models/custom-tshirt.gltf');
return <primitive object={scene} />;
```

### Custom Animations
Add your own animations:

```jsx
case 'myAnimation':
  meshRef.current.position.x = Math.sin(time) * 2;
  meshRef.current.rotation.z = Math.cos(time);
  break;
```

### Custom Lighting
Adjust lighting in Scene.jsx:

```jsx
<directionalLight 
  position={[10, 10, 10]} 
  intensity={2} 
  color="#ffffff"
/>
```

## Keyboard Shortcuts (Coming Soon)

- `Ctrl + U` - Upload design
- `Ctrl + E` - Export image
- `Space` - Start/Stop animation
- `R` - Reset design
- `1-4` - Switch animations

## Mobile Responsive

- Touch gestures supported
- Responsive control panel
- Mobile-optimized UI
- Portrait/landscape modes

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Edge | ✅ Full | Recommended |
| Firefox | ⚠️ Partial | Video export limited |
| Safari | ⚠️ Partial | iOS limitations |
| Opera | ✅ Full | Works great |

## Tips for Best Results

1. **Images**: Use high-res (1024x1024+)
2. **Format**: PNG with transparency
3. **Lighting**: Use HDR backgrounds
4. **Performance**: Close other tabs
5. **Export**: Use Chrome for video export

## Troubleshooting

### Design not appearing?
- Check file format (JPG/PNG)
- Try smaller file size
- Refresh page

### Animation laggy?
- Close other applications
- Enable hardware acceleration
- Reduce browser zoom

### Export not working?
- Try different browser
- Check browser permissions
- Update browser

### AI generation fails?
- Verify API key in .env
- Check internet connection
- Try simpler prompts