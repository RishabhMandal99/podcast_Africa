import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Bell, Heart, MessageCircle, Upload, UserPlus, Play } from 'lucide-react';

interface NotificationScreenProps {
  onBack: () => void;
  onPlayTrack: (track: any) => void;
}

export function NotificationScreen({ onBack, onPlayTrack }: NotificationScreenProps) {
  const notifications = [
    {
      id: 1,
      type: 'new_episode',
      icon: Bell,
      iconColor: 'bg-blue-500',
      title: 'New episode from Stories from Lagos',
      message: 'Adewale Johnson just released "The Street Food Revolution"',
      time: '2 hours ago',
      read: false,
      actionData: {
        title: "The Street Food Revolution",
        creator: "Adewale Johnson",
        duration: "32 min"
      }
    },
    {
      id: 2,
      type: 'like',
      icon: Heart,
      iconColor: 'bg-red-500',
      title: 'Your episode was liked',
      message: 'Grace Wanjiku liked your episode "Tech Startups in Nigeria"',
      time: '4 hours ago',
      read: false
    },
    {
      id: 3,
      type: 'follow',
      icon: UserPlus,
      iconColor: 'bg-green-500',
      title: 'New follower',
      message: 'Kwame Asante started following you',
      time: '6 hours ago',
      read: true
    },
    {
      id: 4,
      type: 'comment',
      icon: MessageCircle,
      iconColor: 'bg-purple-500',
      title: 'New comment on your episode',
      message: 'Someone commented: "Great insights on African entrepreneurship!"',
      time: '1 day ago',
      read: true
    },
    {
      id: 5,
      type: 'upload_approved',
      icon: Upload,
      iconColor: 'bg-orange-500',
      title: 'Episode approved',
      message: 'Your episode "Future of African Tech" has been approved and published',
      time: '2 days ago',
      read: true
    },
    {
      id: 6,
      type: 'new_episode',
      icon: Bell,
      iconColor: 'bg-blue-500',
      title: 'New episode from Ubuntu Chronicles',
      message: 'Nomsa Mbeki released "Ubuntu in Modern Workplace"',
      time: '3 days ago',
      read: true,
      actionData: {
        title: "Ubuntu in Modern Workplace",
        creator: "Nomsa Mbeki",
        duration: "28 min"
      }
    },
    {
      id: 7,
      type: 'milestone',
      icon: Play,
      iconColor: 'bg-yellow-500',
      title: 'Milestone reached!',
      message: 'Your podcast "Stories from Lagos" reached 10K total plays',
      time: '1 week ago',
      read: true
    }
  ];

  const handleNotificationClick = (notification: any) => {
    if (notification.type === 'new_episode' && notification.actionData) {
      onPlayTrack(notification.actionData);
    }
  };

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex items-center space-x-3">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="flex-1 font-semibold text-gray-900">Notifications</h1>
        <button className="text-sm text-orange-500 font-medium">
          Mark all read
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-32">
        <div className="p-4 space-y-1">
          {notifications.map((notification) => {
            const Icon = notification.icon;
            
            return (
              <motion.div
                key={notification.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleNotificationClick(notification)}
                className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 transition-all ${
                  !notification.read ? 'border-l-4 border-l-orange-500' : ''
                } ${notification.type === 'new_episode' ? 'cursor-pointer' : ''}`}
              >
                <div className="flex space-x-3">
                  <div className={`w-10 h-10 ${notification.iconColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h3 className={`font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                        {notification.time}
                      </span>
                    </div>
                    
                    <p className={`text-sm mt-1 ${!notification.read ? 'text-gray-700' : 'text-gray-500'}`}>
                      {notification.message}
                    </p>

                    {notification.type === 'new_episode' && (
                      <div className="mt-2 p-2 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                            <Play className="w-4 h-4 text-white ml-0.5" />
                          </div>
                          <span className="text-xs text-orange-600 font-medium">Tap to play</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {!notification.read && (
                    <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty state if no notifications */}
        {notifications.length === 0 && (
          <div className="flex-1 flex items-center justify-center px-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                <Bell className="w-8 h-8 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No notifications yet</h2>
              <p className="text-gray-500">You'll see notifications about new episodes, likes, and follows here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}