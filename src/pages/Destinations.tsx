import { MapPin, Search, Compass, Navigation, ArrowRight, Star } from 'lucide-react';
import { MOCK_DESTINATIONS } from '../data/mockData';
import { Link } from 'react-router-dom';

export default function Destinations() {
  const allDestinations = [...MOCK_DESTINATIONS, ...MOCK_DESTINATIONS.map(d => ({ ...d, id: d.id + '_dup' }))];

  return (
    <div className="flex flex-col pb-20">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000" alt="Destinations" className="w-full h-full object-cover" />
        </div>
         <div className="absolute inset-0 bg-gradient-to-r from-[#2b58e6]/80 to-[#7f41f0]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight flex items-center justify-center gap-4">
             <Compass className="h-10 w-10 text-blue-300" />
             Explore Destinations
          </h1>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto opacity-90">
            From the romantic streets of Paris to the serene beaches of Bali, explore our hand-picked destinations around the world.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          
          {/* Search Region */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <div className="w-full md:w-1/2 relative shadow-sm rounded-full bg-white border border-slate-200">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input type="text" placeholder="Where do you want to go?" className="w-full pl-14 pr-4 py-4 bg-transparent outline-none text-slate-700 font-medium text-lg leading-none" />
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
               {['All', 'Asia', 'Europe', 'America', 'Africa'].map((region, i) => (
                 <button key={i} className={`px-6 py-2.5 rounded-full font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${i === 0 ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600'}`}>
                   {i === 0 && <Navigation className="h-4 w-4" />}
                   {region}
                 </button>
               ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {allDestinations.map((dest, idx) => (
              <Link key={idx} to={`/destinations/${dest.id}`} className="group relative rounded-3xl overflow-hidden block aspect-[4/5] w-full shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 text-white text-xs font-bold flex items-center gap-1">
                   <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                   4.8
                </div>

                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-2xl font-bold text-white mb-1 transform group-hover:-translate-y-2 transition-transform">{dest.name}</h3>
                  <div className="flex items-center gap-1.5 text-blue-200 text-sm font-medium transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <MapPin className="h-4 w-4" />
                    <span>{dest.country}</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                     <span className="text-white text-sm font-medium">15+ Tour Packages</span>
                     <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                        <ArrowRight className="h-4 w-4" />
                     </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}

