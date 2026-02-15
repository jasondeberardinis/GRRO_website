import type { BlogPost } from './parsePost';

const SITE_URL = 'https://grroagency.com';

export function generateBlogPostingSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'GRRO Agency',
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
    keywords: post.tags.join(', '),
  };
}

export function generateVideoObjectSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: post.title,
    description: post.excerpt,
    thumbnailUrl: post.image || `https://img.youtube.com/vi/${post.videoId}/maxresdefault.jpg`,
    uploadDate: post.date,
    contentUrl: `https://www.youtube.com/watch?v=${post.videoId}`,
    embedUrl: `https://www.youtube.com/embed/${post.videoId}`,
    publisher: {
      '@type': 'Organization',
      name: 'GRRO Agency',
      url: SITE_URL,
    },
  };
}

interface FAQ {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function extractFAQs(content: string): FAQ[] {
  const faqs: FAQ[] = [];
  const faqSection = content.split(/## FAQ\s*\n/i)[1];
  if (!faqSection) return faqs;

  const blocks = faqSection.split(/### /);
  for (const block of blocks) {
    if (!block.trim()) continue;
    const lines = block.trim().split('\n');
    const question = lines[0].replace(/\??\s*$/, '?').trim();
    const answer = lines
      .slice(1)
      .join(' ')
      .replace(/\n/g, ' ')
      .trim();
    if (question && answer) {
      faqs.push({ question, answer });
    }
  }
  return faqs;
}
