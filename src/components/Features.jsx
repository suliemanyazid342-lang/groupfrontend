const features = [
  { icon: '🥽', title: 'Virtual 3D Tours', desc: 'Explore every room from your couch with immersive 360° virtual tours before visiting in person.' },
  { icon: '🛡️', title: 'Verified Listings', desc: 'Every property is personally verified by our team for accuracy, safety, and legal compliance.' },
  { icon: '⚡', title: 'Instant Booking', desc: 'Schedule visits and sign digital agreements in minutes. No paperwork, no delays.' },
  { icon: '📊', title: 'Market Insights', desc: 'Real-time price trends, neighborhood analytics, and investment forecasts at your fingertips.' },
  { icon: '🕐', title: '24/7 Support', desc: 'Our dedicated support team is available around the clock to assist you at every step.' },
  { icon: '🤝', title: 'Expert Agents', desc: '320+ certified agents with deep local knowledge ready to find your perfect match.' },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4">
            Why NestFinder
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
            The Smarter Way to Find <span className="gradient-text">Your Home</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            We combine cutting-edge technology with local expertise to deliver the best real estate experience in the industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((f, i) => (
            <div key={i} className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 dark:bg-gray-800 hover:border-indigo-200 dark:hover:border-indigo-500 hover:shadow-xl hover:shadow-indigo-50 dark:hover:shadow-indigo-900/20 transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">{f.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Big CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl hero-bg p-10 sm:p-16 text-center">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-600/30 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Ready to Find Your <span className="gradient-text">Perfect Home?</span>
            </h3>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Join over 8,400 happy clients who found their dream property with NestFinder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#listings"
                className="px-8 py-4 gradient-bg text-white rounded-2xl font-bold text-lg hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-indigo-500/40">
                🔍 Browse Properties
              </a>
              <a href="#contact"
                className="px-8 py-4 glass text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all border border-white/30">
                📞 Talk to an Agent
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
