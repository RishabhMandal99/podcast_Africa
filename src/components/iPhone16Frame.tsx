import React from 'react';

interface IPhone16FrameProps {
  children: React.ReactNode;
}

export function IPhone16Frame({ children }: IPhone16FrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
      {/* iPhone 16 Frame */}
      <div className="relative">
        {/* Phone Body */}
        <div 
          className="relative bg-black rounded-[3rem] p-2 shadow-2xl"
          style={{ width: '393px', height: '852px' }}
        >
          {/* Screen */}
          <div className="relative bg-white rounded-[2.5rem] overflow-hidden h-full">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-black rounded-b-2xl z-50"
                 style={{ width: '126px', height: '30px' }}>
              {/* Camera */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-800 rounded-full"></div>
            </div>
            
            {/* Status Bar */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-transparent z-40 flex justify-between items-center px-6 pt-3">
              <span className="text-sm font-semibold">9:41</span>
              <div className="flex items-center space-x-1">
                <div className="w-4 h-2 border border-black rounded-sm">
                  <div className="w-3 h-1 bg-black rounded-sm m-0.5"></div>
                </div>
              </div>
            </div>

            {/* App Content */}
            <div className="h-full pt-12">
              {children}
            </div>

            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-black rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </div>
  );
}