import { BLOG_POSTS, BlogPost } from '../land-app/data/blogs';
import type { ToolBlogItem } from './toolBlogs';

function convertLandBlogToToolBlog(post: BlogPost): ToolBlogItem {
  const isKhatauni = post.category === 'khatauni';
  const toolId: ToolBlogItem['toolId'] = isKhatauni ? 'khatauni' : 'landConverter';
  const toolName = isKhatauni
    ? 'Khatauni Calculator (Hectare & Hissa)'
    : 'Indian Land & Plot Area Converter';

  const fullContent: string[] = post.sections.map((section) => {
    const parts: string[] = [];
    parts.push(`${section.heading}: ${section.paragraphs.join(' ')}`);
    if (section.bullets && section.bullets.length > 0) {
      parts.push(`Important Points: ${section.bullets.join(' | ')}`);
    }
    if (section.exampleTable) {
      const headers = section.exampleTable.headers;
      const rowsText = section.exampleTable.rows
        .map((row) => row.map((cell, idx) => `${headers[idx] || 'Value'}: ${cell}`).join(', '))
        .join(' ; ');
      parts.push(`Reference Chart — ${rowsText}`);
    }
    return parts.join(' ');
  });

  const takeaways: string[] = [post.keyTakeaway];
  post.sections.forEach((sec) => {
    if (sec.bullets) {
      sec.bullets.slice(0, 2).forEach((b) => {
        if (takeaways.length < 4) takeaways.push(b);
      });
    }
  });

  return {
    id: `land-${post.id}`,
    toolId,
    toolName,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.categoryLabel,
    readTime: post.readTime,
    date: post.updatedAt,
    targetExamOrUseCase: isKhatauni
      ? 'Bhulekh Khatauni Hectare Raqba & Hissa Batwara'
      : 'Indian State-Wise Plot & Land Area Conversion',
    requiredSpecs: {
      dimensions: isKhatauni ? '4-Decimal Hectare (0.0001 Ha = 1 Sq m)' : '11 Indian States Calibrated',
      fileSize: '100% Free Client-Side Calc',
      fileFormat: isKhatauni ? 'Bigha · Biswa · Gaj · Hissa' : 'Bigha · Katha · Kanal · Gaj · Acre',
      bgColor: 'WhatsApp Summary Share Ready',
    },
    keyTakeaways: takeaways,
    fullContent,
    ctaText: isKhatauni
      ? 'Khatauni Calculator (Hectare & Hissa) Open Karein'
      : 'Indian Land & Plot Area Converter Open Karein',
    ctaSubtext:
      '100% browser-based instant land & Khatauni calculation — bina login ke mobile aur computer par turant result paayein.',
  };
}

export const LAND_CONVERTER_BLOG_ITEMS: ToolBlogItem[] = BLOG_POSTS.filter(
  (p) => p.category === 'converter'
).map(convertLandBlogToToolBlog);

export const KHATAUNI_BLOG_ITEMS: ToolBlogItem[] = BLOG_POSTS.filter(
  (p) => p.category === 'khatauni'
).map(convertLandBlogToToolBlog);

export function getLandBlogSlugById(postId: string): string | undefined {
  return BLOG_POSTS.find((p) => p.id === postId)?.slug;
}
