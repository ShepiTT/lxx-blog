import { SITE } from '../site.config';

export function GET() {
  return new Response(JSON.stringify({
    name: SITE.title,
    start_url: '/',
    icons: [192, 512].map(size => ({
      src: `/icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
    })),
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
}
