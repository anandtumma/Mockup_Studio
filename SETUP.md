# Quick Setup Guide

## Step-by-Step Instructions

### 1. Install Node.js
If you don't have Node.js installed:
- Visit https://nodejs.org/
- Download and install the LTS version
- Verify installation: `node --version`

### 2. Extract Project
Extract the downloaded ZIP file to your desired location

### 3. Open Terminal/Command Prompt
Navigate to project directory:
```bash
cd 3d-tshirt-mockup
```

### 4. Install Dependencies
Run one of these commands:
```bash
npm install
# or
yarn install
```

This will take 2-3 minutes depending on your internet speed.

### 5. Configure API Keys (Optional but Recommended)

#### For AI Design Generation:
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Get Gemini API Key:
   - Go to https://makersuite.google.com/app/apikey
   - Sign in with Google
   - Create API Key
   - Copy the key

3. Edit `.env` file and add your key:
   ```
   VITE_GEMINI_API_KEY=paste_your_key_here
   ```

### 6. Start Development Server
```bash
npm run dev
```

### 7. Open Browser
The app will automatically open at:
```
http://localhost:3000
```

## Common Issues

### Issue: "npm not found"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use
**Solution**: Kill the process or change port in vite.config.js

### Issue: Dependencies installation fails
**Solution**: 
```bash
npm cache clean --force
npm install
```

### Issue: AI generation not working
**Solution**: Make sure you've added VITE_GEMINI_API_KEY in .env file

## Building for Production

```bash
npm run build
```

Output will be in `dist/` folder.

## Deployment

You can deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Push to gh-pages branch
- **Any static hosting**: Upload `dist` folder

## Need Help?

Check README.md for detailed documentation.