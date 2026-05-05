import { useParams, Link } from 'react-router-dom';
import { MOCK_DESTINATIONS, MOCK_PACKAGES } from '../data/mockData';
import { MapPin, ArrowRight, Camera, Navigation, Coffee, Star, Heart, FileText, ChevronRight, Info, Compass } from 'lucide-react';

export default function DestinationDetail() {
  const { id } = useParams();
  const destination = MOCK_DESTINATIONS.find(d => d.id === id) || {
    ...MOCK_DESTINATIONS[0],
    name: "Detail for " + id
  }; // Fallback for dups

  // Find related tours
  const relatedPackages = MOCK_PACKAGES.slice(0, 3);

  return (
    <div className="flex flex-col pb-20">
      {/* Hero Banner */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        </div>
        
        <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10 w-full pt-20 pb-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm font-medium text-white/80 mb-6 drop-shadow-md">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-bold">{destination.name}</span>
          </div>

          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-blue-400 font-bold tracking-widest uppercase mb-4 drop-shadow-md">
              <MapPin className="h-5 w-5" />
              {destination.country}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg leading-tight">
              {destination.name}
            </h1>
            <p className="text-xl text-slate-200 leading-relaxed drop-shadow-md max-w-2xl font-medium">
              Discover the magic of {destination.name}. A breathtaking destination offering a mix of rich culture, stunning landscapes, and unforgettable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 md:px-8 -mt-16 relative z-20">
        <div className="container mx-auto max-w-7xl">
          
          {/* Quick Stats */}
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-6 justify-center mb-16 max-w-4xl mx-auto">
             <div className="flex items-center gap-3 text-left w-full">
                <div className="bg-blue-50 text-blue-600 h-12 w-12 rounded-full flex items-center justify-center shrink-0">
                  <Navigation className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Best Time</h4>
                  <p className="text-xs text-slate-500">May - Sep</p>
                </div>
             </div>
             <div className="flex items-center gap-3 text-left w-full">
                <div className="bg-purple-50 text-purple-600 h-12 w-12 rounded-full flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Visas</h4>
                  <p className="text-xs text-slate-500">Check online</p>
                </div>
             </div>
             <div className="flex items-center gap-3 text-left w-full">
                <div className="bg-orange-50 text-orange-600 h-12 w-12 rounded-full flex items-center justify-center shrink-0">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Tours</h4>
                  <p className="text-xs text-slate-500">20+ Spots</p>
                </div>
             </div>
             <div className="flex items-center gap-3 text-left w-full">
                <div className="bg-emerald-50 text-emerald-600 h-12 w-12 rounded-full flex items-center justify-center shrink-0">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Food</h4>
                  <p className="text-xs text-slate-500">Must Try</p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Content */}
            <div className="lg:col-span-2 flex flex-col gap-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Info className="h-6 w-6 text-blue-500" />
                  About {destination.name}
                </h2>
                <div className="prose prose-lg text-slate-600 max-w-none bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <p>
                    {destination.name} is one of the most sought-after travel destinations in the world. Known for its incredible scenery, welcoming locals, and deep historical roots, it provides an authentic experience unlike any other. 
                  </p>
                  <p className="mt-4">
                    Whether you are an adventure seeker looking to hike its massive trails, a history buff exploring ancient ruins, or someone who just wants to relax by the serene landscapes, this place has it all. The vibrant culture is reflected in its local markets, traditional festivals, and world-class cuisine.
                  </p>
                </div>
              </div>

              {/* Must Visit Places Grid */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-blue-500" />
                  Top Places to Visit
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {['Iconic Landmark 1', 'Historic Center', 'Natural Reserve', 'Local Cultural Market'].map((place, i) => (
                    <div key={i} className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer">
                      <img src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000}?auto=format&fit=crop&q=80&w=600`} alt={place} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                        <h4 className="text-white font-bold text-lg">{place}</h4>
                        <div className="flex items-center gap-1 text-white/80 text-xs mt-1">
                           <MapPin className="h-3 w-3" />
                           {destination.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar - Tours */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Compass className="h-6 w-6 text-blue-500" />
                Tours in {destination.name}
              </h2>
              <div className="flex flex-col gap-6">
                {relatedPackages.map((pkg) => (
                  <Link key={pkg.id} to={`/packages/${pkg.id}`} className="flex flex-col sm:flex-row gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden shrink-0 relative">
                      <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-950 text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                        {pkg.rating} <Star className="h-2 w-2 inline fill-yellow-950" />
                      </div>
                    </div>
                    <div className="flex flex-col py-1">
                      <h4 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">{pkg.title}</h4>
                      <p className="text-xs text-slate-500 mb-2">{pkg.duration}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="font-bold text-blue-600">{pkg.price}</span>
                        <div className="h-6 w-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                          <ArrowRight className="h-3 w-3" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <Link to="/packages" className="mt-6 w-full py-3 bg-slate-50 text-blue-600 font-bold rounded-xl border border-slate-200 flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors">
                View All Tours
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
