import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { properties as allProperties } from '../data/properties';
import { tokenStore, userAPI, favoritesAPI } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [user, setUserState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nestfinder_user')); } catch { return null; }
  });
  const [favorites, setFavorites] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [authModal, setAuthModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [filters, setFilters] = useState({ type: '', minPrice: '', maxPrice: '', beds: '', baths: '', quality: '', amenities: [] });
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(6);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // Restore session on mount
  useEffect(() => {
    if (tokenStore.get() && user) {
      userAPI.getMe()
        .then(({ user: fresh, favorites: favs }) => {
          setUserState(fresh);
          localStorage.setItem('nestfinder_user', JSON.stringify(fresh));
          setFavorites(favs || []);
        })
        .catch(() => {
          tokenStore.clear();
          setUserState(null);
        });
    }
  }, []);

  // Listen for forced logout (token refresh failure)
  useEffect(() => {
    const handler = () => { setUserState(null); setFavorites([]); };
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const setUser = useCallback((userData) => {
    setUserState(userData);
    if (userData) localStorage.setItem('nestfinder_user', JSON.stringify(userData));
    else { localStorage.removeItem('nestfinder_user'); setFavorites([]); }
  }, []);

  const logout = useCallback(async () => {
    try { await import('../services/api').then(m => m.authAPI.logout(tokenStore.getRefresh())); } catch {}
    tokenStore.clear();
    setUser(null);
    showToast('Logged out successfully', 'info');
  }, [setUser, showToast]);

  const toggleFavorite = useCallback(async (id) => {
    if (!user) { showToast('Please login to save favorites', 'error'); return; }
    const exists = favorites.includes(id);
    setFavorites(prev => exists ? prev.filter(f => f !== id) : [...prev, id]);
    showToast(exists ? 'Removed from favorites' : 'Added to favorites ❤️', exists ? 'info' : 'success');
    try {
      if (exists) await favoritesAPI.remove(id);
      else await favoritesAPI.add(id);
    } catch {
      setFavorites(prev => exists ? [...prev, id] : prev.filter(f => f !== id));
      showToast('Failed to update favorites', 'error');
    }
  }, [favorites, user, showToast]);

  const toggleCompare = useCallback((id) => {
    setCompareList(prev => {
      if (prev.includes(id)) return prev.filter(c => c !== id);
      if (prev.length >= 3) { showToast('Max 3 properties to compare', 'error'); return prev; }
      showToast('Added to compare list', 'success');
      return [...prev, id];
    });
  }, [showToast]);

  const filteredProperties = allProperties.filter(p => {
    const matchTab = activeTab === 'all' || p.status === activeTab;
    const matchSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = !filters.type || p.type === filters.type;
    const matchMin = !filters.minPrice || p.price >= Number(filters.minPrice);
    const matchMax = !filters.maxPrice || p.price <= Number(filters.maxPrice);
    const matchBeds = !filters.beds || p.beds >= Number(filters.beds);
    const matchBaths = !filters.baths || p.baths >= Number(filters.baths);
    const matchQuality = !filters.quality || p.quality === filters.quality;
    const matchAmenities = filters.amenities.length === 0 || filters.amenities.every(a => p.amenities.includes(a));
    return matchTab && matchSearch && matchType && matchMin && matchMax && matchBeds && matchBaths && matchQuality && matchAmenities;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'newest') return b.yearBuilt - a.yearBuilt;
    if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    return 0;
  });

  return (
    <AppContext.Provider value={{
      favorites, toggleFavorite,
      compareList, toggleCompare,
      selectedProperty, setSelectedProperty,
      authModal, setAuthModal,
      user, setUser, logout,
      authLoading, setAuthLoading,
      toast, showToast,
      searchQuery, setSearchQuery,
      activeTab, setActiveTab,
      filters, setFilters,
      sortBy, setSortBy,
      viewMode, setViewMode,
      visibleCount, setVisibleCount,
      filteredProperties,
      allProperties,
      darkMode, setDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
