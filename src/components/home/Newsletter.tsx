import { Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="w-full bg-gradient-to-r from-[#2b58e6] to-[#7f41f0] py-10 relative z-10">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white relative">
          
          <div className="flex items-center gap-6 md:w-3/5 z-10">
            <div className="hidden sm:flex shrink-0 -mt-2">
               <Send className="h-10 w-10 text-white transform -rotate-12 fill-white/10" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-[26px] md:text-3xl font-bold mb-1.5 leading-tight tracking-tight">Get Travel Inspiration & Exclusive Deals</h2>
              <p className="text-white/90 text-[13px] md:text-sm">Subscribe our newsletter and never miss our best offers</p>
            </div>
          </div>

          <div className="w-full md:w-[45%] z-10">
            <form className="flex w-full bg-white p-1.5 md:p-2 rounded-full shadow-md" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 w-full bg-transparent px-5 py-2.5 md:py-3 outline-none text-slate-800 text-[13px] md:text-sm placeholder:text-slate-400"
                required
              />
              <button 
                type="submit" 
                className="bg-[#facc15] hover:bg-yellow-500 text-slate-900 font-bold px-8 py-2.5 md:py-3 rounded-full transition-colors shrink-0 text-[13px] md:text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
