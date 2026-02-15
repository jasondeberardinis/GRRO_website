import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { rawPosts } from '../data/blogIndex';
import { getAllPosts, type BlogPost } from '../utils/parsePost';

const posts = getAllPosts(rawPosts);

const typeLabel = (type: BlogPost['type']) => {
  if (type === 'video') return 'Video';
  if (type === 'case-study') return 'Case Study';
  return 'Blog';
};

const Card: React.FC<{ post: BlogPost }> = ({ post }) => (
  <Link to={`/blog/${post.slug}`} className="group block w-[340px] shrink-0">
    <div className="bg-slate-900 rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-2xl h-full flex flex-col">
      {/* Image — fixed height for uniform cards */}
      <div className="relative h-[190px] overflow-hidden">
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
            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 text-slate-900 ml-0.5" fill="currentColor" />
            </div>
          </div>
        )}
      </div>

      {/* Content — fixed height so all cards match */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-base uppercase tracking-wide text-white leading-tight mb-2 line-clamp-2 h-[44px]">
          {post.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed mb-3 line-clamp-2 h-[40px]">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xs text-gray-500">
            {new Date(post.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
          <div className="flex gap-1.5">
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
);

const ContentCarousel: React.FC = () => {
  // Duplicate posts for seamless infinite scroll
  const doubled = [...posts, ...posts];

  return (
    <section className="relative z-20 bg-[#f2f2f2] py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <motion.h2
          className="font-display text-4xl md:text-6xl lg:text-7xl uppercase tracking-wide text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          Latest <span className="text-[#FF6B35]">Insights</span>
        </motion.h2>
      </div>

      {/* Infinite marquee — uses CSS animation for smooth, slow, infinite scroll */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-6 animate-carousel-scroll hover:[animation-play-state:paused]">
          {doubled.map((post, i) => (
            <Card key={`${post.slug}-${i}`} post={post} />
          ))}
        </div>
      </div>

      {/* View All link */}
      <div className="container mx-auto max-w-7xl px-4 mt-10 text-center">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-bold uppercase tracking-wider hover:bg-[#FF6B35] transition-colors"
        >
          View All Posts
        </Link>
      </div>
    </section>
  );
};

export default ContentCarousel;
