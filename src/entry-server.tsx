// Used only at build time, by scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { PAGES, NOT_FOUND, pageUrl, renderHead } from './seo/pages';

export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  );
}
