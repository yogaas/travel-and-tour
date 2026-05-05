import Hero from '../components/home/Hero';
import PopularPackages from '../components/home/PopularPackages';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Destinations from '../components/home/Destinations';
import BlogSection from '../components/home/BlogSection';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <PopularPackages />
      <WhyChooseUs />
      
      {/* Grouping these two or just sequential */}
      <div className="container mx-auto px-4 md:px-8 max-w-7xl pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_calc(40%-2rem)] gap-8 items-start">
           <Destinations />
           <BlogSection />
        </div>
      </div>
     
      <Testimonials />
      <Newsletter />
    </div>
  );
}
