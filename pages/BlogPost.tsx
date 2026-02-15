import React, { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { rawPosts } from '../data/blogIndex';
import { getAllPosts } from '../utils/parsePost';
import {
  generateBlogPostingSchema,
  generateVideoObjectSchema,
  generateFAQSchema,
  extractFAQs,
} from '../utils/seo';

const allPosts = getAllPosts(rawPosts);

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const post = useMemo(() => allPosts.find((p) => p.slug === slug), [slug]);
  const relatedPosts = useMemo(
    () =>
      post
        ? allPosts
            .filter(
              (p) =>
                p.slug !== post.slug &&
                p.tags.some((t) => post.tags.includes(t))
            )
            .slice(0, 3)
        : [],
    [post]
  );

  if (!post) return <Navigate to="/blog" replace />;

  const faqs = extractFAQs(post.content);
  const schema =
    post.type === 'video'
      ? generateVideoObjectSchema(post)
      : generateBlogPostingSchema(post);
  const faqSchema = faqs.length > 0 ? generateFAQSchema(faqs) : null;

  return (
    <>
      <Helmet>
        <title>{post.title} | GRRO Agency</title>
        <meta name="description" content={post.excerpt} />
        <link
          rel="canonical"
          href={`https://grroagency.com/blog/${post.slug}`}
        />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
        <meta
          property="og:url"
          content={`https://grroagency.com/blog/${post.slug}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
      </Helmet>

      <div className="bg-[#f2f2f2] text-black min-h-screen selection:bg-black selection:text-white">
        <Header />

        <article className="pt-28 pb-20 px-4">
          <div className="container mx-auto max-w-3xl">
            {/* Back link */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gray-500 hover:text-[#FF6B35] transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </motion.div>

            {/* Header */}
            <header className="mb-10">
              <motion.h1
                className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-wide leading-tight mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {post.title}
              </motion.h1>

              <motion.div
                className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {post.tags.join(', ')}
                </span>
              </motion.div>

              {/* Tag pills */}
              <motion.div
                className="flex flex-wrap gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-[#FF6B35]/10 text-[#FF6B35]"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </header>

            {/* Video embed for video posts */}
            {post.type === 'video' && post.videoId && (
              <motion.div
                className="relative aspect-video rounded-2xl overflow-hidden mb-10 bg-black"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${post.videoId}`}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 w-full h-full"
                />
              </motion.div>
            )}

            {/* Cover image for blog posts */}
            {post.type === 'blog' && post.image && (
              <motion.div
                className="rounded-2xl overflow-hidden mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            )}

            {/* Markdown content */}
            <motion.section
              className="prose-grro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.content}
              </ReactMarkdown>
            </motion.section>

            {/* Related posts */}
            {relatedPosts.length > 0 && (
              <aside className="mt-16 pt-12 border-t border-gray-200">
                <h2 className="font-display text-2xl uppercase tracking-wide mb-8">
                  Related <span className="text-[#FF6B35]">Posts</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((rp) => (
                    <Link
                      key={rp.slug}
                      to={`/blog/${rp.slug}`}
                      className="group"
                    >
                      <div className="bg-slate-900 rounded-xl overflow-hidden transition-shadow hover:shadow-xl">
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={rp.image}
                            alt={rp.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-display text-sm uppercase tracking-wide text-white leading-tight">
                            {rp.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </article>

        <Footer />
      </div>
    </>
  );
};

export default BlogPost;
