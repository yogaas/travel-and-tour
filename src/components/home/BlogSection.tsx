import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { MOCK_BLOG_POSTS } from '../../data/mockData';
import { Link } from 'react-router-dom';

const getCategoryColor = (category: string) => {
  switch(category) {
    case 'Travel Tips': return 'text-orange-600 bg-orange-50';
    case 'Destination': return 'text-teal-600 bg-teal-50';
    case 'Travel Guide': return 'text-blue-600 bg-blue-50';
    default: return 'text-indigo-600 bg-indigo-50';
  }
}

export default function BlogSection() {
  return (
    <section className="col-span-1 w-full pl-0 lg:pl-4">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Latest from Our Blog</h2>
        <Link to="/blog" className="hidden md:flex items-center gap-1.5 text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors">
          View All Blogs <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        {MOCK_BLOG_POSTS.map((post) => (
          <Link key={post.id} to={`/blog/${post.id}`} className="group flex flex-row gap-4 hover:bg-slate-50 rounded-xl p-2 -ml-2 transition-colors">
            <div className="w-32 h-24 shrink-0 overflow-hidden rounded-lg">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className={`text-[10px] font-bold tracking-wider uppercase mb-1.5 w-fit px-1.5 py-0.5 rounded ${getCategoryColor(post.category)}`}>
                {post.category}
              </span>
              <h3 className="text-sm font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                {post.title}
              </h3>
              
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-500 mt-auto">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
