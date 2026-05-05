import { ShieldCheck, Users, CalendarCheck, Headset } from 'lucide-react';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Best Price Guarantee',
    description: 'We ensure you get the best price for your dream trip.',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    icon: Users,
    title: 'Experienced Guide',
    description: 'Professional local guides with great experience.',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    icon: CalendarCheck,
    title: 'Easy Booking',
    description: 'Book your trip in minutes with our simple process.',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600'
  },
  {
    icon: Headset,
    title: '24/7 Support',
    description: "We're here to help you anytime, anywhere.",
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="px-4 md:px-8 pb-16">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
           <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
              
              <div className="lg:w-1/4 shrink-0">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                  Why <br className="hidden lg:block"/> Choose Travelora?
                </h2>
              </div>

              <div className="lg:w-3/4 flex w-full justify-between gap-4">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex flex-row xl:flex-row items-center xl:items-start gap-4">
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${feature.iconBg}`}>
                      <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
                    </div>
                    <div className="flex-1 mt-0 xl:mt-1 hidden sm:block">
                      <h3 className="text-sm font-bold text-slate-900 mb-0.5 whitespace-nowrap">{feature.title}</h3>
                      <p className="text-[11px] text-slate-500 leading-snug">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
