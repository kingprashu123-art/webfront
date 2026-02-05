import React from "react";
import Navbar from "../components/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full" style={{ minHeight: '100vh', overflow: 'visible' }}>
      {/* UI Overlay: non-blocking layer placed above the fixed Spline background */}
      <div className="ui-overlay relative z-10 w-full bg-transparent" style={{ position: 'relative' }}>
        <Navbar />
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
}
