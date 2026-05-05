import { useParams, Link } from 'react-router-dom';
import { MOCK_BLOG_POSTS } from '../data/mockData';
import { Calendar, User, Clock, ArrowLeft, Facebook, Twitter, Instagram, Bookmark, CheckCircle2, Search, ArrowRight, Mail } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams();
  const post = MOCK_BLOG_POSTS.find(p => p.id === id) || {
    ...MOCK_BLOG_POSTS[0],
    title: "Detail for " + id
  }; // Fallback

  const recentPosts = MOCK_BLOG_POSTS.filter(p => p.id !== id).slice(0, 3);

  return (
    <div className="flex flex-col pb-20">
      
      {/* Container */}
      <section className="pt-24 md:pt-32 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12">
            
            {/* Main Content */}
            <article>
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Link to="/blog" className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back to Blog
                  </Link>
                </div>
                
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  {post.category}
                </span>
                
                <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">
                  {post.title}
                </h1>
                
                <div className="flex items-center flex-wrap gap-6 text-sm text-slate-500 font-medium py-6 border-y border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center">
                       <User className="h-5 w-5 text-slate-500" />
                    </div>
                    <div>
                      <div className="text-slate-900 font-bold">Admin</div>
                      <div className="text-xs">Author</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Cover Image */}
              <div className="rounded-3xl overflow-hidden mb-10 w-full">
                <img src={post.image} alt={post.title} className="w-full h-auto max-h-[500px] object-cover" />
              </div>

              {/* Content */}
              <div className="prose prose-lg prose-slate max-w-none mb-12">
                <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
                  {post.excerpt}
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam id libero eu elit pretium feugiat. Donec sed dui eu elit dictum eleifend ac non libero. Integer volutpat neque ut est efficitur, ut egestas purus suscipit. Cras in quam et turpis lacinia eleifend non ut nisi.
                </p>
                <h2>Why You Should Visit</h2>
                <p>
                  Suspendisse bibendum, sem at porttitor dictum, nunc sem facilisis mauris, a feugiat lectus libero accumsan nunc. Quisque vel velit metus. Maecenas tristique, mi ut volutpat auctor, enim mauris viverra est.
                </p>
                <ul>
                  <li>Breathtaking scenery that you won't find anywhere else.</li>
                  <li>Incredible local cuisine with authentic flavors.</li>
                  <li>Affordable and convenient travel options.</li>
                  <li>Friendly locals and a welcoming atmosphere.</li>
                </ul>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-8 rounded-r-2xl">
                  <p className="m-0 text-slate-800 font-medium italic">
                    "Traveling – it leaves you speechless, then turns you into a storyteller."
                  </p>
                </div>
                <h2>Tips for the Trip</h2>
                <p>
                  Aliquam erat volutpat. Nam bibendum augue a elit vestibulum, vitae suscipit justo fermentum. Mauris egestas, arcu ac sagittis porta, dolor arcu lobortis nulla, quis hendrerit purus ligula nec lectus.
                </p>
              </div>

              {/* Tags & Share */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 py-6 border-t border-slate-100">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-slate-900 mr-2">Tags:</span>
                  {['Travel', 'Tips', post.category].map(tag => (
                    <a key={tag} href="#" className="bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold hover:bg-slate-100 transition-colors">
                      {tag}
                    </a>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900">Share:</span>
                  <a href="#" className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-colors">
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-colors">
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-colors">
                    <Bookmark className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="flex flex-col gap-8">
              
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input type="text" placeholder="Search blog..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium text-sm" />
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Posts</h3>
                <div className="flex flex-col gap-6">
                  {recentPosts.map(rp => (
                    <Link key={rp.id} to={`/blog/${rp.id}`} className="flex gap-4 group">
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-bold text-slate-900 text-sm mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">{rp.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Calendar className="h-3 w-3" />
                          <span>{rp.date}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-blue-600 rounded-3xl p-8 shadow-md text-white text-center">
                <h3 className="text-2xl font-bold mb-3">Newsletter</h3>
                <p className="text-blue-100 text-sm mb-6">Get the latest travel tips and destination guides directly in your inbox.</p>
                <form className="flex flex-col gap-3" onSubmit={e => e.preventDefault()}>
                  <input type="email" placeholder="Your email address" className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 outline-none focus:bg-white text-sm focus:text-slate-900 transition-colors" />
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>Subscribe</span>
                  </button>
                </form>
              </div>

            </aside>
            
          </div>

        </div>
      </section>
    </div>
  );
}
