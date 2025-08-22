import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Download, Clock, Heart, Trash2, MoreVertical, Search } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface LibraryScreenProps {
  onPlayTrack: (track: any) => void;
}

export function LibraryScreen({ onPlayTrack }: LibraryScreenProps) {
  const [activeTab, setActiveTab] = useState('history');

  const historyItems = [
    {
      id: 1,
      title: "The Street Food Revolution",
      creator: "Adewale Johnson",
      podcast: "Stories from Lagos",
      duration: "32 min",
      playedAt: "2 hours ago",
      progress: 75,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      title: "Ubuntu in Modern Workplace",
      creator: "Nomsa Mbeki",
      podcast: "Ubuntu Chronicles",
      duration: "28 min",
      playedAt: "Yesterday",
      progress: 100,
      image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      title: "Fintech Revolution in East Africa",
      creator: "Grace Wanjiku",
      podcast: "Kenyan Startup Stories",
      duration: "45 min",
      playedAt: "2 days ago",
      progress: 45,
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop"
    },
    {
      id: 4,
      title: "African Tech Rising",
      creator: "Kwame Asante",
      podcast: "Tech Africa Today",
      duration: "38 min",
      playedAt: "3 days ago",
      progress: 30,
      image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=100&h=100&fit=crop"
    },
    {
      id: 5,
      title: "Music Scene Renaissance",
      creator: "DJ Kemi",
      podcast: "Afrobeats Chronicles",
      duration: "42 min",
      playedAt: "1 week ago",
      progress: 85,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop"
    }
  ];

  const downloadedItems = [
    {
      id: 6,
      title: "Traditional Healing Wisdom",
      creator: "Nomsa Mbeki",
      podcast: "Ubuntu Chronicles",
      duration: "35 min",
      size: "32.1 MB",
      downloadedAt: "3 days ago",
      image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=100&h=100&fit=crop"
    },
    {
      id: 7,
      title: "Startup Funding in Nigeria",
      creator: "Grace Wanjiku",
      podcast: "Kenyan Startup Stories",
      duration: "40 min",
      size: "36.8 MB",
      downloadedAt: "1 week ago",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop"
    }
  ];

  const savedItems = [
    {
      id: 8,
      title: "Future of African Cinema",
      creator: "Amara Okafor",
      podcast: "Culture Connect",
      duration: "50 min",
      savedAt: "2 days ago",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop"
    },
    {
      id: 9,
      title: "Women in African Leadership",
      creator: "Dr. Fatima Hassan",
      podcast: "Leadership Voices",
      duration: "33 min",
      savedAt: "5 days ago",
      image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=100&h=100&fit=crop"
    },
    {
      id: 10,
      title: "Blockchain in Africa",
      creator: "Tech Innovators",
      podcast: "Digital Africa",
      duration: "42 min",
      savedAt: "1 week ago",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop"
    }
  ];

  const EpisodeCard = ({ episode, type }: { episode: any, type: 'history' | 'downloads' | 'saved' }) => (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => onPlayTrack(episode)}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3"
    >
      <div className="flex space-x-3">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg overflow-hidden flex-shrink-0">
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {episode.title.charAt(0)}
            </span>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{episode.title}</h3>
          <p className="text-sm text-gray-500 truncate">{episode.creator}</p>
          <p className="text-xs text-gray-400 truncate">{episode.podcast}</p>
          
          <div className="flex items-center space-x-4 mt-2">
            <span className="text-xs text-gray-400">{episode.duration}</span>
            {type === 'history' && (
              <span className="text-xs text-gray-400">{episode.playedAt}</span>
            )}
            {type === 'downloads' && (
              <span className="text-xs text-gray-400">{episode.size}</span>
            )}
            {type === 'saved' && (
              <span className="text-xs text-gray-400">Saved {episode.savedAt}</span>
            )}
          </div>

          {type === 'history' && episode.progress > 0 && (
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-1">
                <div 
                  className="bg-orange-500 h-1 rounded-full transition-all duration-300"
                  style={{ width: `${episode.progress}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-400 mt-1">{episode.progress}% complete</span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center space-y-2">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Play className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">Your Library</h1>
          <button className="p-2">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Storage Info */}
        <div className="bg-gray-50 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Storage Used</span>
            <span className="text-sm text-gray-500">68.9 MB / 500 MB</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-orange-500 h-2 rounded-full" style={{ width: '13.8%' }}></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200">
          <TabsList className="w-full justify-start px-4 bg-transparent">
            <TabsTrigger value="history" className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>History</span>
            </TabsTrigger>
            <TabsTrigger value="downloads" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Downloads</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center space-x-2">
              <Heart className="w-4 h-4" />
              <span>Saved</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-y-auto pb-32">
          <TabsContent value="history" className="p-4 m-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">Last 100 plays</p>
              <button className="text-sm text-orange-500 font-medium">Clear all</button>
            </div>
            
            {historyItems.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} type="history" />
            ))}
          </TabsContent>

          <TabsContent value="downloads" className="p-4 m-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">{downloadedItems.length} downloaded episodes</p>
              <button className="text-sm text-orange-500 font-medium">Smart Clean</button>
            </div>
            
            {downloadedItems.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} type="downloads" />
            ))}

            {downloadedItems.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                  <Download className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">No downloads yet</h3>
                <p className="text-gray-500">Downloaded episodes will appear here for offline listening</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="p-4 m-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">{savedItems.length} saved episodes</p>
              <button className="text-sm text-orange-500 font-medium">Clear all</button>
            </div>
            
            {savedItems.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} type="saved" />
            ))}

            {savedItems.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">No saved episodes</h3>
                <p className="text-gray-500">Episodes you save will appear here to listen later</p>
              </div>
            )}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}