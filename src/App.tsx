import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IPhone16Frame } from './components/iPhone16Frame';
import { Onboarding } from './components/Onboarding';
import { MainNavigation } from './components/MainNavigation';
import { HomeScreen } from './components/screens/HomeScreen';
import { ExploreScreen } from './components/screens/ExploreScreen';
import { LibraryScreen } from './components/screens/LibraryScreen';
import { CreatorDetailScreen } from './components/screens/CreatorDetailScreen';
import { NotificationScreen } from './components/screens/NotificationScreen';
import { FullPlayer } from './components/FullPlayer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [userPreferences, setUserPreferences] = useState({ genres: [] });

  const handleOnboardingComplete = (preferences: { genres: string[] }) => {
    setUserPreferences(preferences);
    setIsOnboarded(true);
  };

  const handlePlayTrack = (track: any) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab);
  };

  const handleExpandPlayer = () => {
    if (currentTrack) {
      setShowFullPlayer(true);
    }
  };

  const handleCreatorClick = (creator: any) => {
    setSelectedCreator(creator);
    setCurrentScreen('creator-detail');
  };

  const handleNotificationClick = () => {
    setCurrentScreen('notifications');
  };

  const handleTrendingCategoryClick = (category: string) => {
    setActiveTab('explore');
    setCurrentScreen('explore');
    // You could pass the category filter to ExploreScreen here
  };

  const handleBackToHome = () => {
    setCurrentScreen(activeTab);
    setSelectedCreator(null);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen 
            onPlayTrack={handlePlayTrack}
            onSearch={() => {
              setActiveTab('explore');
              setCurrentScreen('explore');
            }}
            onNotificationClick={handleNotificationClick}
            onCreatorClick={handleCreatorClick}
            onTrendingCategoryClick={handleTrendingCategoryClick}
          />
        );
      case 'explore':
        return <ExploreScreen onPlayTrack={handlePlayTrack} />;
      case 'library':
        return <LibraryScreen onPlayTrack={handlePlayTrack} />;
      case 'creator-detail':
        return (
          <CreatorDetailScreen
            creator={selectedCreator}
            onBack={handleBackToHome}
            onPlayTrack={handlePlayTrack}
          />
        );
      case 'notifications':
        return (
          <NotificationScreen
            onBack={handleBackToHome}
            onPlayTrack={handlePlayTrack}
          />
        );
      case 'upload':
        return (
          <div className="flex-1 bg-gray-50 flex items-center justify-center">
            <div className="text-center px-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎙️</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Share Your Story</h2>
              <p className="text-gray-500 mb-4">Upload your podcast and reach African audiences</p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-orange-500 text-white px-6 py-3 rounded-xl font-medium"
              >
                Start Upload
              </motion.button>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="flex-1 bg-gray-50 overflow-y-auto pb-32">
            <div className="bg-white px-4 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">AJ</span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Adewale Johnson</h2>
                  <p className="text-gray-500">@adewale_stories</p>
                  <p className="text-sm text-gray-400 mt-1">Lagos, Nigeria</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-500">Episodes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">1.2K</p>
                  <p className="text-sm text-gray-500">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">25K</p>
                  <p className="text-sm text-gray-500">Plays</p>
                </div>
              </div>

              {/* User Preferences Display */}
              {userPreferences.genres.length > 0 && (
                <div className="mt-6 p-4 bg-orange-50 rounded-xl">
                  <h3 className="font-medium text-gray-900 mb-2">Your Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {userPreferences.genres.slice(0, 4).map((genre) => (
                      <span key={genre} className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                        {genre}
                      </span>
                    ))}
                    {userPreferences.genres.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{userPreferences.genres.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 space-y-4">
              {[
                { icon: '⚙️', title: 'Settings', subtitle: 'Playback, downloads, and more' },
                { icon: '📊', title: 'Analytics', subtitle: 'View your podcast statistics' },
                { icon: '🎨', title: 'Marketing Assets', subtitle: 'AI-generated clips and content' },
                { icon: '📄', title: 'Legal', subtitle: 'Terms, privacy, and policies' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center space-x-3"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <IPhone16Frame>
        <AnimatePresence mode="wait">
          {!isOnboarded ? (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <Onboarding onComplete={handleOnboardingComplete} />
            </motion.div>
          ) : (
            <motion.div
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col relative"
            >
              {renderScreen()}
              
              {/* Only show navigation for main tabs, not detail screens */}
              {!['creator-detail', 'notifications'].includes(currentScreen) && (
                <MainNavigation
                  activeTab={activeTab}
                  onTabChange={handleTabChange}
                  isPlaying={isPlaying}
                  onPlayPause={handlePlayPause}
                  currentTrack={currentTrack}
                  onExpandPlayer={handleExpandPlayer}
                />
              )}

              <FullPlayer
                isOpen={showFullPlayer}
                onClose={() => setShowFullPlayer(false)}
                track={currentTrack}
                isPlaying={isPlaying}
                onPlayPause={handlePlayPause}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </IPhone16Frame>
      
      <Toaster />
    </div>
  );
}