import { studies } from '@/lib/architecture';
import { MetadataRoute } from 'next';
import { siteFacts } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteFacts.urls.siteUrl;
  const now = new Date();

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/values`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/why-india-manufacturing-projects-fail`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/china-plus-one-decision-not-strategy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/commissioning-is-not-success`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/everyone-advises-no-one-owns`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/india-punishes-assumptions`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // Only include /projects and detail pages if the feature is explicitly enabled
  if (siteFacts.features.showProjects) {
    routes.push(
      {
        url: `${baseUrl}/projects`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.95,
      },
      {
        url: `${baseUrl}/projects/strong-policy-incentive`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.85,
      },
      {
        url: `${baseUrl}/projects/northbridge-townhouse`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.85,
      },
      {
        url: `${baseUrl}/projects/willowbank-penthouse`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.85,
      },
      {
        url: `${baseUrl}/projects/seaside-cliff-residence`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.85,
      },
      {
        url: `${baseUrl}/projects/the-grove-workspace`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.85,
      }
    );
  }

  if (!siteFacts.features.showProjects) routes.push({ url: baseUrl + '/projects' });
  for (const study of studies) routes.push({ url: baseUrl + '/projects/' + study.slug });
  return routes;
}
