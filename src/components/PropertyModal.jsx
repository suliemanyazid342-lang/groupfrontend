import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Bed, Bath, Square, Car, Calendar, Star, Phone, Mail, Shield, Heart, Share2, Zap, Home, Users, ShoppingBag, GraduationCap, Activity, Check, Tag, GitCompare } from 'lucide-react';
import { useApp } from '../context/AppContext';

const qualityColors = {
  'Budget': 'bg-gray-100 text-gray-600',
  'Standard': 'bg-blue-100 text-blue-700',
  'Premium': 'bg-purple-100 text-purple-700',
  'Luxury': 'bg-amber-100 text-amber-700',
  'Ultra Luxury': 'bg-gradient-to-r from-amber-400 to-orange-500 text-white',
};

export default function PropertyModal() {
  const { selectedProperty: p, setSelectedProperty, favorites, toggleFavorite, compareList, toggleCompare, showToast } = useApp();
  const [imgIdx, setImgIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!p) return null;

  const isFav = favorites.includes(p.id);
  const isCompared = compareList.includes(p.id);

  const formatPrice = (price) => {
    if (price >= 1000000) return `$${(price / 1000000).toFixed(2)}M`;
    if (price >= 1000) return `$${(price / 1000).toFixed(0)}K`;
    return `$${price.toLocaleString()}`;
  };

  const handleContact = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Message sent to agent! They will contact you soon.', 'success');
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link copied to clipboard!', 'success');
  };

  const tabs = ['overview', 'details', 'amenities', 'contact'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) setSelectedProperty(null); }}>
      <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[92vh] overflow-hidden shadow-2xl modal-content flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${p.status === 'rent' ? 'badge-rent' : 'badge-sale'}`}>
              {p.status === 'rent' ? 'For Rent' : 'For Sale'}
            </span>
            {p.verified && (
              <span className="flex items-center gap-1 text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">
                <Shield className="w-3 h-3" /> Verified
              </span>
            )}
            {p.featured && <span className="text-xs text-purple-600 font-semibold bg-purple-50 px-2 py-1 rounded-full">⭐ Featured</span>}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleShare} className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors" title="Share">
              <Share2 className="w-5 h-5" />
            </button>
            <button onClick={() => toggleFavorite(p.id)}
              className={`p-2 rounded-xl transition-all ${isFav ? 'bg-red-50 text-red-500' : 'hover:bg-gray-100 text-gray-500'}`}>
              <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
            </button>
            <button onClick={() => toggleCompare(p.id)}
              className={`p-2 rounded-xl transition-all ${isCompared ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-gray-100 text-gray-500'}`}>
              <GitCompare className="w-5 h-5" />
            </button>
            <button onClick={() => setSelectedProperty(null)} className="p-2 rounded-xl hover:bg-red-50 hover:text-red-500 text-gray-500 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          {/* Image Gallery */}
          <div className="relative h-72 sm:h-96 bg-gray-900 shrink-0">
            <img src={p.images[imgIdx]} alt={p.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Nav arrows */}
            {p.images.length > 1 && (
              <>
                <button onClick={() => setImgIdx(i => (i - 1 + p.images.length) % p.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg">
                  <ChevronLeft className="w-5 h-5 text-gray-700" />
                </button>
                <button onClick={() => setImgIdx(i => (i + 1) % p.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg">
                  <ChevronRight className="w-5 h-5 text-gray-700" />
                </button>
              </>
            )}

            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {p.images.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${i === imgIdx ? 'border-white scale-110' : 'border-white/40 opacity-70'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Price overlay */}
            <div className="absolute top-4 left-4">
              <div className="price-tag px-4 py-2 rounded-xl font-black text-2xl shadow-xl">
                {formatPrice(p.price)}<span className="text-sm font-normal opacity-80">{p.priceUnit}</span>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Title & Location */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">{p.title}</h2>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin className="w-4 h-4 text-indigo-500" />
                  <span>{p.address}</span>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className={`w-4 h-4 ${i <= Math.round(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-sm font-semibold text-gray-700 ml-1">{p.rating}</span>
                    <span className="text-sm text-gray-400">({p.reviews} reviews)</span>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${qualityColors[p.quality]}`}>{p.quality}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <a href={`tel:${p.agent.phone}`}
                  className="flex items-center gap-2 px-4 py-2.5 border-2 border-indigo-600 text-indigo-600 rounded-xl font-semibold text-sm hover:bg-indigo-600 hover:text-white transition-all">
                  <Phone className="w-4 h-4" /> Call Agent
                </a>
                <button onClick={() => setActiveTab('contact')}
                  className="flex items-center gap-2 px-4 py-2.5 gradient-bg text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-all shadow-md shadow-indigo-200">
                  <Mail className="w-4 h-4" /> Message
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { icon: Bed, label: 'Bedrooms', value: p.beds },
                { icon: Bath, label: 'Bathrooms', value: p.baths },
                { icon: Square, label: 'Area', value: `${p.area.toLocaleString()} ft²` },
                { icon: Car, label: 'Garage', value: `${p.garage} Cars` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-indigo-50 rounded-2xl p-4 text-center">
                  <Icon className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                  <div className="text-xl font-black text-gray-900">{value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6">
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                    activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-600 leading-relaxed">{p.description}</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Property Type', value: p.type, icon: Home },
                    { label: 'Year Built', value: p.yearBuilt, icon: Calendar },
                    { label: 'Floor', value: `Floor ${p.floor}`, icon: Zap },
                    { label: 'Pet Friendly', value: p.petFriendly ? 'Yes' : 'No', icon: Activity },
                    { label: 'Furnished', value: p.furnished ? 'Yes' : 'No', icon: Tag },
                    { label: 'Quality', value: p.quality, icon: Star },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="text-sm font-semibold text-gray-800">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Nearby */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Nearby Places</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-blue-50 rounded-xl">
                      <GraduationCap className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                      <div className="text-xl font-black text-blue-700">{p.nearbySchools}</div>
                      <div className="text-xs text-blue-500">Schools</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-xl">
                      <Activity className="w-6 h-6 text-red-600 mx-auto mb-1" />
                      <div className="text-xl font-black text-red-700">{p.nearbyHospitals}</div>
                      <div className="text-xs text-red-500">Hospitals</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-xl">
                      <ShoppingBag className="w-6 h-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xl font-black text-green-700">{p.nearbyMalls}</div>
                      <div className="text-xs text-green-500">Malls</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    ['Property ID', `#NF-${p.id.toString().padStart(4, '0')}`],
                    ['Property Type', p.type],
                    ['Status', p.status === 'rent' ? 'For Rent' : 'For Sale'],
                    ['Price', `${formatPrice(p.price)}${p.priceUnit}`],
                    ['Quality Tier', p.quality],
                    ['Area', `${p.area.toLocaleString()} sq ft`],
                    ['Bedrooms', p.beds],
                    ['Bathrooms', p.baths],
                    ['Garage', `${p.garage} Cars`],
                    ['Floor', p.floor],
                    ['Year Built', p.yearBuilt],
                    ['Furnished', p.furnished ? 'Yes' : 'No'],
                    ['Pet Friendly', p.petFriendly ? 'Yes' : 'No'],
                    ['Verified', p.verified ? 'Yes' : 'No'],
                    ['Rating', `${p.rating}/5.0`],
                    ['Reviews', p.reviews],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-500">{label}</span>
                      <span className="text-sm font-semibold text-gray-800">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'amenities' && (
              <div className="animate-fade-in">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {p.amenities.map(a => (
                    <div key={a} className="flex items-center gap-3 p-3 bg-indigo-50 rounded-xl">
                      <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="animate-fade-in">
                {/* Agent Card */}
                <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-2xl mb-6">
                  <img src={p.agent.avatar} alt={p.agent.name} className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white shadow-md" />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{p.agent.name}</h4>
                    <p className="text-sm text-gray-500">Property Agent</p>
                    <div className="flex items-center gap-3 mt-2">
                      <a href={`tel:${p.agent.phone}`} className="flex items-center gap-1 text-sm text-indigo-600 font-medium hover:underline">
                        <Phone className="w-3.5 h-3.5" />{p.agent.phone}
                      </a>
                    </div>
                  </div>
                </div>
                {/* Contact Form */}
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1">Message Sent!</h4>
                    <p className="text-gray-500 text-sm">The agent will contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContact} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Your Name" required value={contactForm.name}
                        onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                        className="px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-indigo-400 transition-colors" />
                      <input type="email" placeholder="Your Email" required value={contactForm.email}
                        onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                        className="px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-indigo-400 transition-colors" />
                    </div>
                    <textarea placeholder={`I'm interested in ${p.title}. Please contact me with more details.`}
                      rows={4} value={contactForm.message}
                      onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-indigo-400 transition-colors resize-none" />
                    <button type="submit" className="w-full py-3 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-md shadow-indigo-200">
                      Send Message to Agent
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
