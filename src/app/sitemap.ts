import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { SERVICE_AREAS } from '@/config/service-areas';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  // Base homepage entry
  const homeEntry = {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 1.0,
  };

  // 7 Emirate dynamic landing pages
  const areaEntries = SERVICE_AREAS.map((area) => ({
    url: `${baseUrl}/service-areas/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [homeEntry, ...areaEntries];
}
