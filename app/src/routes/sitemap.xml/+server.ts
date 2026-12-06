import { documentSlugs } from '#lib/content/fundamentos.ts';
import { clinics } from '#lib/data/clinics.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

const ORIGIN = 'https://chilangaton2026.cattion.com';
const STATIC_PATHS = ['/', '/consultar', '/clinicas', '/preguntar', '/datos', '/fundamentos', '/privacidad'];

function escapeXml(text: string): string {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: RequestHandler = () => {
	const paths = [
		...STATIC_PATHS,
		...clinics.map((clinic) => `/clinicas/${clinic.id}`),
		...documentSlugs.map((slug) => `/fundamentos/${slug}`)
	];
	const urls = paths.map((path) => `\t<url><loc>${escapeXml(`${ORIGIN}${path}`)}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
