import { useState } from 'react';
import { SlidersHorizontal, Search, Grid3X3, List, ChevronDown, X, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PropertyCard from './PropertyCard';

const types = ['', 'Apartment', 'Villa', 'House', 'Studio', 'Penthouse', 'Townhouse'];
const qualities = ['', 'Budget', 'Standard', 'Premium', 'Luxury', 'Ultra Luxury'];
const amenityOptions = ['Pool', 'Gym', 'Parking', 'Garden', 'Balcony', 'Smart Home', 'Elevator', 'Security', 'Fireplace', 'Pet Friendly'];

export default function Listings() {
  const {
    filteredProperties, searchQuery, setSearchQuery,
    activeTab, setActiveTab, filters, setFilters,
    sortBy, setSortBy, viewMode, setViewMode,
    visibleCount, setVisibleCount,
  } = useApp();

  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const visible = filteredProperties.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProperties.length;

  const resetFilters = () => {
    setFilters({ type: '', minPrice: '', maxPrice: '', beds: '', baths: '', quality: '', amenities: [] });
    setSearchQuery('');
    setLocalSearch('');
    setActiveTab('all');
    setSortBy('default');
  };

  const toggleAmenity = (a) => {
    setFilters(f => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a],
    }));
  };

  const activeFilterCount = [
    filters.type, filters.minPrice, filters.quality,
    ...filters.amenities, filters.beds, filters.baths,
  ].filter(Boolean).length + (activeTab !== 'all' ? 1 : 0);

  return (
    <section id="listings" className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4">
            <span className="w-2 h-2 bg-indigo-600 rounded-full" />
            Live Listings
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Featured <span className="gradient-text">Properties</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">Hand-picked premium listings updated daily across the US</p>
        </div>

        {/* Search + Filter Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 bg-gray-50 dark:bg-gray-700 rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                value={localSearch}
                onChange={e => { setLocalSearch(e.target.value); setSearchQuery(e.target.value); }}
                placeholder="Search by location, title, type..."
                className="bg-transparent text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 w-full focus:outline-none"
              />
              {localSearch && (
                <button onClick={() => { setLocalSearch(''); setSearchQuery(''); }} className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-xl p-1 gap-1">
              {['all', 'rent', 'buy'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                    activeTab === tab ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}>
                  {tab === 'all' ? 'All' : tab === 'rent' ? 'Rent' : 'Buy'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-xl px-4 py-3 min-w-[180px]">
              <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="bg-transparent text-sm text-gray-700 dark:text-gray-200 w-full focus:outline-none cursor-pointer">
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest First</option>
                <option value="featured">Featured First</option>
              </select>
            </div>

            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                showFilters || activeFilterCount > 0
                  ? 'gradient-bg text-white shadow-md shadow-indigo-200'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:text-indigo-600'
              }`}>
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-white text-indigo-600 rounded-full text-xs font-black flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
              <button onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-indigo-600 shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-indigo-600 shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 animate-slide-up">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
                {[
                  <select key="type" value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}
                    className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-xl text-sm text-gray-700 focus:border-indigo-400 transition-colors">
                    <option value="">All Types</option>
                    {types.slice(1).map(t => <option key={t}>{t}</option>)}
                  </select>,
                  <select key="quality" value={filters.quality} onChange={e => setFilters(f => ({ ...f, quality: e.target.value }))}
                    className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-xl text-sm text-gray-700 focus:border-indigo-400 transition-colors">
                    <option value="">All Quality</option>
                    {qualities.slice(1).map(q => <option key={q}>{q}</option>)}
                  </select>,
                  <input key="min" type="number" placeholder="Min Price ($)" value={filters.minPrice}
                    onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                    className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-xl text-sm focus:border-indigo-400 transition-colors" />,
                  <input key="max" type="number" placeholder="Max Price ($)" value={filters.maxPrice}
                    onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                    className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-xl text-sm focus:border-indigo-400 transition-colors" />,
                  <select key="beds" value={filters.beds} onChange={e => setFilters(f => ({ ...f, beds: e.target.value }))}
                    className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-xl text-sm text-gray-700 focus:border-indigo-400 transition-colors">
                    <option value="">Any Beds</option>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+ Beds</option>)}
                  </select>,
                  <select key="baths" value={filters.baths} onChange={e => setFilters(f => ({ ...f, baths: e.target.value }))}
                    className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-xl text-sm text-gray-700 focus:border-indigo-400 transition-colors">
                    <option value="">Any Baths</option>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+ Baths</option>)}
                  </select>,
                ]}
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium self-center">Amenities:</span>
                {amenityOptions.map(a => (
                  <button key={a} onClick={() => toggleAmenity(a)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      filters.amenities.includes(a)
                        ? 'gradient-bg text-white shadow-sm'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:text-indigo-600'
                    }`}>
                    {a}
                  </button>
                ))}
              </div>
              <button onClick={resetFilters}
                className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
                <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Showing <span className="font-bold text-gray-900 dark:text-white">{visible.length}</span> of{' '}
            <span className="font-bold text-gray-900 dark:text-white">{filteredProperties.length}</span> properties
          </p>
          {activeFilterCount > 0 && (
            <button onClick={resetFilters} className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
              <X className="w-3.5 h-3.5" /> Clear filters
            </button>
          )}
        </div>

        {filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">No properties found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your search or filters</p>
            <button onClick={resetFilters} className="px-6 py-3 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-all">
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'flex flex-col gap-4'
          }>
            {visible.map(p => (
              <PropertyCard key={p.id} property={p} viewMode={viewMode} />
            ))}
          </div>
        )}

        {hasMore && (
          <div className="text-center mt-12">
            <button onClick={() => setVisibleCount(c => c + 6)}
              className="px-8 py-4 gradient-bg text-white rounded-2xl font-bold text-lg hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-indigo-200">
              Load More Properties ({filteredProperties.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
