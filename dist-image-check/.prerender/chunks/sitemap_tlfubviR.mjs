import { D as paginationHref, E as paginatedPageNumbers, F as tagHref, L as asheConfig, V as __exportAll, c as getPublishedPages, g as categoryHref, i as getAllTags, k as postHref, l as getPublishedPosts, m as authorHref, n as getAllAuthors, p as albumHref, r as getAllCategories, s as getPublishedAlbums } from "./content_C2Q3gSzJ.mjs";
//#region src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var siteUrl = asheConfig.site.url.replace(/\/$/, "");
function absoluteUrl(path) {
	return new URL(path, `${siteUrl}/`).toString();
}
function escapeXml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function dateOnly(date) {
	return date.toISOString().slice(0, 10);
}
function latestDate(dates) {
	return new Date(Math.max(...dates.map((date) => date.valueOf())));
}
function sitemapEntry(path, lastmod) {
	const lastmodLine = lastmod ? `\n    <lastmod>${dateOnly(lastmod)}</lastmod>` : "";
	return `
  <url>
    <loc>${escapeXml(absoluteUrl(path))}</loc>${lastmodLine}
  </url>`;
}
async function GET() {
	const posts = await getPublishedPosts();
	const albums = await getPublishedAlbums();
	const pages = await getPublishedPages();
	const allContentDates = [...posts.map((post) => post.data.date), ...albums.map((album) => album.data.date)];
	const siteLastmod = allContentDates.length ? latestDate(allContentDates) : /* @__PURE__ */ new Date();
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
		sitemapEntry("/", siteLastmod),
		sitemapEntry("/about/"),
		sitemapEntry("/archives/", siteLastmod),
		sitemapEntry("/contact/"),
		sitemapEntry("/gallery/", albums.length ? latestDate(albums.map((album) => album.data.date)) : void 0),
		sitemapEntry("/search/"),
		...pages.map((page) => sitemapEntry(page.data.permalink)),
		...paginatedPageNumbers(posts).filter((page) => page > 1).map((page) => sitemapEntry(paginationHref("/", page), siteLastmod)),
		...posts.map((post) => sitemapEntry(postHref(post), post.data.date)),
		...albums.map((album) => sitemapEntry(albumHref(album), album.data.date)),
		...getAllCategories(posts).map((category) => sitemapEntry(categoryHref(category), latestDate(posts.filter((post) => post.data.categories.includes(category)).map((post) => post.data.date)))),
		...getAllCategories(posts).flatMap((category) => {
			const categoryPosts = posts.filter((post) => post.data.categories.includes(category));
			const categoryLastmod = latestDate(categoryPosts.map((post) => post.data.date));
			return paginatedPageNumbers(categoryPosts).filter((page) => page > 1).map((page) => sitemapEntry(paginationHref(categoryHref(category), page), categoryLastmod));
		}),
		...getAllTags(posts).map((tag) => sitemapEntry(tagHref(tag), latestDate(posts.filter((post) => post.data.tags.includes(tag)).map((post) => post.data.date)))),
		...getAllTags(posts).flatMap((tag) => {
			const tagPosts = posts.filter((post) => post.data.tags.includes(tag));
			const tagLastmod = latestDate(tagPosts.map((post) => post.data.date));
			return paginatedPageNumbers(tagPosts).filter((page) => page > 1).map((page) => sitemapEntry(paginationHref(tagHref(tag), page), tagLastmod));
		}),
		...getAllAuthors(posts).map((author) => sitemapEntry(authorHref(author), latestDate(posts.filter((post) => post.data.author === author).map((post) => post.data.date)))),
		...getAllAuthors(posts).flatMap((author) => {
			const authorPosts = posts.filter((post) => post.data.author === author);
			const authorLastmod = latestDate(authorPosts.map((post) => post.data.date));
			return paginatedPageNumbers(authorPosts).filter((page) => page > 1).map((page) => sitemapEntry(paginationHref(authorHref(author), page), authorLastmod));
		})
	].join("")}
</urlset>`;
	return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
//#endregion
//#region \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
//#endregion
export { page };
