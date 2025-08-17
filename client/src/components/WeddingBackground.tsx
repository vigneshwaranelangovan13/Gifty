import React from 'react';

export function WeddingBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="romantic-background min-h-screen">
      {/* Floating petals */}
      <div className="floating-petals" />
      
      {/* Main content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Additional floating elements */}
      <div className="fixed top-1/4 left-1/4 w-4 h-4 bg-pink-300 rounded-full opacity-30 animate-pulse" />
      <div className="fixed top-3/4 right-1/4 w-3 h-3 bg-pink-400 rounded-full opacity-40 animate-bounce" />
      <div className="fixed top-1/2 left-1/3 w-2 h-2 bg-pink-200 rounded-full opacity-50 animate-ping" />
    </div>
  );
}