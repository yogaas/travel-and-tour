import { MapPin, Phone, Mail, Send, Clock, Headphones } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col pb-20">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&q=80&w=2000" alt="Contact Us" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b58e6]/80 to-[#7f41f0]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight flex items-center justify-center gap-4">
            <Headphones className="h-10 w-10 text-blue-300" />
            Contact Us
          </h1>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto opacity-90">
            Have a question or need help planning your trip? We're here for you. Reach out to our team today!
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Get In Touch</h2>
                <p className="text-slate-600 mb-8">
                  Whether you're looking for answers, would like to solve a problem, or just want to let us know how we did, you'll find many ways to contact us right here.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
                  <div className="h-10 w-10 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Our Location</h3>
                    <p className="text-sm text-slate-500">123 Travel Avenue, Suite 400<br/>San Francisco, CA 94107</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
                  <div className="h-10 w-10 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
                    <p className="text-sm text-slate-500">+1 (800) 123-4567<br/>+1 (800) 987-6543</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
                  <div className="h-10 w-10 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                    <p className="text-sm text-slate-500">support@travelgo.com<br/>info@travelgo.com</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
                  <div className="h-10 w-10 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Office Hours</h3>
                    <p className="text-sm text-slate-500">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat - Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Send Us a Message</h3>
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-700">First Name</label>
                    <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-700">Last Name</label>
                    <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea rows={5} placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm resize-none"></textarea>
                </div>

                <button type="submit" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
