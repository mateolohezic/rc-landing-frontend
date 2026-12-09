import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: 'https://rcgym.com.ar',
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: 'https://rcgym.com.ar/planes',
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://rcgym.com.ar/empresas',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://rcgym.com.ar/pileta',
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
  ];
}
