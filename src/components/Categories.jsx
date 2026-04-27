import { Building2, Umbrella, Home, Sofa, Building, Warehouse } from 'lucide-react';
import { useApp } from '../context/AppContext';

const categories = [
  { icon: Building2, label: 'Apartments', count: '2,340', type: 'Apartment', color: 'from-blue-500 to-indigo-600' },
  { icon: Umbrella, label: 'Villas', count: '1,120', type: 'Villa', color: 'from-purple-500 to-pink-600' },
  { icon: Home, label: 'Houses', count: '3,450', type: 'House', color: 'from-green-500 to-teal-600' },
  { icon: Sofa, label: 'Studios', count: '890', type: 'Studio', color: 'from-amber-500 to-orange-600' },
  { icon: Building, label: 'Penthouses', count: '340', type: 'Penthouse', color: 'from-rose-500 to-red-600' },
  { icon: Warehouse, label: 'Townhouses', count: '670', type: 'Townhouse', color: 'from-cyan-500 to-blue-600' },
];

export default function Categories() {
  const { setFilters, setActiveTab } = useApp();

  const handleClick = (type) => {
    setFilters(f => ({ ...f, type }));
    setActiveTab('all');
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4">
            Browse Categories
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Browse by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">Find the perfect property type that suits your lifestyle</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(({ icon: Icon, label, count, type, color }) => (
            <button key={type} onClick={() => handleClick(type)}
              className="group p-6 rounded-2xl border-2 border-gray-100 dark:border-gray-700 dark:bg-gray-800 hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
              <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors">{label}</h3>
              <p className="text-sm text-gray-400 dark:text-gray-500">{count} listings</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
