import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, MapPin, Home, DollarSign, ChevronDown, ChevronLeft, ChevronRight, Play, Pause, Bed, Bath, Maximize } from 'lucide-react';
import { useApp } from '../context/AppContext';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=90&auto=format&fit=crop',
    location: 'Beverly Hills, CA',
    title: 'Luxury Modern Villa',
    price: '$4,200,000',
    beds: 5, baths: 4, sqft: '6,200',
    tag: 'For Sale',
    tagColor: 'bg-emerald-500',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=90&auto=format&fit=crop',
    location: 'Miami Beach, FL',
    title: 'Oceanfront Dream Home',
    price: '$8,500/mo',
    beds: 4, baths: 3, sqft: '4,800',
    tag: 'For Rent',
    tagColor: 'bg-blue-500',
  },
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=90&auto=format&fit=crop',
    location: 'Malibu, CA',
    title: 'Cliffside Paradise Estate',
    price: '$12,750,000',
    beds: 6, baths: 5, sqft: '8,400',
    tag: 'For Sale',
    tagColor: 'bg-emerald-500',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90&auto=format&fit=crop',
    location: 'Aspen, CO',
    title: 'Mountain Retreat Chalet',
    price: '$3,100,000',
    beds: 4, baths: 3, sqft: '3,900',
    tag: 'For Sale',
    tagColor: 'bg-emerald-500',
  },
  {
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1920&q=90&auto=format&fit=crop',
    location: 'Manhattan, NY',
    title: 'Penthouse Sky Residence',
    price: '$15,200/mo',
    beds: 3, baths: 2, sqft: '2,600',
    tag: 'For Rent',
    tagColor: 'bg-blue-500',
  },
];

const stats = [
  { label: 'Properties', target: 12500, suffix: '+' },
  { label: 'Happy Clients', target: 8400, suffix: '+' },
  { label: 'Expert Agents', target: 320, suffix: '+' },
  { label: 'Satisfaction', target: 98, suffix: '%' },
];

const propertyTypes = ['Apartment', 'Villa', 'House', 'Studio', 'Penthouse', 'Townhouse'];
const priceRanges = [
  { label: 'Any Price', value: '' },
  { label: 'Under $1,000/mo', value: '0-1000' },
  { label: '$1,000 – $2,500/mo', value: '1000-2500' },
  { label: '$2,500 – $5,000/mo', value: '2500-5000' },
  { label: '$5,000+/mo', value: '5000-99999' },
  { label: 'Under $500K', value: '0-500000' },
  { label: '$500K – $1M', value: '500000-1000000' },
  { label: '$1M – $3M', value: '1000000-3000000' },
  { label: '$3M+', value: '3000000-99999999' },
];

function AnimatedNumber({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, 2000 / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref} className="text-3xl font-black text-white">{count.toLocaleString()}{suffix}</span>;
}

