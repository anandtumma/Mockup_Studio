import html2canvas from 'html2canvas';

export const exportAsImage = async () => {
  try {
    const canvas = document.querySelector('canvas');
    if (!canvas) {
      alert('Canvas not found');
      return;
    }

    // Get the canvas image
    const dataURL = canvas.toDataURL('image/png');

    // Create download link
    const link = document.createElement('a');
    link.download = `tshirt-mockup-${Date.now()}.png`;
    link.href = dataURL;
    link.click();

    console.log('Image exported successfully');
  } catch (error) {
    console.error('Error exporting image:', error);
    alert('Failed to export image');
  }
};

export const exportAsVideo = async () => {
  try {
    const canvas = document.querySelector('canvas');
    if (!canvas) {
      alert('Canvas not found');
      return;
    }

    // Check if MediaRecorder is supported
    if (!MediaRecorder.isTypeSupported('video/webm')) {
      alert('Video recording is not supported in your browser');
      return;
    }

    alert('Starting video recording... The animation will be recorded for 5 seconds.');

    const stream = canvas.captureStream(30); // 30 FPS
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'video/webm',
      videoBitsPerSecond: 2500000
    });

    const chunks = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.download = `tshirt-mockup-${Date.now()}.webm`;
      link.href = url;
      link.click();

      URL.revokeObjectURL(url);
      alert('Video exported successfully!');
    };

    mediaRecorder.start();

    // Record for 5 seconds
    setTimeout(() => {
      mediaRecorder.stop();
    }, 5000);

  } catch (error) {
    console.error('Error exporting video:', error);
    alert('Failed to export video');
  }
};

// Alternative: Export as GIF (requires additional library)
export const exportAsGIF = async () => {
  alert('GIF export requires additional setup. Please install and configure gif.js library.');
  // Implementation would require gif.js or similar library
  // You can add it to package.json and implement here
};