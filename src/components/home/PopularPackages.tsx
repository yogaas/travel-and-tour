import { MapPin, Star, Clock, Heart, ArrowRight } from 'lucide-react';
import { MOCK_PACKAGES } from '../../data/mockData';
import { Link } from 'react-router-dom';

export default function PopularPackages() {
  return (
    <section className="pt-16 pb-16 px-4 md:px-8">
      <div className="container mx-auto max-w-7xl relative">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Popular Tour Packages</h2>
          <Link to="/packages" className="hidden md:flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors">
            View All Packages <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Carousel Arrow */}
        <button className="hidden xl:flex absolute -right-6 top-1/2 mt-4 h-10 w-10 bg-white rounded-full shadow-md items-center justify-center text-blue-600 hover:text-white hover:bg-blue-600 transition-colors z-20">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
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
        
        <Link to="/packages" className="md:hidden mt-8 flex items-center justify-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors w-full border border-blue-200 rounded-full py-3">
          View All Packages <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
