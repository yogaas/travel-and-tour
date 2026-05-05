import { Calendar, User, Clock, ArrowRight, RefreshCw, PenTool, Hash, ChevronRight } from 'lucide-react';
import { MOCK_BLOG_POSTS } from '../data/mockData';
import { Link } from 'react-router-dom';

export default function Blog() {
  const allPosts = [...MOCK_BLOG_POSTS, ...MOCK_BLOG_POSTS.map(p => ({ ...p, id: p.id + '_dup' }))];

  return (
    <div className="flex flex-col pb-20">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&q=80&w=2000" alt="Travel Blog" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b58e6]/80 to-[#7f41f0]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight flex items-center justify-center gap-4">
             <PenTool className="h-10 w-10 text-blue-300" />
             Travel Blog
          </h1>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto opacity-90">
            Read our latest stories, tips, and updates to inspire your next adventure.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-[70%_calc(30%-2rem)] gap-8">
            {/* Main Content */}
            <div className="flex flex-col gap-8">
              {allPosts.map((post, idx) => (
                <article key={idx} className="group flex flex-col md:flex-row gap-6 bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                  <div className="md:w-2/5 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 md:w-3/5 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                        {post.category}
                      </span>
                    </div>
                    <Link to={`/blog/${post.id}`}>
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <User className="h-3.5 w-3.5" />
                          <span>Admin</span>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <Link to={`/blog/${post.id}`} className="shrink-0 h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                         <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
              
              <div className="mt-8 flex justify-center">
                 <button className="flex items-center gap-2 px-8 py-3.5 bg-blue-50 text-blue-600 font-bold rounded-full hover:bg-blue-600 hover:text-white transition-colors shadow-sm">
                   <RefreshCw className="h-4 w-4" />
                   <span>Load More Articles</span>
                 </button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-8">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><ChevronRight className="h-5 w-5 text-blue-600" /> Categories</h3>
                <ul className="flex flex-col gap-2">
                  {['Travel Tips', 'Destinations', 'Guides', 'Food & Culture', 'Photography'].map((cat, i) => (
                    <li key={i}>
                      <a href="#" className="flex items-center justify-between text-sm text-slate-600 hover:text-blue-600 group py-2">
                        <span>{cat}</span>
                        <span className="text-xs bg-white text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 px-2 py-0.5 rounded-full transition-colors">{(i + 1) * 3}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><Hash className="h-5 w-5 text-blue-600" /> Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['Adventure', 'Beaches', 'Mountains', 'City', 'Budget', 'Luxury', 'Solo', 'Family'].map((tag, i) => (
                    <a key={i} href="#" className="text-xs font-medium border border-slate-200 text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 px-3 py-1.5 rounded-full transition-all">
                      {tag}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>

        </div>
      </section>
    </div>
  );
}

