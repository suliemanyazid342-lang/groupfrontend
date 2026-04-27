import { Heart, Star, MapPin, Bed, Bath, Square, Shield, Eye, GitCompare } from 'lucide-react';
import { useApp } from '../context/AppContext';

const qualityColors = {
  'Budget': 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
  'Standard': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Premium': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'Luxury': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'Ultra Luxury': 'bg-gradient-to-r from-amber-400 to-orange-500 text-white',
};

const qualityStars = { 'Budget': 1, 'Standard': 2, 'Premium': 3, 'Luxury': 4, 'Ultra Luxury': 5 };

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} className={`w-3 h-3 ${i <= count ? 'fill-amber-400 text-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />
      ))}
    </div>
  );
}

export default function PropertyCard({ property, viewMode = 'grid' }) {
  const { favorites, toggleFavorite, setSelectedProperty, toggleCompare, compareList } = useApp();
  const isFav = favorites.includes(property.id);
  const isCompared = compareList.includes(property.id);

  const formatPrice = (p) => {
    if (p >= 1000000) return `$${(p / 1000000).toFixed(1)}M`;
    if (p >= 1000) return `$${(p / 1000).toFixed(0)}K`;
    return `$${p.toLocaleString()}`;
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex group border border-gray-100 dark:border-gray-700 card-hover">
        <div className="relative w-64 shrink-0 overflow-hidden">
          <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${property.status === 'rent' ? 'badge-rent' : 'badge-sale'}`}>
              {property.status === 'rent' ? 'For Rent' : 'For Sale'}
            </span>
            {property.isNew && <span className="px-2 py-0.5 rounded-full text-xs font-bold badge-new">New</span>}
          </div>
          <button onClick={() => toggleFavorite(property.id)}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isFav ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}>
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors">{property.title}</h3>
                <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{property.location}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-indigo-600">{formatPrice(property.price)}<span className="text-sm font-normal text-gray-500 dark:text-gray-400">{property.priceUnit}</span></div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${qualityColors[property.quality]}`}>{property.quality}</span>
              </div>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-3">{property.description}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
              <span className="flex items-center gap-1"><Bed className="w-4 h-4 text-indigo-400" />{property.beds} Beds</span>
              <span className="flex items-center gap-1"><Bath className="w-4 h-4 text-indigo-400" />{property.baths} Baths</span>
              <span className="flex items-center gap-1"><Square className="w-4 h-4 text-indigo-400" />{property.area.toLocaleString()} sqft</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <img src={property.agent.avatar} alt={property.agent.name} className="w-7 h-7 rounded-full object-cover" />
              <span className="text-xs text-gray-500 dark:text-gray-400">{property.agent.name}</span>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs font-semibold dark:text-gray-300">{property.rating}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleCompare(property.id)}
                className={`p-2 rounded-lg text-xs transition-all ${isCompared ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-50 hover:text-indigo-600'}`}>
                <GitCompare className="w-4 h-4" />
              </button>
              <button onClick={() => setSelectedProperty(property)}
                className="px-4 py-2 gradient-bg text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-all flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-400 overflow-hidden group border border-gray-100 dark:border-gray-700 card-hover flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${property.status === 'rent' ? 'badge-rent' : 'badge-sale'}`}>
            {property.status === 'rent' ? 'For Rent' : 'For Sale'}
          </span>
          {property.isNew && <span className="px-2.5 py-1 rounded-full text-xs font-bold badge-new">✨ New</span>}
          {property.featured && <span className="px-2.5 py-1 rounded-full text-xs font-bold badge-featured">⭐ Featured</span>}
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button onClick={() => toggleFavorite(property.id)}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 ${isFav ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}>
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          </button>
          <button onClick={() => toggleCompare(property.id)}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 ${isCompared ? 'bg-indigo-600 text-white' : 'bg-white/90 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}`}>
            <GitCompare className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <div className="price-tag px-3 py-1.5 rounded-xl font-black text-lg shadow-lg">
            {formatPrice(property.price)}
            <span className="text-xs font-normal opacity-80">{property.priceUnit}</span>
          </div>
        </div>
        {property.verified && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
            <Shield className="w-3 h-3" /> Verified
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${qualityColors[property.quality]}`}>
            {property.quality}
          </span>
          <div className="flex items-center gap-1.5">
            <Stars count={qualityStars[property.quality]} />
            <span className="text-xs text-gray-500 dark:text-gray-400">({property.reviews})</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">
          {property.title}
        </h3>

        <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm mb-3">
          <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 dark:border-gray-700 mb-4">
          <div className="flex flex-col items-center gap-1">
            <Bed className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{property.beds} Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{property.baths} Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Square className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{property.area.toLocaleString()} ft²</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {property.amenities.slice(0, 3).map(a => (
            <span key={a} className="text-xs bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full">{a}</span>
          ))}
          {property.amenities.length > 3 && (
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">+{property.amenities.length - 3} more</span>
          )}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <img src={property.agent.avatar} alt={property.agent.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-100 dark:ring-indigo-900" />
            <div>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-none">{property.agent.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs text-gray-500 dark:text-gray-400">{property.rating}</span>
              </div>
            </div>
          </div>
          <button onClick={() => setSelectedProperty(property)}
            className="flex items-center gap-1.5 px-4 py-2 gradient-bg text-white rounded-xl text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all shadow-md shadow-indigo-200">
            <Eye className="w-4 h-4" />
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
