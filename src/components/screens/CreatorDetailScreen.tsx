import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Play, Share, UserPlus, MoreVertical, MapPin, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CreatorDetailScreenProps {
  creator: any;
  onBack: () => void;
  onPlayTrack: (track: any) => void;
}

export function CreatorDetailScreen({ creator, onBack, onPlayTrack }: CreatorDetailScreenProps) {
  // Mock creator data based on ID
  const creatorData = {
    adewale_johnson: {
      name: "Adewale Johnson",
      handle: "@adewale_stories",
      bio: "Nigerian storyteller and journalist sharing authentic voices from Lagos and beyond. Host of 'Stories from Lagos' and 'Urban Chronicles'.",
      location: "Lagos, Nigeria",
      followers: "12.5K",
      totalPlays: "2.1M",
      joinedDate: "Joined March 2022",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      podcasts: [
        {
          id: 1,
          title: "Stories from Lagos",
          description: "Real stories from real people in Nigeria's bustling metropolis",
          episodeCount: 24,
          lastEpisode: "2 days ago",
          image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"
        },
        {
          id: 2,
          title: "Urban Chronicles",
          description: "Exploring city life across Africa's major urban centers",
          episodeCount: 18,
          lastEpisode: "1 week ago",
          image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=300&h=300&fit=crop"
        }
      ],
      recentEpisodes: [
        {
          id: 1,
          title: "The Street Food Revolution",
          podcast: "Stories from Lagos",
          duration: "32 min",
          publishedAt: "2 days ago",
          plays: "15.2K"
        },
        {
          id: 2,
          title: "Tech Startups in Lagos",
          podcast: "Urban Chronicles",
          duration: "28 min",
          publishedAt: "1 week ago",
          plays: "8.9K"
        },
        {
          id: 3,
          title: "Music Scene Renaissance",
          podcast: "Stories from Lagos",
          duration: "45 min",
          publishedAt: "2 weeks ago",
          plays: "22.1K"
        }
      ]
    },
    nomsa_mbeki: {
      name: "Nomsa Mbeki",
      handle: "@nomsa_ubuntu",
      bio: "South African cultural historian and Ubuntu philosophy advocate. Exploring African wisdom and traditions.",
      location: "Cape Town, South Africa",
      followers: "8.9K",
      totalPlays: "1.5M",
      joinedDate: "Joined January 2023",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b1e80f65?w=200&h=200&fit=crop&crop=face",
      podcasts: [
        {
          id: 3,
          title: "Ubuntu Chronicles",
          description: "Exploring the African philosophy of Ubuntu and its modern applications",
          episodeCount: 16,
          lastEpisode: "3 days ago",
          image: "https://images.unsplash.com/photo-1516575150278-77136aed6920?w=300&h=300&fit=crop"
        }
      ],
      recentEpisodes: [
        {
          id: 4,
          title: "Ubuntu in Modern Workplace",
          podcast: "Ubuntu Chronicles",
          duration: "28 min",
          publishedAt: "3 days ago",
          plays: "12.5K"
        },
        {
          id: 5,
          title: "Traditional Healing Wisdom",
          podcast: "Ubuntu Chronicles",
          duration: "35 min",
          publishedAt: "1 week ago",
          plays: "18.7K"
        }
      ]
    },
    grace_wanjiku: {
      name: "Grace Wanjiku",
      handle: "@grace_startup",
      bio: "Kenyan entrepreneur and startup mentor. Passionate about African innovation and women in tech.",
      location: "Nairobi, Kenya",
      followers: "15.3K",
      totalPlays: "3.2M",
      joinedDate: "Joined August 2021",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop&crop=face",
      podcasts: [
        {
          id: 4,
          title: "Kenyan Startup Stories",
          description: "Inspiring stories from Kenya's thriving startup ecosystem",
          episodeCount: 32,
          lastEpisode: "1 day ago",
          image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=300&fit=crop"
        }
      ],
      recentEpisodies: [
        {
          id: 6,
          title: "Fintech Revolution in East Africa",
          podcast: "Kenyan Startup Stories",
          duration: "45 min",
          publishedAt: "1 day ago",
          plays: "28.3K"
        }
      ]
    }
  };

  const data = creatorData[creator.id as keyof typeof creatorData] || creatorData.adewale_johnson;

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex items-center space-x-3">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="flex-1 font-semibold text-gray-900">Creator Profile</h1>
        <button className="p-2">
          <Share className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-32">
        {/* Creator Header */}
        <div className="bg-white px-4 py-6">
          <div className="flex items-start space-x-4">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full overflow-hidden">
              {data.avatar ? (
                <ImageWithFallback
                  src={data.avatar}
                  alt={data.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">
                    {data.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{data.name}</h2>
              <p className="text-gray-500">{data.handle}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center text-sm text-gray-400">
                  <MapPin className="w-4 h-4 mr-1" />
                  {data.location}
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <Calendar className="w-4 h-4 mr-1" />
                  {data.joinedDate}
                </div>
              </div>
            </div>
          </div>

          <p className="text-gray-700 mt-4 leading-relaxed">{data.bio}</p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-gray-50 rounded-xl">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{data.followers}</p>
              <p className="text-sm text-gray-500">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{data.totalPlays}</p>
              <p className="text-sm text-gray-500">Total Plays</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{data.podcasts.length}</p>
              <p className="text-sm text-gray-500">Shows</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-6">
            <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white">
              <UserPlus className="w-4 h-4 mr-2" />
              Follow
            </Button>
            <Button variant="outline" className="flex-1">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Podcasts */}
        <div className="px-4 py-4">
          <h3 className="text-lg font-semibold mb-3">Podcasts</h3>
          <div className="space-y-3">
            {data.podcasts.map((podcast) => (
              <motion.div
                key={podcast.id}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex space-x-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg overflow-hidden">
                    {podcast.image ? (
                      <ImageWithFallback
                        src={podcast.image}
                        alt={podcast.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-white font-bold">{podcast.title.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{podcast.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{podcast.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-gray-400">{podcast.episodeCount} episodes</span>
                      <span className="text-xs text-gray-400">Last: {podcast.lastEpisode}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Episodes */}
        <div className="px-4 py-4">
          <h3 className="text-lg font-semibold mb-3">Recent Episodes</h3>
          <div className="space-y-3">
            {data.recentEpisodes.map((episode) => (
              <motion.div
                key={episode.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => onPlayTrack(episode)}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-center space-x-3">
                  <button className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-white ml-0.5" />
                  </button>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{episode.title}</h4>
                    <p className="text-sm text-gray-500">{episode.podcast}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-gray-400">{episode.duration}</span>
                      <span className="text-xs text-gray-400">{episode.publishedAt}</span>
                      <span className="text-xs text-gray-400">{episode.plays} plays</span>
                    </div>
                  </div>

                  <button className="p-2">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}