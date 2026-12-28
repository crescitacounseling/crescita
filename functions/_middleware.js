/**
 * Sends anyone who lands on the default Pages address (crescita.pages.dev)
 * to the real domain with a permanent redirect, so search engines index one
 * copy of the site instead of two. Branch previews
 * (<branch>.crescita.pages.dev) are left alone.
 */
const PAGES_HOST = 'crescita.pages.dev';
const CANONICAL = 'https://www.crescitacounseling.com';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === PAGES_HOST) {
    return Response.redirect(CANONICAL + url.pathname + url.search, 301);
  }
  const response = await next();
  // Branch previews: leave Google Analytics out so preview visits aren't counted.
  if (url.hostname.endsWith('.' + PAGES_HOST)) {
    return new HTMLRewriter()
      .on('script[src*="googletagmanager.com"]', { element: (el) => el.remove() })
      .transform(response);
  }
  return response;
}
