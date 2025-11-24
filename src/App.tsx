import React from 'react';
import { Desktop } from './components/os/Desktop';
import { Taskbar } from './components/os/Taskbar';
import { WindowManager } from './components/os/WindowManager';
import { StartMenu } from './components/os/StartMenu';

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-black text-white relative select-none">
      {/* Wallpaper Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 pointer-events-none"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2070&auto=format&fit=crop)' }} // Placeholder dark mountain wallpaper
      />

      {/* OS Layers */}
      <div className="relative z-10 h-full flex flex-col">
        <Desktop />
        <Taskbar />
      </div>

      {/* Window Manager Layer (Overlays Desktop but under Taskbar usually, or handled via z-index) */}
      <WindowManager />

      {/* Start Menu Layer */}
      <StartMenu />
    </div>
  );
}

export default App;
