import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Search, BookOpen, Upload, User, Play, Pause, SkipBack, SkipForward } from 'lucide-react';

interface MainNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isPlaying: boolean;
  onPlayPause: () => void;
  currentTrack: any;
  onExpandPlayer: () => void;
}

export function MainNavigation({ 
  activeTab, 
  onTabChange, 
  isPlaying, 
  onPlayPause, 
  currentTrack,
  onExpandPlayer 
}: MainNavigationProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'explore', icon: Search, label: 'Explore' },
    { id: 'library', icon: BookOpen, label: 'Library' },
    { id: 'upload', icon: Upload, label: 'Upload' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white">
      {/* Mini Player */}
      <AnimatePresence>
        {currentTrack && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="bg-white border-t border-gray-200 px-4 py-3"
            onClick={onExpandPlayer}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PA</span>
              </div>
              
              <div className="flex-1">
                <p className="font-medium text-sm truncate">{currentTrack.title}</p>
                <p className="text-gray-500 text-xs truncate">{currentTrack.creator}</p>
              </div>

              <div className="flex items-center space-x-2">
                <button className="p-2">
                  <SkipBack className="w-5 h-5 text-gray-600" />
                </button>
                <button 
                  className="p-2 bg-orange-500 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlayPause();
                  }}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white ml-0.5" />
                  )}
                </button>
                <button className="p-2">
                  <SkipForward className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Bar */}
      <div className="flex bg-white border-t border-gray-200 pb-safe">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              className="flex-1 flex flex-col items-center justify-center py-2 relative"
              onClick={() => onTabChange(tab.id)}
            >
              <div className="relative">
                <Icon 
                  className={`w-6 h-6 ${isActive ? 'text-orange-500' : 'text-gray-400'}`}
                />
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full"
                  />
                )}
              </div>
              <span className={`text-xs mt-1 ${isActive ? 'text-orange-500' : 'text-gray-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}