export default function Hero() {
  const { setSearchQuery, setActiveTab, setFilters, activeTab } = useApp();
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [direction, setDirection] = useState('next');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [localType, setLocalType] = useState('');
  const [localPrice, setLocalPrice] = useState('');
  const [imageLoaded, setImageLoaded] = useState({});
  const intervalRef = useRef(null);
  const DURATION = 5000;

  const goTo = useCallback((index, dir = 'next') => {
    if (isTransitioning) return;
    setDirection(dir);
    setPrev(current);
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => { setPrev(null); setIsTransitioning(false); }, 800);
  }, [current, isTransitioning]);

  const goNext = useCallback(() => {
    goTo((current + 1) % slides.length, 'next');
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, 'prev');
  }, [current, goTo]);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(goNext, DURATION);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, goNext]);

  const handleSearch = () => {
    setSearchQuery(localSearch);
    if (localType) setFilters(f => ({ ...f, type: localType }));
    if (localPrice) {
      const [min, max] = localPrice.split('-');
      setFilters(f => ({ ...f, minPrice: min, maxPrice: max }));
    }
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  const slide = slides[current];
  const prevSlide = prev !== null ? slides[prev] : null;

  const getSlideClass = (isEntering) => {
    if (!isEntering) {
      return direction === 'next'
        ? 'animate-slide-out-left'
        : 'animate-slide-out-right';
    }
    return direction === 'next'
      ? 'animate-slide-in-right'
      : 'animate-slide-in-left';
  };

  return (
    <>
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(8%) scale(1.04); opacity: 0; }
          to   { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-8%) scale(1.04); opacity: 0; }
          to   { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes slideOutLeft {
          from { transform: translateX(0) scale(1); opacity: 1; }
          to   { transform: translateX(-8%) scale(1.04); opacity: 0; }
        }
        @keyframes slideOutRight {
          from { transform: translateX(0) scale(1); opacity: 1; }
          to   { transform: translateX(8%) scale(1.04); opacity: 0; }
        }
        @keyframes kenBurns {
          from { transform: scale(1); }
          to   { transform: scale(1.08); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .animate-slide-in-right  { animation: slideInRight 0.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .animate-slide-in-left   { animation: slideInLeft  0.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .animate-slide-out-left  { animation: slideOutLeft  0.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .animate-slide-out-right { animation: slideOutRight 0.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .ken-burns { animation: kenBurns 6s ease-in-out forwards; }
        .fade-up-1 { animation: fadeUp 0.7s 0.1s ease both; }
        .fade-up-2 { animation: fadeUp 0.7s 0.25s ease both; }
        .fade-up-3 { animation: fadeUp 0.7s 0.4s ease both; }
        .fade-up-4 { animation: fadeUp 0.7s 0.55s ease both; }
        .progress-bar { animation: progressBar ${DURATION}ms linear forwards; }
        .slide-card-info { backdrop-filter: blur(16px); background: rgba(0,0,0,0.45); }
      `}</style>

      <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">

        {/* ── SLIDES ── */}
        <div className="absolute inset-0">
          {/* Exiting slide */}
          {prevSlide && (
            <div key={`prev-${prev}`} className={`absolute inset-0 ${getSlideClass(false)}`}>
              <img
                src={prevSlide.image}
                alt={prevSlide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80" />
            </div>
          )}

          {/* Entering slide */}
          <div key={`curr-${current}`} className={`absolute inset-0 ${isTransitioning ? getSlideClass(true) : ''}`}>
            <img
              src={slide.image}
              alt={slide.title}
              onLoad={() => setImageLoaded(p => ({ ...p, [current]: true }))}
              className={`w-full h-full object-cover ${imageLoaded[current] && !isTransitioning ? 'ken-burns' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
          </div>
        </div>


        {/* ── MAIN CONTENT ── */}
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-8">

          {/* Slide property info card — top left */}
          <div key={`info-${current}`} className="fade-up-1 mb-6 inline-flex flex-col gap-2 max-w-sm">
            <span className={`self-start px-3 py-1 rounded-full text-xs font-bold text-white ${slide.tagColor}`}>
              {slide.tag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow-lg">
              {slide.title}
            </h2>
            <div className="flex items-center gap-1.5 text-white/80 text-sm">
              <MapPin className="w-4 h-4 text-indigo-300 shrink-0" />
              {slide.location}
            </div>
            <div className="flex items-center gap-4 mt-1">
              <div className="slide-card-info flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-xs font-semibold">
                <Bed className="w-3.5 h-3.5 text-indigo-300" /> {slide.beds} Beds
              </div>
              <div className="slide-card-info flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-xs font-semibold">
                <Bath className="w-3.5 h-3.5 text-purple-300" /> {slide.baths} Baths
              </div>
              <div className="slide-card-info flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-xs font-semibold">
                <Maximize className="w-3.5 h-3.5 text-pink-300" /> {slide.sqft} ft²
              </div>
            </div>
            <div className="text-2xl font-black text-white mt-1 drop-shadow-lg">{slide.price}</div>
          </div>

          {/* Headline */}
          <div key={`headline-${current}`} className="fade-up-2 text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white/90 text-sm font-medium mb-5">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              #1 Real Estate Platform — 12,500+ Properties Listed
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-4">
              Find Your{' '}
              <span className="gradient-text">Dream Home</span>
              <br />
              <span className="text-white/90">Rent or Buy Today</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
              Discover thousands of premium properties with advanced search, virtual tours, and expert agents ready to guide you home.
            </p>
          </div>

          {/* Search Box */}
          <div key={`search-${current}`} className="fade-up-3 max-w-4xl mx-auto w-full">
            {/* Tabs */}
            <div className="flex justify-center gap-1 mb-4">
              {['all', 'rent', 'buy'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 capitalize ${
                    activeTab === tab
                      ? 'gradient-bg text-white shadow-lg shadow-indigo-500/40 scale-105'
                      : 'glass text-white/80 hover:text-white hover:bg-white/20'
                  }`}
                >
                  {tab === 'all' ? 'All Properties' : tab === 'rent' ? 'For Rent' : 'For Sale'}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="glass rounded-2xl p-3 flex flex-col sm:flex-row gap-3 shadow-2xl">
              <div className="flex-1 flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 hover:bg-white/15 transition-colors">
                <MapPin className="w-5 h-5 text-indigo-300 shrink-0" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={e => setLocalSearch(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                  placeholder="City, neighborhood, address..."
                  className="bg-transparent text-white placeholder-white/50 text-sm w-full focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 hover:bg-white/15 transition-colors min-w-[160px]">
                <Home className="w-5 h-5 text-indigo-300 shrink-0" />
                <select
                  value={localType}
                  onChange={e => setLocalType(e.target.value)}
                  className="bg-transparent text-white text-sm w-full focus:outline-none cursor-pointer"
                >
                  <option value="" className="text-gray-900">Property Type</option>
                  {propertyTypes.map(t => <option key={t} value={t} className="text-gray-900">{t}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 hover:bg-white/15 transition-colors min-w-[160px]">
                <DollarSign className="w-5 h-5 text-indigo-300 shrink-0" />
                <select
                  value={localPrice}
                  onChange={e => setLocalPrice(e.target.value)}
                  className="bg-transparent text-white text-sm w-full focus:outline-none cursor-pointer"
                >
                  {priceRanges.map(r => <option key={r.value} value={r.value} className="text-gray-900">{r.label}</option>)}
                </select>
              </div>
              <button
                onClick={handleSearch}
                className="gradient-bg text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 hover:opacity-90 hover:scale-105 transition-all shadow-lg shadow-indigo-500/40 whitespace-nowrap"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>

            {/* Quick searches */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <span className="text-white/50 text-sm">Popular:</span>
              {['New York', 'Los Angeles', 'Miami', 'Austin', 'Seattle'].map(city => (
                <button
                  key={city}
                  onClick={() => { setLocalSearch(city); setSearchQuery(city); document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="text-sm text-white/70 hover:text-white underline underline-offset-2 transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div key={`stats-${current}`} className="fade-up-4 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12 w-full">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <AnimatedNumber target={stat.target} suffix={stat.suffix} />
                <p className="text-white/60 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── SLIDE CONTROLS ── */}
        {/* Prev / Next arrows */}
        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Play / Pause + dot indicators */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(p => !p)}
            className="w-9 h-9 glass rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? 'next' : 'prev')}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 h-3 gradient-bg shadow-lg shadow-indigo-500/50' : 'w-3 h-3 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <span className="text-white/50 text-xs font-medium tabular-nums">
            {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors animate-bounce">
          <a href="#listings" className="flex flex-col items-center gap-1">
            <span className="text-xs">Explore</span>
            <ChevronDown className="w-5 h-5" />
          </a>
        </div>

        {/* Slide counter — bottom right */}
        <div className="absolute bottom-6 right-6 z-20 glass px-3 py-1.5 rounded-xl text-white/70 text-xs font-medium">
          {slides[current].location}
        </div>
      </section>
    </>
  );
}
