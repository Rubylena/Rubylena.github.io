import { type MetadataRoute } from 'next'

import { siteUrl } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/projects', '/community'].map((path) => ({
    url: `${siteUrl}${path}`,
  }))
}
