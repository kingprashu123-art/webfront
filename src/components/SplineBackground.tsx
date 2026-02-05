import { useEffect } from 'react';
import WhatsAppCTA from './WhatsAppCTA';

/**
 * SPLINE BACKGROUND - Premium 3D Animated Scene
 * 
 * Uses official Spline Web Component for reliable rendering
 * Works with React, Vite, and any framework
 * 
 * Features:
 * - Full-screen fixed background layer with Spline 3D scene
 * - Positioned behind all content with z-index layering
 * - Responsive viewport coverage on all screen sizes
 * - Interactive mouse tracking enabled
 * - WhatsApp floating CTA button with premium UI
 */

// Declare the custom element for TypeScript so JSX accepts <spline-viewer />
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': any;
    }
  }
}

export default function SplineBackground() {
  useEffect(() => {
    // Ensure Spline web component script is loaded
    const scriptId = 'spline-viewer-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'module';
      script.src = 'https://unpkg.com/@splinetool/viewer/build/spline-viewer.js';
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div className="spline-bg fixed inset-0 w-screen h-screen z-0 pointer-events-auto">
      {/* Spline viewer - do NOT modify the URL */}
      <spline-viewer
        url="https://prod.spline.design/DSn1h6TRJbzKhJbn/scene.splinecode"
        className="w-full h-full absolute top-0 left-0 pointer-events-auto"
      />

      {/* Premium WhatsApp CTA Button */}
      <WhatsAppCTA phoneNumber="91XXXXXXXXXX" position="bottom-right" />
    </div>
  );
}
