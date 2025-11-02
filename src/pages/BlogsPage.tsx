import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, Search, Tag, Loader } from 'lucide-react';
import { getAllBlogPosts, BlogPost } from '../services/blogService';

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'ssb-tips', name: 'SSB Tips' },
    { id: 'success-stories', name: 'Success' },
    { id: 'preparation', name: 'Guide' },
    { id: 'news', name: 'News' }
  ];

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const data = await getAllBlogPosts();
        setBlogs(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading blogs:', error);
        setLoading(false);
      }
    };

    loadBlogs();
  }, []);

  const filteredPosts = blogs.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin w-10 h-10 text-blue-600 mx-auto mb-3" />
          <p className="text-slate-600">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-8 md:py-12 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-md md:max-w-none mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-400/20 px-3 py-1 rounded-full mb-2 text-xs font-semibold">
              📚 Blogs & Insights
            </div>
            <h1 className="text-2xl md:text-4xl font-bold mb-2">SSB Blogs</h1>
            <p className="text-sm md:text-base text-blue-200">
              Expert guidance, success stories & latest updates
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {/* Search and Categories */}
        <div className="max-w-md md:max-w-none mx-auto mb-6">
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm outline-none"
            />
          </div>

          {/* Categories - Scrollable on mobile */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts - Mobile: Stack, Desktop: Grid */}
        <div className="max-w-md md:max-w-none mx-auto">
          {/* Mobile: Stacked Cards */}
          <div className="md:hidden space-y-4">
            {filteredPosts.map(post => (
              <article key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900 mb-2">
                    {post.title}
                  </h2>

                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <button className="flex items-center gap-1 text-blue-600 text-sm font-semibold">
                      Read <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {filteredPosts.map(post => (
              <article key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-40 bg-slate-200 flex items-center justify-center">
                  <Tag className="w-12 h-12 text-slate-400" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <button className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700">
                      Read <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12 max-w-md mx-auto">
            <Search className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">No blogs found</h3>
            <p className="text-sm text-slate-600">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Newsletter */}
        <div className="max-w-md md:max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 md:p-10 text-center text-white mt-8">
          <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3">Stay Updated</h3>
          <p className="text-sm md:text-base mb-4 md:mb-6 opacity-90">
            Subscribe for latest SSB tips, success stories & defense news
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-slate-900 text-sm outline-none"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-slate-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}