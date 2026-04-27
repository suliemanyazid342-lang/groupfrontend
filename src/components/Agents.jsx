import { Star, Phone, Mail, Award } from 'lucide-react';
import { agents } from '../data/properties';

export default function Agents() {
  return (
    <section id="agents" className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4">
            Our Team
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Meet Our <span className="gradient-text">Expert Agents</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
            Professional agents with deep local knowledge, ready to guide you through every step of your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map(agent => (
            <div key={agent.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 text-center group">
              <div className="relative inline-block mb-4">
                <img src={agent.avatar} alt={agent.name}
                  className="w-24 h-24 rounded-2xl object-cover mx-auto ring-4 ring-indigo-50 dark:ring-indigo-900 group-hover:ring-indigo-200 transition-all" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 gradient-bg rounded-full flex items-center justify-center shadow-md">
                  <Award className="w-4 h-4 text-white" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors">{agent.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{agent.role}</p>

              <div className="flex items-center justify-center gap-1 mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className={`w-4 h-4 ${i <= Math.round(agent.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 dark:text-gray-600'}`} />
                ))}
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">{agent.rating}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-indigo-50 dark:bg-indigo-900/40 rounded-xl p-3">
                  <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">{agent.deals}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Deals Closed</div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/40 rounded-xl p-3">
                  <div className="text-xl font-black text-purple-600 dark:text-purple-400">{agent.experience}yr</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Experience</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 justify-center mb-4">
                {agent.specialties.map(s => (
                  <span key={s} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>

              <div className="flex gap-2">
                <a href={`tel:${agent.phone}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border-2 border-indigo-600 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-600 hover:text-white transition-all">
                  <Phone className="w-3.5 h-3.5" /> Call
                </a>
                <a href={`mailto:${agent.email}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 gradient-bg text-white rounded-xl text-xs font-bold hover:opacity-90 transition-all">
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
