import { MapPin, Clock, Star, Heart, ArrowRight, Search, Filter, CheckCircle2, RefreshCw } from 'lucide-react';
import { MOCK_PACKAGES } from '../data/mockData';
import { Link } from 'react-router-dom';

export default function Packages() {
  // Duplicate packages to make the page look fuller for the preview
  const allPackages = [...MOCK_PACKAGES, ...MOCK_PACKAGES.map(p => ({ ...p, id: p.id + '_dup' }))];

  return (
    <div className="flex flex-col pb-20">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" alt="Travel Packages" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b58e6]/80 to-[#7f41f0]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Our Tour Packages</h1>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto opacity-90">
            Explore our wide range of curated tour packages. Whether you're looking for a relaxing beach holiday or an adventurous mountain trek, we have something for everyone.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-1/4 flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm overflow-hidden sticky top-24">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2"><Filter className="h-5 w-5" /> Filters</h3>
                  <button className="text-xs text-blue-600 font-bold hover:underline">Reset</button>
                </div>

                {/* Filter Groups */}
                <div className="flex flex-col gap-6">
                  {/* Destinations Filter */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-3 text-sm">Destination</h4>
                    <div className="flex flex-col gap-2">
                       {['Bali, Indonesia', 'Maldives', 'Tokyo, Japan', 'Santorini, Greece', 'Swiss Alps'].map((dest, i) => (
                         <label key={i} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center justify-center">
                              <input type="checkbox" className="peer w-5 h-5 appearance-none border-2 border-slate-300 rounded cursor-pointer checked:bg-blue-600 checked:border-blue-600 transition-colors" />
                              <CheckCircle2 className="h-3.5 w-3.5 text-white absolute inset-0 m-auto opacity-0 peer-checked:opacity-100 pointer-events-none" />
                            </div>
                            <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{dest}</span>
                         </label>
                       ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-3 text-sm">Review Rating</h4>
                    <div className="flex flex-col gap-2">
                      {[5, 4, 3].map(rating => (
                        <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                           <div className="relative flex items-center justify-center">
                              <input type="radio" name="ratingFilter" className="peer w-5 h-5 appearance-none border-2 border-slate-300 rounded-full cursor-pointer checked:border-blue-600 checked:border-[6px] transition-all" />
                            </div>
                           <div className="flex items-center gap-1">
                             {[...Array(5)].map((_, i) => (
                               <Star key={i} className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
                             ))}
                             <span className="text-sm text-slate-500 ml-1">& Up</span>
                           </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-3 text-sm">Budget</h4>
                    <div className="flex flex-col gap-2">
                      {['Under IDR 5.000.000', 'IDR 5M - IDR 10M', 'IDR 10M - IDR 20M', 'Over IDR 20M'].map((range, i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center justify-center">
                              <input type="checkbox" className="peer w-5 h-5 appearance-none border-2 border-slate-300 rounded cursor-pointer checked:bg-blue-600 checked:border-blue-600 transition-colors" />
                              <CheckCircle2 className="h-3.5 w-3.5 text-white absolute inset-0 m-auto opacity-0 peer-checked:opacity-100 pointer-events-none" />
                            </div>
                            <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{range}</span>
                         </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Grid Area */}
            <div className="flex-1">
              
              {/* Search & Sort Bar */}
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-full md:w-[60%] relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input type="text" placeholder="Search packages, destinations..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium text-sm" />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <span className="text-sm font-semibold text-slate-500 hidden md:block">Sort by:</span>
                  <select className="flex-1 w-full md:w-48 px-4 py-3 bg-slate-50 text-slate-700 rounded-xl text-sm font-semibold outline-none hover:bg-slate-100 transition-colors cursor-pointer border-none appearance-none">
                    <option>Recommended</option>
                    <option>Price: Lowest First</option>
                    <option>Price: Highest First</option>
                    <option>Rating: Highest</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {allPackages.map((pkg, idx) => (
              <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
                {/* Image & Badge */}
                <div className="relative h-48 overflow-hidden p-3 pb-0">
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-6 left-6 bg-yellow-400 text-yellow-950 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded w-fit shadow-sm">
                    {pkg.badge}
                  </div>
                  <button className="absolute top-6 right-6 h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-rose-500 transition-colors">
                    <Heart className="h-4 w-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-slate-900 mb-1.5 line-clamp-1">{pkg.title}</h3>
                  
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{pkg.location}</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs mb-5">
                    <div className="flex items-center gap-1 text-slate-600">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 font-medium text-slate-900">
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                      <span>{pkg.rating} <span className="text-slate-400 font-normal">({pkg.reviews})</span></span>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-slate-900">{pkg.price}</span>
                      <span className="text-xs text-slate-500">/pax</span>
                    </div>
                    <Link to={`/packages/${pkg.id}`} className="w-full text-center px-4 py-2 border border-blue-200 text-blue-600 rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-1.5">
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
             <button className="flex items-center gap-2 px-8 py-3.5 bg-blue-50 text-blue-600 font-bold rounded-full hover:bg-blue-600 hover:text-white transition-colors shadow-sm">
               <RefreshCw className="h-4 w-4" />
               <span>Load More Packages</span>
             </button>
          </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
