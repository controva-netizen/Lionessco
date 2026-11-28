import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { findPage, headTags } from './pages';

// Keeps the title and meta tags correct as visitors move between pages.
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findPage(pathname);
    document.title = page.title;
    document.head.querySelectorAll('[data-seo]').forEach((element) => element.remove());
    headTags(page).forEach(({ tag, attrs, content }) => {
      const element = document.createElement(tag);
      Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
      element.setAttribute('data-seo', '');
      if (content) element.textContent = content;
      document.head.appendChild(element);
    });
  }, [pathname]);

  return null;
}
