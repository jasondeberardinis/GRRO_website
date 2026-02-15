import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, Play, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { rawPosts } from '../data/blogIndex';
import { getAllPosts, type BlogPost } from '../utils/parsePost';

const allPosts = getAllPosts(rawPosts);

type TypeFilter = 'all' | 'blog' | 'video' | 'case-study';
type SortOption = 'newest' | 'oldest';

const typeLabel = (type: BlogPost['type']) => {
  if (type === 'video') return 'Video';
  if (type === 'case-study') return 'Case Study';
  return 'Blog';
};

const PostCard: React.FC<{ post: BlogPost; index: number }> = ({ post, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    whileHover={{ y: -6 }}
  >
    <Link to={`/blog/${post.slug}`} className="group block h-full">
      <div className="bg-slate-900 rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-2xl h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-[#FF6B35] text-white">
            {typeLabel(post.type)}
          </span>
          {post.type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 text-slate-900 ml-0.5" fill="currentColor" />
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display text-xl uppercase tracking-wide text-white leading-tight mb-2">
            {post.title}
          </h3>
          <p className="text-sm text-white/50 leading-relaxed mb-4 flex-1 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/10">
            <span className="text-xs text-gray-500">
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <div className="flex gap-1.5 flex-wrap justify-end">
              {post.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#FF6B35]/20 text-[#FF6B35]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

const categories: { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'blog', label: 'Blog' },
  { value: 'video', label: 'Videos' },
  { value: 'case-study', label: 'Case Studies' },
];

const BlogIndex: React.FC = () => {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let results = allPosts.filter((post) => {
      if (typeFilter !== 'all' && post.type !== typeFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (sort === 'oldest') {
      results = [...results].reverse();
    }

    return results;
  }, [typeFilter, sort, search]);

  return (
    <>
      <Helmet>
        <title>Blog & Tutorials | GRRO Agency</title>
        <meta
          name="description"
          content="Growth marketing insights, Meta ads tutorials, case studies, and LLM SEO strategies from the GRRO team."
        />
        <link rel="canonical" href="https://grroagency.com/blog" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'GRRO Agency Blog',
            description:
              'Growth marketing insights, Meta ads tutorials, case studies, and LLM SEO strategies.',
            url: 'https://grroagency.com/blog',
            publisher: {
              '@type': 'Organization',
              name: 'GRRO Agency',
              url: 'https://grroagency.com',
            },
          })}
        </script>
      </Helmet>

      <div className="bg-[#f2f2f2] text-black min-h-screen selection:bg-black selection:text-white">
        <Header />

        <main className="pt-28 pb-20 px-4">
          <div className="container mx-auto max-w-7xl">
            {/* Page heading */}
            <motion.h1
              className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-wide text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Blog & <span className="text-[#FF6B35]">Tutorials</span>
            </motion.h1>
            <motion.p
              className="text-center text-gray-500 text-lg max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Growth marketing insights, Meta ads tutorials, and LLM SEO strategies from the GRRO team.
            </motion.p>

            {/* Filter bar */}
            <motion.div
              className="flex flex-col gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Top row: category pills + sort */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Category filters */}
                <div className="flex gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setTypeFilter(cat.value)}
                      className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                        typeFilter === cat.value
                          ? 'bg-slate-900 text-white shadow-lg'
                          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Sort dropdown */}
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortOption)}
                    className="appearance-none pl-4 pr-10 py-2.5 rounded-full bg-white border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-600 cursor-pointer focus:outline-none focus:border-[#FF6B35] transition-colors"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Search bar */}
              <div className="relative w-full max-w-md mx-auto sm:mx-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by title, topic, or keyword..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#FF6B35] transition-colors"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 hover:text-gray-600 uppercase tracking-wider"
                  >
                    Clear
                  </button>
                )}
              </div>
            </motion.div>

            {/* Results count */}
            <p className="text-sm text-gray-400 mb-6">
              {filtered.length} {filtered.length === 1 ? 'post' : 'posts'} found
            </p>

            {/* Posts grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filtered.map((post, i) => (
                  <PostCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-4">No posts found matching your filters.</p>
                <button
                  onClick={() => {
                    setTypeFilter('all');
                    setSearch('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-[#FF6B35] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogIndex;
