import { motion } from 'motion/react';
import { MapPin, Calendar, DollarSign, Search } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=2000" 
          alt="Beautiful beach in Bali" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/40"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-8 mx-auto max-w-7xl flex flex-col items-start mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
            Explore The World <br />
            Create <span className="text-yellow-400 italic font-serif">Memories</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-xl leading-relaxed">
            Find and book the best tour packages around the world with Travelora.
          </p>
        </motion.div>
      </div>

      {/* Floating Search Bar */}
      <div className="absolute -bottom-16 left-0 right-0 z-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl md:rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.08)] p-4 md:p-3 flex flex-col md:flex-row items-center gap-4 w-full"
          >
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-full cursor-pointer transition-colors border-b md:border-b-0 border-slate-100 last:border-0 pb-4 md:pb-2">
              <MapPin className="h-6 w-6 text-blue-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-900">Where to?</span>
                <input type="text" placeholder="Search destinations" className="text-sm text-slate-500 bg-transparent outline-none w-full" />
              </div>
            </div>
            
            <div className="hidden md:block w-px h-12 bg-slate-200"></div>
            
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-full cursor-pointer transition-colors border-b md:border-b-0 border-slate-100 last:border-0 pb-4 md:pb-2">
              <Calendar className="h-6 w-6 text-blue-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-900">Check In</span>
                <input type="text" placeholder="Add date" className="text-sm text-slate-500 bg-transparent outline-none w-full" />
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-slate-200"></div>

             <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-full cursor-pointer transition-colors border-b md:border-b-0 border-slate-100 last:border-0 pb-4 md:pb-2">
              <Calendar className="h-6 w-6 text-blue-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-900">Check Out</span>
                <input type="text" placeholder="Add date" className="text-sm text-slate-500 bg-transparent outline-none w-full" />
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-slate-200"></div>

            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-full cursor-pointer transition-colors pb-4 md:pb-2">
              <DollarSign className="h-6 w-6 text-blue-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-900">Budget</span>
                <select className="text-sm text-slate-500 bg-transparent outline-none w-full cursor-pointer appearance-none">
                  <option value="">Select budget</option>
                  <option value="low">Under $1,000</option>
                  <option value="med">$1,000 - $3,000</option>
                  <option value="high">Over $3,000</option>
                </select>
              </div>
            </div>

            <button className="w-full md:w-auto mt-2 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-4 md:py-4 flex items-center justify-center gap-2 font-semibold shadow-md shadow-blue-600/20 transition-all ml-auto shrink-0">
              <span>Search Now</span>
              <Search className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
