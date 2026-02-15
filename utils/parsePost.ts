export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  tags: string[];
  image: string;
  type: 'blog' | 'video' | 'case-study';
  videoId?: string;
  dateModified?: string;
  content: string;
}

/**
 * Parse YAML frontmatter from a raw markdown string.
 * Simple browser-safe parser — no Node.js dependencies.
 */
function parseFrontmatter(raw: string): { data: Record<string, any>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const yamlBlock = match[1];
  const content = match[2];
  const data: Record<string, any> = {};

  for (const line of yamlBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).trim();
    let value: any = line.slice(colonIdx + 1).trim();

    // Remove surrounding quotes
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    // Parse arrays like ["a", "b", "c"]
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map((s: string) => s.trim().replace(/^["']|["']$/g, ''));
    }

    data[key] = value;
  }

  return { data, content };
}

export function parsePost(raw: string): BlogPost {
  const { data, content } = parseFrontmatter(raw);
  return {
    title: data.title || '',
    slug: data.slug || '',
    date: data.date || '',
    author: data.author || 'GRRO Team',
    excerpt: data.excerpt || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    image: data.image || '',
    type: data.type || 'blog',
    videoId: data.videoId,
    dateModified: data.dateModified || data.date,
    content,
  };
}

export function getAllPosts(rawPosts: string[]): BlogPost[] {
  return rawPosts
    .map(parsePost)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
