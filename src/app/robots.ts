import { MetadataRoute } from 'next';
import { siteFacts } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const isVercelPreview =
    process.env.VERCEL_ENV === 'preview' ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview';

  if (isVercelPreview) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteFacts.urls.siteUrl}/sitemap.xml`,
  };
}
