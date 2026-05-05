import { ArrowRight, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_DESTINATIONS } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Destinations() {
  const [page, setPage] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(MOCK_DESTINATIONS.length / itemsPerPage);

  const nextPage = () => setPage((p) => (p + 1) % totalPages);
  const prevPage = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  const currentItems = MOCK_DESTINATIONS.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  return (
    <section className="col-span-1 relative w-full">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Featured Destinations</h2>
        <Link to="/destinations" className="hidden md:flex items-center gap-1.5 text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors">
          View All Destinations <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

       <button onClick={prevPage} className="hidden xl:flex absolute -left-5 top-1/2 mt-4 h-8 w-8 bg-white rounded-full shadow-md items-center justify-center text-slate-600 hover:text-blue-600 transition-colors z-20">
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button onClick={nextPage} className="hidden xl:flex absolute -right-5 top-1/2 mt-4 h-8 w-8 bg-white rounded-full shadow-md items-center justify-center text-slate-600 hover:text-blue-600 transition-colors z-20">
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[320px]">
        {currentItems.map((dest) => (
          <Link key={dest.id} to={`/destinations/${dest.id}`} className="group relative rounded-xl overflow-hidden block h-full w-full">
            <img 
              src={dest.image} 
              alt={dest.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent"></div>
            
            {/* Content */}
            <div className="absolute bottom-0 left-0 p-4">
              <h3 className="text-lg font-bold text-white mb-0.5">{dest.name}</h3>
              <div className="flex items-center gap-1 text-slate-200 text-xs">
                <MapPin className="h-3 w-3" />
                <span>{dest.country}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
