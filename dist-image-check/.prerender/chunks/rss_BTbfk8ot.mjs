import { L as asheConfig, V as __exportAll, j as postSummary, k as postHref, l as getPublishedPosts, y as excerpt } from "./content_C2Q3gSzJ.mjs";
//#region src/pages/rss.xml.ts
var rss_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var siteUrl = asheConfig.site.url.replace(/\/$/, "");
function absoluteUrl(path) {
	return new URL(path, `${siteUrl}/`).toString();
}
function escapeXml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function cdata(value) {
	return `<![CDATA[${value.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
}
async function GET() {
	const items = (await getPublishedPosts()).map((post) => {
		const url = absoluteUrl(postHref(post));
		const categories = post.data.categories.map((category) => `<category>${escapeXml(category)}</category>`).join("");
		return `
        <item>
          <title>${escapeXml(post.data.title)}</title>
          <link>${url}</link>
          <guid isPermaLink="true">${url}</guid>
          <pubDate>${post.data.date.toUTCString()}</pubDate>
          <description>${cdata(excerpt(postSummary(post)))}</description>
          ${categories}
        </item>
      `;
	}).join("");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(asheConfig.site.title)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(asheConfig.site.description)}</description>
    <language>${escapeXml(asheConfig.site.language)}</language>
    <lastBuildDate>${(/* @__PURE__ */ new Date()).toUTCString()}</lastBuildDate>
    <atom:link href="${absoluteUrl(asheConfig.rss.path)}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;
	return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
//#endregion
//#region \0virtual:astro:page:src/pages/rss.xml@_@ts
var page = () => rss_xml_exports;
//#endregion
export { page };
