// Search and social details for every page. The browser, the pre-rendered HTML
// and sitemap.xml are all built from this file.
import { CONTACT_EMAIL } from '../config/contact';

export const SITE_URL = 'https://www.thelionessco.com.au';
export const SITE_NAME = 'The Lioness Co';

const SHARE_IMAGE = `${SITE_URL}/og-image.jpg`;
const SHARE_IMAGE_ALT = 'The Lioness Co: sales coaching and revenue growth consulting';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'Sales Coaching & Revenue Growth Consulting | The Lioness Co',
    description:
      'Boutique sales coaching and revenue growth consulting for Australian founders and small businesses. Build commercial confidence and sustainable revenue.',
  },
  {
    path: '/about',
    title: 'About Emma Fay, Founder | The Lioness Co',
    description:
      'Meet Emma Fay, who brings two decades of corporate sales and business development experience to founders, small businesses and growing teams.',
  },
  {
    path: '/services',
    title: 'Sales & Business Development Services | The Lioness Co',
    description:
      'Sales coaching, workshops, commercial strategy, business development support and ready-to-use templates to help your business grow its revenue.',
  },
  {
    path: '/coaching',
    title: '1:1 Sales Coaching Programs & Pricing | The Lioness Co',
    description:
      'Personalised sales coaching, from single 30 or 60 minute sessions to the three month Lioness Accelerator. Compare programs and pricing.',
  },
  {
    path: '/workshops',
    title: 'Sales Training Workshops in Australia | The Lioness Co',
    description:
      'Practical sales workshops for individuals, teams and sales leaders. Two hour, four hour, two day and custom formats, online or in person.',
  },
  {
    path: '/resources',
    title: 'Sales Templates, Guides & Resource Packs | The Lioness Co',
    description:
      'Sales checklists, scripts, pricing workbooks and email templates, plus resource packs to help you build your pipeline and plan revenue growth.',
  },
  {
    path: '/contact',
    title: 'Contact Us & Book a Discovery Call | The Lioness Co',
    description:
      'Email The Lioness Co to book a complimentary 30 minute discovery call. Sales coaching and workshops Australia-wide, online and in person.',
  },
];

export const NOT_FOUND: PageMeta = {
  path: '/404',
  title: 'Page Not Found | The Lioness Co',
  description: 'The page you were looking for could not be found.',
  noindex: true,
};

export function normalisePath(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

export function findPage(pathname: string): PageMeta {
  const path = normalisePath(pathname).toLowerCase();
  return PAGES.find((page) => page.path === path) ?? NOT_FOUND;
}

export function pageUrl(page: PageMeta) {
  return `${SITE_URL}${page.path}`;
}

function structuredData(page: PageMeta) {
  const url = pageUrl(page);
  const business = `${SITE_URL}/#organization`;
  const founder = `${SITE_URL}/#emma-fay`;
  const website = `${SITE_URL}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': business,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo-square.png`,
        image: SHARE_IMAGE,
        description: PAGES[0].description,
        email: CONTACT_EMAIL,
        areaServed: { '@type': 'Country', name: 'Australia' },
        founder: { '@id': founder },
        sameAs: ['https://instagram.com/thelionessco'],
      },
      {
        '@type': 'Person',
        '@id': founder,
        name: 'Emma Fay',
        jobTitle: 'Founder',
        worksFor: { '@id': business },
      },
      {
        '@type': 'WebSite',
        '@id': website,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: 'en-AU',
        publisher: { '@id': business },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': website },
        about: { '@id': business },
      },
    ],
  };
}

export interface HeadTag {
  tag: 'meta' | 'link' | 'script';
  attrs: Record<string, string>;
  content?: string;
}

export function headTags(page: PageMeta): HeadTag[] {
  const named = (name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { name, content } });
  const property = (name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { property: name, content } });

  if (page.noindex) {
    return [named('description', page.description), named('robots', 'noindex, follow')];
  }

  const url = pageUrl(page);
  return [
    named('description', page.description),
    named('robots', 'index, follow, max-image-preview:large'),
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    property('og:type', 'website'),
    property('og:site_name', SITE_NAME),
    property('og:locale', 'en_AU'),
    property('og:title', page.title),
    property('og:description', page.description),
    property('og:url', url),
    property('og:image', SHARE_IMAGE),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', SHARE_IMAGE_ALT),
    named('twitter:card', 'summary_large_image'),
    named('twitter:title', page.title),
    named('twitter:description', page.description),
    named('twitter:image', SHARE_IMAGE),
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      content: JSON.stringify(structuredData(page)).replace(/</g, '\\u003c'),
    },
  ];
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Used at build time to write the same tags into each page's HTML file.
export function renderHead(page: PageMeta) {
  const tags = headTags(page).map(({ tag, attrs, content }) => {
    const attributes = Object.entries(attrs)
      .map(([key, value]) => ` ${key}="${escapeHtml(value)}"`)
      .join('');
    return tag === 'script'
      ? `<script${attributes} data-seo>${content}</script>`
      : `<${tag}${attributes} data-seo />`;
  });
  return [`<title>${escapeHtml(page.title)}</title>`, ...tags].join('\n    ');
}
