import { useParams, Link } from 'react-router-dom';
import { MOCK_PACKAGES } from '../data/mockData';
import { MapPin, Clock, Star, Heart, CheckCircle2, XCircle, Share2, Calendar, Users, Info, ArrowLeft, ArrowRight, Plane, MessageSquare } from 'lucide-react';

export default function PackageDetail() {
  const { id } = useParams();
  const pkg = MOCK_PACKAGES.find(p => p.id === id) || {
    ...MOCK_PACKAGES[0],
    title: "Detail for " + id
  }; // Fallback for dups

  return (
    <div className="flex flex-col pb-20 pt-24 md:pt-28">
      {/* Header Info */}
      <section className="pt-2 pb-8 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          {/* Breadcrumb & Top Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <span className="text-slate-300">/</span>
              <Link to="/packages" className="hover:text-blue-600 transition-colors">Packages</Link>
              <span className="text-slate-300">/</span>
              <span className="text-slate-900 truncate max-w-[200px] sm:max-w-[400px]">{pkg.title}</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-rose-500 px-3 py-1.5 rounded-lg hover:bg-rose-50 transition-colors">
                <Heart className="h-4 w-4" />
                <span>Save</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="md:w-2/3">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Tour Package
                </span>
                <span className="flex items-center gap-1.5 text-slate-600 text-sm font-medium">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-slate-900 font-bold">{pkg.rating}</span> ({pkg.reviews} reviews)
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">{pkg.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-500" />
                  <span>{pkg.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-500" />
                  <span>{pkg.duration}</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/3 flex flex-col md:items-end w-full">
              <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100/50 rounded-3xl p-6 text-left md:text-right w-full md:w-auto shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                   <Plane className="h-16 w-16 -rotate-45" />
                </div>
                <div className="flex flex-row md:flex-col justify-between items-center md:items-end gap-2">
                  <p className="text-slate-500 text-sm font-semibold tracking-wide uppercase flex items-center gap-2">
                    <span className="h-px w-6 bg-blue-200 hidden md:block"></span>
                    Starting from
                  </p>
                  <div className="flex items-baseline gap-1">
                    <div className="text-3xl md:text-4xl font-extrabold text-blue-600 tracking-tight">{pkg.price}</div>
                    <span className="text-sm font-medium text-slate-400">/pax</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-4 md:px-8 mb-16">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[400px] md:h-[500px]">
             <div className="md:col-span-2 row-span-2 rounded-2xl overflow-hidden relative">
               <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
             </div>
             <div className="rounded-2xl overflow-hidden hidden md:block">
               <img src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800" alt="Gallery" className="w-full h-full object-cover" />
             </div>
             <div className="rounded-2xl overflow-hidden hidden md:block">
               <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800" alt="Gallery" className="w-full h-full object-cover" />
             </div>
             <div className="rounded-2xl overflow-hidden hidden md:block">
               <img src="https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&q=80&w=800" alt="Gallery" className="w-full h-full object-cover" />
             </div>
             <div className="rounded-2xl overflow-hidden relative hidden md:block cursor-pointer group">
               <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800" alt="Gallery" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center group-hover:bg-slate-900/50 transition-colors">
                  <span className="text-white font-bold text-lg">+12 Photos</span>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Main Layout */}
      <section className="px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
            
            {/* Left Content */}
            <div className="flex flex-col gap-12">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                   <Info className="h-6 w-6 text-blue-500" />
                   Tour Overview
                </h2>
                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
                  <p className="text-slate-600 leading-relaxed text-lg mb-6">
                    Embark on an unforgettable journey to {pkg.location}. This meticulously planned {pkg.duration} package offers the perfect balance of adventure and relaxation. Discover iconic landmarks, immerse yourself in the local culture, and let us take care of all the details. We prioritize your comfort and safety, providing top-notch guides and luxurious accommodations for a truly premium experience.
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-slate-100">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-slate-900 font-bold mb-1">
                         <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Clock className="h-4 w-4" /></div>
                         Duration
                      </div>
                      <span className="text-slate-600 text-sm">{pkg.duration}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-slate-900 font-bold mb-1">
                         <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Users className="h-4 w-4" /></div>
                         Group Size
                      </div>
                      <span className="text-slate-600 text-sm">2 - 12 People</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-slate-900 font-bold mb-1">
                         <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Calendar className="h-4 w-4" /></div>
                         Season
                      </div>
                      <span className="text-slate-600 text-sm">All Year Round</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-slate-900 font-bold mb-1">
                         <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><MessageSquare className="h-4 w-4" /></div>
                         Languages
                      </div>
                      <span className="text-slate-600 text-sm">English, Local</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Tour Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Visit famous local landmarks",
                    "Professional English-speaking guide",
                    "Comfortable luxury transport",
                    "Premium accommodation",
                    "Customizable daily activities",
                    "Complimentary welcome dinner"
                  ].map((h, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="min-w-6 mt-0.5"><CheckCircle2 className="h-6 w-6 text-blue-500" /></div>
                      <span className="text-slate-700 font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included / Excluded */}
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                       <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                       What's Included
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {["Return Flights", "4-Star Hotel Accommodation", "Daily Breakfast", "Airport Transfers", "Guided City Tour"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-600">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                       <XCircle className="h-5 w-5 text-rose-500" />
                       What's Excluded
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {["Travel Insurance", "Personal Expenses", "Lunch & Dinner", "Visa Fees", "Optional Activities"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-600">
                          <XCircle className="h-4 w-4 text-rose-500" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Itinerary</h2>
                <div className="flex flex-col gap-6 relative before:absolute before:inset-y-0 before:left-[19px] before:w-px before:bg-slate-200">
                  {[
                    { day: "Day 1", title: "Arrival & Welcome", desc: "Arrive at the destination. Pick up by our representative and transfer to the hotel for check-in. Free time to relax or explore the surroundings." },
                    { day: "Day 2", title: "City Highlights Tour", desc: "After breakfast, start a full-day guided tour exploring the most iconic landmarks, including historical sites and cultural centers." },
                    { day: "Day 3", title: "Adventure / Leisure Day", desc: "Choose between optional adventure activities or spend the day relaxing. In the evening, enjoy a sunset cruise with dinner." },
                    { day: "Day 4", title: "Departure", desc: "Enjoy your final breakfast at the hotel. Free time until your transfer to the airport for your departure flight." }
                  ].map((item, i) => (
                    <div key={i} className="relative pl-12">
                      <div className="absolute left-0 top-1 h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold shadow-sm border border-white z-10">
                        {i + 1}
                      </div>
                      <div className="bg-white border border-slate-100 shadow-sm p-6 rounded-2xl">
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">{item.day}</div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="relative">
              <div className="sticky top-24 flex flex-col gap-6">
                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 -mx-6 -mt-6 p-6 rounded-t-3xl mb-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                      <Plane className="h-24 w-24 -rotate-45 transform translate-x-4 -translate-y-4" />
                    </div>
                    <div className="relative z-10">
                      <div className="text-blue-200 text-sm font-semibold tracking-wide uppercase mb-1">Total Price</div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-extrabold">{pkg.price}</span>
                        <span className="text-slate-300 font-medium">/pax</span>
                      </div>
                    </div>
                  </div>

                  <form className="flex flex-col gap-4">
                    <div className="border border-slate-200 rounded-2xl overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                      <div className="flex flex-col gap-1 p-3 border-b border-slate-200 bg-slate-50/50">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest px-1">Travel Date</label>
                        <div className="flex items-center gap-2 px-1">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <input type="date" className="w-full bg-transparent outline-none text-slate-900 font-bold text-sm cursor-pointer" />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 p-3 bg-slate-50/50">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest px-1">Guests</label>
                        <div className="flex items-center gap-2 px-1">
                          <Users className="h-4 w-4 text-blue-600" />
                          <select className="w-full bg-transparent outline-none text-slate-900 font-bold text-sm appearance-none cursor-pointer">
                            <option>2 Adults, 0 Children</option>
                            <option>1 Adult, 0 Children</option>
                            <option>2 Adults, 1 Child</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600 text-sm">Base Price (2x)</span>
                      <span className="text-slate-900 font-semibold">{pkg.price}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600 text-sm">Taxes & Fees</span>
                      <span className="text-slate-900 font-semibold text-sm">Included</span>
                    </div>
                    <div className="flex items-center justify-between py-3 mb-2">
                      <span className="text-slate-900 font-bold">Total</span>
                      <span className="text-blue-600 font-bold text-lg">{pkg.price}</span>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors text-base shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)]">
                      <span>Reserve Now</span>
                      <ArrowRight className="h-4 w-4 mt-0.5" />
                    </button>
                    
                    <p className="text-center text-xs text-slate-500 mt-2 font-medium">You won't be charged yet</p>

                    <div className="mt-2 pt-4 border-t border-slate-100">
                      <button type="button" className="w-full bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-all text-sm flex items-center justify-center gap-2">
                        <MessageSquare className="h-4 w-4 text-slate-400" />
                        <span>Contact Agent</span>
                      </button>
                    </div>
                  </form>
                </div>
                
                <div className="flex items-start gap-3 bg-emerald-50 rounded-2xl p-4 border border-emerald-100 shadow-sm">
                   <div className="bg-emerald-100 p-2 rounded-full text-emerald-600 shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-bold text-emerald-900">Book with Confidence</span>
                      <span className="text-xs text-emerald-700 mt-0.5 leading-relaxed">Free cancellation up to 48 hours before the trip. No hidden fees.</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
