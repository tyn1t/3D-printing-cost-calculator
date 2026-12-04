import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {

    return [
            {
                url: 'https://3d-printing-cost-calculator-kohl.vercel.app/',
                lastModified: new Date(),
                changeFrequency: 'weekly',
                priority: 1,
            }
        ]
}