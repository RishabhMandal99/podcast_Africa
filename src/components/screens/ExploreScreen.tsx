import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, X, ChevronDown } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface ExploreScreenProps {
  onPlayTrack: (track: any) => void;
}

export function ExploreScreen({ onPlayTrack }: ExploreScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [sortBy, setSortBy] = useState('trending');

  const categories = [
    'News & Politics', 'Business', 'Technology', 'Culture', 'Music', 
    'Sports', 'Education', 'Entertainment', 'Health', 'Religion'
  ];

  const languages = ['English', 'Swahili', 'Yoruba', 'Amharic', 'French', 'Arabic', 'Zulu'];
  const countries = ['Nigeria', 'Kenya', 'South Africa', 'Ghana', 'Ethiopia', 'Egypt', 'Morocco'];

  const searchResults = [
    {
      id: 1,
      title: "African Tech Revolution",
      creator: "Kwame Asante",
      duration: "42 min",
      category: "Technology",
      country: "Ghana",
      language: "English",
      badge: "Editor's Pick"
    },
    {
      id: 2,
      title: "Sounds of Sahel",
      creator: "Aminata Traore",
      duration: "35 min",
      category: "Music",
      country: "Mali",
      language: "French",
      badge: "Trending"
    },
    {
      id: 3,
      title: "Business in Lagos",
      creator: "Tunde Olatunji",
      duration: "28 min",
      category: "Business",
      country: "Nigeria",
      language: "English",
      badge: "New"
    },
    {
      id: 4,
      title: "Ubuntu Philosophy",
      creator: "Nomsa Mbeki",
      duration: "45 min",
      category: "Culture",
      country: "South Africa",
      language: "English",
      badge: "Popular"
    }
  ];

  const recentSearches = ['African startups', 'Afrobeats', 'Nigerian comedy', 'Tech news'];

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLanguage('');
    setSelectedCountry('');
    setSortBy('trending');
  };

  const FilterSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search shows, episodes, creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 rounded-xl transition-colors ${showFilters ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Active Filters */}
        {(selectedCategories.length > 0 || selectedLanguage || selectedCountry) && (
          <div className="flex flex-wrap gap-2 mt-3">
            {selectedCategories.map(category => (
              <Badge key={category} variant="secondary" className="bg-orange-100 text-orange-700">
                {category}
                <button 
                  onClick={() => toggleCategory(category)}
                  className="ml-1 hover:bg-orange-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
            {selectedLanguage && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {selectedLanguage}
                <button 
                  onClick={() => setSelectedLanguage('')}
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {selectedCountry && (
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                {selectedCountry}
                <button 
                  onClick={() => setSelectedCountry('')}
                  className="ml-1 hover:bg-green-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            <button 
              onClick={clearFilters}
              className="text-sm text-gray-500 underline ml-2"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="p-4">
              <FilterSection title="Categories">
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => toggleCategory(category)}
                      className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                        selectedCategories.includes(category)
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </FilterSection>

              <div className="grid grid-cols-2 gap-4">
                <FilterSection title="Language">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg bg-white"
                  >
                    <option value="">Any Language</option>
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </FilterSection>

                <FilterSection title="Country">
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg bg-white"
                  >
                    <option value="">Any Country</option>
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </FilterSection>
              </div>

              <FilterSection title="Sort By">
                <div className="flex space-x-2">
                  {['trending', 'newest', 'editors-picks'].map(sort => (
                    <button
                      key={sort}
                      onClick={() => setSortBy(sort)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        sortBy === sort
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {sort.charAt(0).toUpperCase() + sort.slice(1).replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </FilterSection>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="flex-1 pb-32">
        {searchQuery === '' ? (
          /* Recent Searches & Suggestions */
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Recent Searches</h2>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => setSearchQuery(search)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                  >
                    {search}
                  </button>
                ))}
                <button className="px-4 py-2 text-orange-500 text-sm font-medium">
                  Clear All
                </button>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Trending Categories</h2>
              <div className="grid grid-cols-2 gap-3">
                {['Technology', 'Music', 'Business', 'Culture'].map((category, index) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-orange-400 to-red-500 rounded-xl p-4 text-white"
                  >
                    <h3 className="font-semibold mb-1">{category}</h3>
                    <p className="text-sm opacity-90">{Math.floor(Math.random() * 100 + 20)} shows</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Search Results */
          <div className="p-4">
            <div className="mb-4">
              <p className="text-gray-600">
                Found {searchResults.length} results for "{searchQuery}"
              </p>
            </div>

            <div className="space-y-3">
              {searchResults.map((podcast, index) => (
                <motion.div
                  key={podcast.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                  onClick={() => onPlayTrack(podcast)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {podcast.title.charAt(0)}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{podcast.title}</h3>
                      <p className="text-gray-500 text-sm">{podcast.creator}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-gray-400">{podcast.duration}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {podcast.category}
                        </span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                          {podcast.country}
                        </span>
                      </div>
                    </div>

                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${
                        podcast.badge === 'Trending' ? 'bg-orange-100 text-orange-700' :
                        podcast.badge === 'New' ? 'bg-blue-100 text-blue-700' :
                        podcast.badge === 'Popular' ? 'bg-purple-100 text-purple-700' :
                        'bg-green-100 text-green-700'
                      }`}
                    >
                      {podcast.badge}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>

            {searchResults.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
                <Button variant="outline" className="text-orange-500 border-orange-500">
                  Request a Show
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}