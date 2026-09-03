---
name: web-performance-seo
description: "Guidelines and techniques for optimizing Core Web Vitals (LCP, INP, CLS), metadata generation, OpenGraph/Twitter social cards, JSON-LD Schema markup, font optimization, image rendering, and bundle performance in web applications. Use this skill when auditing or optimizing web speed, search engine visibility, or social sharing."
---

# Web Performance & SEO Optimization Skill

A technical manual for maximizing web performance, minimizing load latency, achieving near-perfect Lighthouse scores, and mastering search engine optimization (SEO) in Next.js and modern web apps.

## 1. Core Web Vitals (CWV)

### Largest Contentful Paint (LCP < 2.5s)
- **Hero Image Optimization**:
  - Always set `priority` on above-the-fold images (`<Image priority={true} ... />`).
  - Preload key fonts using `next/font/google` or `next/font/local` with `display: 'swap'`.
  - Avoid rendering client-side spinners over the primary hero banner.
- **Server Response Time (TTFB < 800ms)**:
  - Cache heavy database queries (using Redis, Next.js cache tags, or `unstable_cache`).
  - Stream slow components using React Suspense (`<Suspense fallback={<HeroSkeleton />}>`).

### Interaction to Next Paint (INP < 200ms)
- Break long JavaScript tasks (> 50ms) using `requestIdleCallback` or `setTimeout`.
- Debounce real-time search inputs and intensive filter calculations.
- Avoid heavy React state updates on keypress events; use transitions (`startTransition`) for non-urgent UI updates.

### Cumulative Layout Shift (CLS < 0.1)
- Always provide explicit `width` and `height` or `aspect-ratio` on all images, videos, iframes, and ads.
- Reserve container space for dynamic content (banners, charts, notifications) to prevent layout shifts.
- Avoid inserting content above existing content unless triggered directly by user action.

## 2. Dynamic SEO & Metadata in Next.js

### Static & Dynamic Metadata API
In `layout.tsx` or `page.tsx`:
```typescript
import type { Metadata } from 'next';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem(params.id);
  const title = `${item.title} | BANI MANTAP`;
  const description = item.summary || 'Platform terintegrasi layanan publik dan pelaporan.';
  const url = `https://banimantap.id/item/${params.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'BANI MANTAP',
      images: [
        {
          url: item.imageUrl || '/og-default.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [item.imageUrl || '/og-default.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
```

### JSON-LD Structured Data
Inject structured data for rich snippets in Google search results:
```typescript
export function StructuredData({ data }: { data: any }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOrganization',
    name: 'BANI MANTAP',
    url: 'https://banimantap.id',
    logo: 'https://banimantap.id/logo.png',
    description: 'Portal Pelayanan Publik dan Monitoring Terpadu',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-xxx-xxxx',
      contactType: 'customer service',
      areaServed: 'ID',
      availableLanguage: 'Indonesian',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

### Robots & Sitemap
- Implement `app/robots.ts` and `app/sitemap.ts` programmatically using Next.js route generators.

## 3. Asset & Bundle Optimization
- **Dynamic Imports**:
  Lazy load heavy client libraries (e.g. chart engines like Recharts, video players, PDF renderers) using `dynamic(() => import(...), { ssr: false })`.
- **Modern Formats**:
  Serve AVIF and WebP images by default in `next.config.mjs`:
  ```javascript
  const nextConfig = {
    images: {
      formats: ['image/avif', 'image/webp'],
    },
  };
  export default nextConfig;
  ```
- **SVGs**: Use inline SVGs or optimized SVG icons (Lucide React) rather than unoptimized PNG icons or emoji.
