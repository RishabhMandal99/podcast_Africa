import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  MoreVertical, 
  Heart, 
  Share, 
  Download,
  SkipBack,
  SkipForward,
  Play,
  Pause,
  Repeat,
  Shuffle,
  Volume2
} from 'lucide-react';
import { Slider } from './ui/slider';

interface FullPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  track: any;
  isPlaying: boolean;
  onPlayPause: () => void;
}

export function FullPlayer({ isOpen, onClose, track, isPlaying, onPlayPause }: FullPlayerProps) {
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [currentTime, setCurrentTime] = useState("2:34");
  const [totalTime, setTotalTime] = useState("32:45");
  const [speed, setSpeed] = useState(1.0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const speeds = [0.8, 1.0, 1.2, 1.5, 2.0];
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 bg-gradient-to-br from-orange-400 via-red-500 to-pink-600 z-50"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-40 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative h-full flex flex-col text-white">
            {/* Header */}
            <div className="flex items-center justify-between p-4 pt-16">
              <button onClick={onClose} className="p-2">
                <ChevronDown className="w-6 h-6" />
              </button>
              <div className="text-center">
                <p className="text-sm opacity-90">Playing from</p>
                <p className="font-medium">Featured Africa</p>
              </div>
              <button className="p-2">
                <MoreVertical className="w-6 h-6" />
              </button>
            </div>

            {/* Album Art */}
            <div className="flex-1 flex items-center justify-center px-8">
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-80 h-80 bg-white/20 backdrop-blur-sm rounded-3xl shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-4 bg-gradient-to-br from-orange-300 to-red-400 rounded-2xl flex items-center justify-center">
                  <span className="text-6xl font-bold text-white/80">PA</span>
                </div>
                
                {/* Vinyl effect */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-black/20 rounded-full"></div>
                </div>
              </motion.div>
            </div>

            {/* Track Info */}
            <div className="px-8 pb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold mb-1">{track?.title || "Stories from Lagos"}</h1>
                  <p className="text-lg opacity-90">{track?.creator || "Adewale Johnson"}</p>
                  <p className="text-sm opacity-70 mt-1">Episode 24 • Season 2</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => setLiked(!liked)}
                    className="p-2"
                  >
                    <Heart className={`w-6 h-6 ${liked ? 'fill-white' : ''}`} />
                  </button>
                  <button className="p-2">
                    <Share className="w-6 h-6" />
                  </button>
                  <button className="p-2">
                    <Download className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="px-8 pb-6">
              <Slider
                value={[progress]}
                onValueChange={(value) => setProgress(value[0])}
                max={100}
                step={1}
                className="w-full mb-2"
              />
              <div className="flex justify-between text-sm opacity-70">
                <span>{currentTime}</span>
                <span>{totalTime}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="px-8 pb-8">
              <div className="flex items-center justify-center space-x-6 mb-6">
                <button className="p-3">
                  <Shuffle className="w-6 h-6" />
                </button>
                
                <button className="p-3">
                  <SkipBack className="w-8 h-8" />
                </button>
                
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={onPlayPause}
                  className="bg-white/20 backdrop-blur-sm rounded-full p-4 shadow-lg"
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10" />
                  ) : (
                    <Play className="w-10 h-10 ml-1" />
                  )}
                </motion.button>
                
                <button className="p-3">
                  <SkipForward className="w-8 h-8" />
                </button>
                
                <button className="p-3">
                  <Repeat className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-5 h-5" />
                  <div className="w-20">
                    <Slider
                      value={[75]}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    const nextIndex = (speeds.indexOf(speed) + 1) % speeds.length;
                    setSpeed(speeds[nextIndex]);
                  }}
                  className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium"
                >
                  {speed}×
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}