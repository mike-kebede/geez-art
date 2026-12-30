// Minimal static-assets Worker for geez-art. The app is a zero-backend Vite
// build (dist/); this Worker serves those assets on the Workers platform
// (which honors public/_headers for the CSP).
//
// The only logic here: the bare maleda.et address forwards to the app's own
// home, geezart.maleda.et, until the Maleda portfolio exists. The redirect is
// temporary (302) so browsers don't remember it once the portfolio takes over;
// at that point, remove the two apex routes in wrangler.toml and this block.
const APP_HOST = 'geezart.maleda.et';
const FORWARD_HOSTS = new Set(['maleda.et', 'www.maleda.et']);

export default {
  async fetch(request: Request, env: { ASSETS: { fetch: (req: Request) => Promise<Response> } }): Promise<Response> {
    const url = new URL(request.url);
    if (FORWARD_HOSTS.has(url.hostname)) {
      return Response.redirect(`https://${APP_HOST}${url.pathname}${url.search}`, 302);
    }
    return env.ASSETS.fetch(request);
  },
};
