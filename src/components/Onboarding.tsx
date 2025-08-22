import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Mic, Users, Globe, Play, Check } from 'lucide-react';
import { Button } from './ui/button';

interface OnboardingProps {
  onComplete: (preferences: { genres: string[] }) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState('splash');
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const slides = [
    {
      icon: Mic,
      title: "Discover African Voices",
      description: "Listen to authentic stories, news, and conversations from across Africa",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: Users,
      title: "Connect with Creators",
      description: "Follow your favorite African podcasters and discover new talents",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: Globe,
      title: "Share Your Story",
      description: "Create and upload your own podcasts to reach audiences across the continent",
      color: "from-blue-400 to-cyan-500"
    }
  ];

  const genres = [
    { id: 'news', name: 'News & Politics', emoji: '📰' },
    { id: 'business', name: 'Business', emoji: '💼' },
    { id: 'technology', name: 'Technology', emoji: '💻' },
    { id: 'culture', name: 'Culture', emoji: '🎭' },
    { id: 'music', name: 'Music', emoji: '🎵' },
    { id: 'sports', name: 'Sports', emoji: '⚽' },
    { id: 'education', name: 'Education', emoji: '📚' },
    { id: 'entertainment', name: 'Entertainment', emoji: '🎬' },
    { id: 'health', name: 'Health & Wellness', emoji: '🏥' },
    { id: 'religion', name: 'Religion & Spirituality', emoji: '🙏' },
    { id: 'history', name: 'History', emoji: '🏛️' },
    { id: 'comedy', name: 'Comedy', emoji: '😂' }
  ];

  useEffect(() => {
    if (currentStep === 'splash') {
      const timer = setTimeout(() => {
        setCurrentStep('slides');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const nextSlide = () => {
    if (slideIndex < slides.length - 1) {
      setSlideIndex(slideIndex + 1);
    } else {
      setCurrentStep('genres');
    }
  };

  const skip = () => {
    setCurrentStep('auth');
  };

  const toggleGenre = (genreId: string) => {
    setSelectedGenres(prev => 
      prev.includes(genreId) 
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
  };

  const completeGenreSelection = () => {
    setCurrentStep('auth');
  };

  const completeOnboarding = () => {
    onComplete({ genres: selectedGenres });
  };

  // Splash Screen
  if (currentStep === 'splash') {
    return (
      <div className="h-full bg-gradient-to-br from-orange-400 via-red-500 to-pink-600 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
            className="w-24 h-24 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <span className="text-orange-500 font-bold text-2xl">PA</span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl font-bold text-white mb-2"
          >
            Podcast Africa
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white/80 text-lg"
          >
            African Stories, Global Reach
          </motion.p>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-8 flex justify-center"
          >
            <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Intro Slides
  if (currentStep === 'slides') {
    const currentSlide = slides[slideIndex];
    const Icon = currentSlide.icon;
    
    return (
      <div className={`h-full bg-gradient-to-br ${currentSlide.color} flex flex-col`}>
        {/* Skip Button */}
        <div className="absolute top-16 right-4 z-10">
          <button 
            onClick={skip}
            className="text-white/80 text-sm font-medium bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
          >
            Skip
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center text-white">
          <motion.div
            key={slideIndex}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-32 h-32 mb-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <Icon className="w-16 h-16" />
          </motion.div>

          <motion.h2
            key={`title-${slideIndex}`}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl font-bold mb-4"
          >
            {currentSlide.title}
          </motion.h2>

          <motion.p
            key={`desc-${slideIndex}`}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-white/90 leading-relaxed"
          >
            {currentSlide.description}
          </motion.p>
        </div>

        {/* Navigation */}
        <div className="p-8 flex items-center justify-between">
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === slideIndex ? 'bg-white w-8' : 'bg-white/40'
                }`}
              />
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="bg-white/20 backdrop-blur-sm rounded-full p-4"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </div>
    );
  }

  // Genre Selection
  if (currentStep === 'genres') {
    return (
      <div className="h-full bg-white flex flex-col">
        {/* Fixed Header */}
        <div className="flex-shrink-0 px-6 py-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">🎧</span>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">What interests you?</h2>
          <p className="text-gray-600">Choose your favorite genres to get personalized recommendations</p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6">
          <div className="grid grid-cols-2 gap-3 pb-4">
            {genres.map((genre) => (
              <motion.button
                key={genre.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleGenre(genre.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedGenres.includes(genre.id)
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-orange-300'
                }`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">{genre.emoji}</span>
                  <span className={`text-sm font-medium ${
                    selectedGenres.includes(genre.id) ? 'text-orange-700' : 'text-gray-700'
                  }`}>
                    {genre.name}
                  </span>
                  {selectedGenres.includes(genre.id) && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-white" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-gray-100 bg-white">
          <div className="flex space-x-3">
            <button 
              onClick={completeGenreSelection}
              className="text-gray-500 text-sm font-medium py-4 px-4"
            >
              Skip
            </button>
            
            <Button 
              onClick={completeGenreSelection}
              disabled={selectedGenres.length === 0}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next</span>
              {selectedGenres.length > 0 && (
                <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-sm">
                  {selectedGenres.length}
                </span>
              )}
            </Button>
          </div>
          
          {selectedGenres.length === 0 && (
            <p className="text-center text-sm text-gray-400 mt-3">
              Select at least one interest to continue
            </p>
          )}
          
          {selectedGenres.length > 0 && (
            <p className="text-center text-sm text-orange-600 mt-3">
              Great! We'll personalize your feed based on your interests
            </p>
          )}
        </div>
      </div>
    );
  }

  // Auth Screen
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">PA</span>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Podcast Africa</h2>
          <p className="text-gray-600">Join millions discovering African stories</p>
          
          {selectedGenres.length > 0 && (
            <div className="mt-4 p-3 bg-orange-50 rounded-lg">
              <p className="text-sm text-orange-700">
                Great! We'll recommend {selectedGenres.length} genres you selected
              </p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <Button 
            className="w-full bg-black text-white py-4 text-lg font-medium"
            onClick={completeOnboarding}
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.042-3.441.219-.937 1.404-5.965 1.404-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.888-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.357-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.017.001z"/>
            </svg>
            Continue with Apple
          </Button>

          <Button 
            variant="outline" 
            className="w-full py-4 text-lg font-medium border-2"
            onClick={completeOnboarding}
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </Button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            By continuing, you agree to our{' '}
            <span className="text-orange-500 underline">Terms of Service</span> and{' '}
            <span className="text-orange-500 underline">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}