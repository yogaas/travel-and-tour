import { Star, Quote, ChevronLeft, ChevronRight, Palmtree, Compass } from 'lucide-react';
import { MOCK_TESTIMONIALS } from '../../data/mockData';

export default function Testimonials() {
  return (
    <section className="px-4 md:px-8 py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 text-slate-200/50 -rotate-12">
        <Compass className="w-48 h-48" />
      </div>
      <div className="absolute -bottom-10 right-10 text-slate-200/50 rotate-12">
        <Palmtree className="w-64 h-64" />
      </div>
      <div className="absolute top-20 right-40 opacity-10">
         <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" />
         </svg>
      </div>
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">What Our Travelers Say</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Read some amazing stories from our clients around the world.</p>
        </div>

        <div className="relative">
          {/* Fake Slider Arrows */}
          <button className="hidden xl:flex absolute -left-16 top-1/2 -translate-y-1/2 h-12 w-12 bg-white rounded-full shadow-lg items-center justify-center text-slate-400 hover:text-blue-600 transition-colors z-20 hover:scale-105">
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button className="hidden xl:flex absolute -right-16 top-1/2 -translate-y-1/2 h-12 w-12 bg-white rounded-full shadow-lg items-center justify-center text-slate-400 hover:text-blue-600 transition-colors z-20 hover:scale-105">
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col h-full gap-4 relative">
                 <div className="flex items-start gap-4 mb-2">
                   <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                   <div>
                     <h4 className="font-bold text-slate-900 text-sm mb-1">{testimonial.name}</h4>
                     <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3.5 w-3.5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
                        ))}
                     </div>
                   </div>
                 </div>
                 
                 <p className="text-slate-600 text-sm leading-relaxed flex-1">
                    {testimonial.text}
                 </p>
                 
                 <div className="mt-2 text-xs font-medium text-slate-400">
                   {testimonial.package}
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
