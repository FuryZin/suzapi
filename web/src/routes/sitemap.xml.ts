import type { Route } from './+types/sitemap.xml';
import { siteOrigin } from '@/lib/site-origin.server';
import { pocketbasePublic } from '@/lib/pocketbase-public.server';
import type { Product } from '@/lib/content';
import { aiReadinessEnabled, publishedAt } from 'virtual:horizons-ai-readiness';

type SitemapEntry = {
	path: string;
	lastmod?: string;
};

const STATIC_PATHS = ['/', '/catalogo', '/galeria'];

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function toLoc(origin: string, path: string): string {
	return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

// The publish time stands in for entries without a date of their own.
// Only with AI readiness on; otherwise such entries keep no lastmod.
const DEPLOYED_AT = aiReadinessEnabled ? publishedAt : undefined;

function serializeSitemap(origin: string, entries: SitemapEntry[]): string {
	const urls = entries
		.map(entry => {
			const loc = escapeXml(toLoc(origin, entry.path));
			const date = entry.lastmod || DEPLOYED_AT;
			const lastmod = date ? `\n\t\t<lastmod>${escapeXml(date)}</lastmod>` : '';

			return `\t<url>\n\t\t<loc>${loc}</loc>${lastmod}\n\t</url>`;
		})
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * Public dynamic URLs (blog posts, PDPs, articles).
 * Return `{ path, lastmod }` in the same change that adds a collection.
 * Return `[]` only while the site has no public records; clear those URLs
 * again in the same change that removes the collection.
 */
async function getDynamicEntries(request: Request): Promise<SitemapEntry[]> {
	const pb = pocketbasePublic(request);
	const entries: SitemapEntry[] = [];
	let page = 1;
	for (;;) {
		const result = await pb.listRecords<Product>('products', { page, perPage: 200 });
		for (const product of result.items) entries.push({ path: `/produtos/${product.slug}`, lastmod: product.updated });
		if (page >= result.totalPages || !result.items.length) break;
		page += 1;
	}
	return entries;
}

export async function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	const entries: SitemapEntry[] = [
		...STATIC_PATHS.map(path => ({ path })),
		...(await getDynamicEntries(request)),
	];

	return new Response(serializeSitemap(origin, entries), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
