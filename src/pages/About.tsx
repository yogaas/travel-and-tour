import { Shield, Plane, History, Award, CheckCircle, Users, Info } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col pb-20">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000" alt="About Us" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b58e6]/80 to-[#7f41f0]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight flex items-center justify-center gap-4">
            <Info className="h-10 w-10 text-blue-300" />
            About Us
          </h1>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto opacity-90">
            We are passionate about creating unforgettable travel experiences and connecting people with the beauty of the world.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Our Story</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Founded in 2015, we started with a simple belief: traveling should be an enriching, stress-free experience that broadens horizons and creates lifelong memories. 
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Over the years, we've grown from a small passionate team to a well-recognized travel agency, helping thousands of travelers explore hidden gems, popular landmarks, and everything in between. We handle the complex logistics so you can focus on the journey.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-slate-700 font-medium">Expertly Curated Itineraries</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-slate-700 font-medium">24/7 Customer Support During Travel</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-slate-700 font-medium">Best Price Guarantee</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <img src="https://images.unsplash.com/photo-1542314831-c6a4d142986f?auto=format&fit=crop&q=80&w=800" alt="Our Team" className="rounded-3xl relative z-10 w-full h-auto object-cover shadow-xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             {[
               { icon: History, value: '10+', label: 'Years Experience' },
               { icon: Plane, value: '5K+', label: 'Tours Completed' },
               { icon: Users, value: '25K+', label: 'Happy Customers' },
               { icon: Award, value: '15', label: 'Awards Won' }
             ].map((stat, i) => (
               <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                 <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
                   <stat.icon className="h-6 w-6" />
                 </div>
                 <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                 <div className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
