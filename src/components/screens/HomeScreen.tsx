import React from 'react';
import { motion } from 'motion/react';
import { Bell, Search, MoreVertical, Play } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomeScreenProps {
  onPlayTrack: (track: any) => void;
  onSearch: () => void;
  onNotificationClick: () => void;
  onCreatorClick: (creator: any) => void;
  onTrendingCategoryClick: (category: string) => void;
}

export function HomeScreen({ 
  onPlayTrack, 
  onSearch, 
  onNotificationClick, 
  onCreatorClick,
  onTrendingCategoryClick 
}: HomeScreenProps) {
  const featuredShows = [
    {
      id: 1,
      title: "Stories from Lagos",
      creator: "Adewale Johnson",
      creatorId: "adewale_johnson",
      duration: "32 min",
      country: "Nigeria",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Ubuntu Chronicles",
      creator: "Nomsa Mbeki",
      creatorId: "nomsa_mbeki",
      duration: "28 min",
      country: "South Africa",
      image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Kenyan Startup Stories",
      creator: "Grace Wanjiku",
      creatorId: "grace_wanjiku",
      duration: "45 min",
      country: "Kenya",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Sahel Sounds",
      creator: "Aminata Traore",
      creatorId: "aminata_traore",
      duration: "35 min",
      country: "Mali",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"
    }
  ];

  const newAndNoteworthy = [
    {
      id: 4,
      title: "African Tech Rising",
      creator: "Kwame Asante",
      creatorId: "kwame_asante",
      duration: "38 min",
      country: "Ghana",
      badge: "Local"
    },
    {
      id: 5,
      title: "Sahel Sounds",
      creator: "Aminata Traore",
      creatorId: "aminata_traore",
      duration: "25 min",
      country: "Mali",
      badge: "Local"
    },
    {
      id: 6,
      title: "BBC Africa Podcast",
      creator: "BBC World Service",
      creatorId: "bbc_world_service",
      duration: "30 min",
      country: "UK",
      badge: "Syndicated"
    },
    {
      id: 7,
      title: "Afrobeats Chronicles",
      creator: "DJ Kemi",
      creatorId: "dj_kemi",
      duration: "42 min",
      country: "Nigeria",
      badge: "Local"
    }
  ];

  const trendingCategories = [
    { name: 'Technology', count: 156, color: 'from-blue-400 to-purple-500' },
    { name: 'Music', count: 243, color: 'from-purple-400 to-pink-500' },
    { name: 'Business', count: 89, color: 'from-green-400 to-teal-500' },
    { name: 'Culture', count: 134, color: 'from-orange-400 to-red-500' }
  ];

  const PodcastCard = ({ podcast, featured = false }: { podcast: any, featured?: boolean }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${featured ? 'w-48' : 'w-full'} flex-shrink-0 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden`}
    >
      {featured ? (
        <div>
          <div className="relative h-32 bg-gradient-to-br from-orange-400 to-red-500">
            {podcast.image && (
              <ImageWithFallback
                src={podcast.image}
                alt={podcast.title}
                className="w-full h-full object-cover"
              />
            )}
            <button 
              className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg"
              onClick={() => onPlayTrack(podcast)}
            >
              <Play className="w-4 h-4 text-orange-500 ml-0.5" />
            </button>
          </div>
          <div className="p-3">
            <h3 className="font-semibold text-sm truncate">{podcast.title}</h3>
            <button 
              onClick={() => onCreatorClick({ id: podcast.creatorId, name: podcast.creator })}
              className="text-gray-500 text-xs truncate hover:text-orange-500 transition-colors"
            >
              {podcast.creator}
            </button>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">{podcast.duration}</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                {podcast.country}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center p-3 space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">
              {podcast.title.charAt(0)}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm truncate">{podcast.title}</h3>
            <button 
              onClick={() => onCreatorClick({ id: podcast.creatorId, name: podcast.creator })}
              className="text-gray-500 text-xs truncate hover:text-orange-500 transition-colors"
            >
              {podcast.creator}
            </button>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs text-gray-400">{podcast.duration}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                podcast.badge === 'Local' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {podcast.badge}
              </span>
            </div>
          </div>
          <button className="p-2" onClick={() => onPlayTrack(podcast)}>
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Fixed Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Good morning</h1>
            <p className="text-sm text-gray-500">Discover African voices</p>
          </div>
          <div className="flex items-center space-x-3">
            <button onClick={onSearch} className="p-2">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <button onClick={onNotificationClick} className="p-2 relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-32">
        {/* Featured Africa */}
        <div className="px-4 py-4">
          <h2 className="text-lg font-semibold mb-3">Featured Africa</h2>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {featuredShows.map((podcast) => (
              <PodcastCard key={podcast.id} podcast={podcast} featured />
            ))}
          </div>
        </div>

        {/* New & Noteworthy */}
        <div className="px-4 py-4">
          <h2 className="text-lg font-semibold mb-3">New & Noteworthy</h2>
          <div className="space-y-2">
            {newAndNoteworthy.map((podcast) => (
              <PodcastCard key={podcast.id} podcast={podcast} />
            ))}
          </div>
        </div>

        {/* Top in Your Country */}
        <div className="px-4 py-4">
          <h2 className="text-lg font-semibold mb-3">Top in Nigeria</h2>
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white">
            <h3 className="font-semibold mb-1">Trending Now</h3>
            <p className="text-sm opacity-90 mb-3">The most listened podcasts in your region</p>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium"
            >
              Explore Now
            </motion.button>
          </div>
        </div>

        {/* Trending Categories */}
        <div className="px-4 py-4">
          <h2 className="text-lg font-semibold mb-3">Trending Categories</h2>
          <div className="grid grid-cols-2 gap-3">
            {trendingCategories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onTrendingCategoryClick(category.name)}
                className={`bg-gradient-to-br ${category.color} rounded-xl p-4 text-white text-left`}
              >
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm opacity-90">{category.count} shows</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Because You Listened To */}
        <div className="px-4 py-4">
          <h2 className="text-lg font-semibold mb-3">Because you listened to Stories from Lagos</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: "Lagos Life", creator: "Tunde Adebayo", creatorId: "tunde_adebayo", duration: "22 min" },
              { title: "Naija Stories", creator: "Chioma Okoro", creatorId: "chioma_okoro", duration: "35 min" }
            ].map((podcast, index) => (
              <motion.div 
                key={index} 
                whileTap={{ scale: 0.98 }}
                onClick={() => onPlayTrack(podcast)}
                className="bg-white rounded-lg p-3 shadow-sm border border-gray-100"
              >
                <div className="w-full h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg mb-2"></div>
                <h3 className="font-semibold text-sm truncate">{podcast.title}</h3>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onCreatorClick({ id: podcast.creatorId, name: podcast.creator });
                  }}
                  className="text-gray-500 text-xs truncate hover:text-orange-500 transition-colors"
                >
                  {podcast.creator}
                </button>
                <span className="text-xs text-gray-400 block mt-1">{podcast.duration}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Extra padding for better scrolling */}
        <div className="h-4"></div>
      </div>
    </div>
  );
}