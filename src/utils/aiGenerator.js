import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY';
const genAI = new GoogleGenerativeAI(API_KEY);

export const generateAIDesign = async (prompt) => {
  try {
    // Note: As of now, Gemini doesn't support image generation
    // This is a placeholder for when it becomes available
    // For now, we'll use a workaround with text-to-image services

    // You can integrate with:
    // 1. Stability AI (Stable Diffusion)
    // 2. DALL-E API
    // 3. Midjourney API
    // 4. Or use Gemini to enhance prompts for other services

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Enhance the prompt using Gemini
    const enhancedPromptResult = await model.generateContent(
      `Create a detailed, professional prompt for generating a t-shirt design based on this description: "${prompt}". 
       The prompt should be optimized for image generation AI and include artistic style, colors, and composition details. 
       Keep it concise (max 100 words).`
    );

    const enhancedPrompt = enhancedPromptResult.response.text();

    console.log('Enhanced Prompt:', enhancedPrompt);

    // For demonstration, return a placeholder
    // In production, integrate with an actual image generation API
    alert(\`Enhanced prompt created: \${enhancedPrompt}\n\nPlease integrate with an image generation API (Stability AI, DALL-E, etc.) to generate actual images.\`);

    // Return null or integrate with actual image generation service
    return null;

  } catch (error) {
    console.error('Error generating AI design:', error);
    throw error;
  }
};

// Alternative: Direct integration with Stability AI (Stable Diffusion)
export const generateWithStabilityAI = async (prompt) => {
  const STABILITY_API_KEY = import.meta.env.VITE_STABILITY_API_KEY;

  if (!STABILITY_API_KEY) {
    throw new Error('Stability AI API key not found');
  }

  const response = await fetch(
    'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': \`Bearer \${STABILITY_API_KEY}\`,
      },
      body: JSON.stringify({
        text_prompts: [
          {
            text: prompt,
            weight: 1
          }
        ],
        cfg_scale: 7,
        height: 1024,
        width: 1024,
        steps: 30,
        samples: 1,
      }),
    }
  );

  if (!response.ok) {
    throw new Error('Failed to generate image');
  }

  const data = await response.json();
  const imageBase64 = data.artifacts[0].base64;

  return \`data:image/png;base64,\${imageBase64}\`;
};