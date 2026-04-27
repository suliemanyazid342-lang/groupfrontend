import { useState, useEffect } from 'react';
import { Home, Menu, X, Heart, GitCompare, User, Sun, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Listings', href: '#listings' },
  { label: 'Why Us', href: '#features' },
  { label: 'Agents', href: '#agents' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { favorites, compareList, setAuthModal, user, logout, darkMode, setDarkMode } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => logout();

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-lg shadow-indigo-100/50 dark:shadow-black/30' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-black tracking-tight ${scrolled ? 'text-gray-900 dark:text-white' : 'text-white'}`}>
              Nest<span className="gradient-text">Finder</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeLink === link.href
                      ? 'bg-indigo-600 text-white'
                      : scrolled
                        ? 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/40'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(d => !d)}
              className={`p-2 rounded-lg transition-all ${scrolled ? 'text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:text-indigo-600' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Favorites */}
            <button
              onClick={() => document.getElementById('listings').scrollIntoView({ behavior: 'smooth' })}
              className={`relative p-2 rounded-lg transition-all ${scrolled ? 'text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:text-indigo-600' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
              title="Favorites"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Compare */}
            {compareList.length > 0 && (
              <button className="relative p-2 rounded-lg text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-all" title="Compare">
                <GitCompare className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {compareList.length}
                </span>
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 dark:bg-indigo-900/40 rounded-lg">
                  <div className="w-7 h-7 gradient-bg rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-red-500 transition-colors px-2">
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setAuthModal('login')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${
                    scrolled
                    ? 'border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white'
                      : 'border-white/60 text-white hover:bg-white hover:text-indigo-600'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setAuthModal('signup')}
                  className="px-4 py-2 rounded-lg text-sm font-semibold gradient-bg text-white hover:opacity-90 shadow-lg shadow-indigo-200 transition-all hover:scale-105"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-700 dark:text-gray-200' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-t border-gray-100 dark:border-gray-700 shadow-xl animate-slide-up">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:text-indigo-600 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex gap-2 border-t border-gray-100 dark:border-gray-700">
              <button onClick={() => { setAuthModal('login'); setMenuOpen(false); }}
                className="flex-1 py-2.5 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold text-sm hover:bg-indigo-600 hover:text-white transition-all">
                Login
              </button>
              <button onClick={() => { setAuthModal('signup'); setMenuOpen(false); }}
                className="flex-1 py-2.5 gradient-bg text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-all">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
