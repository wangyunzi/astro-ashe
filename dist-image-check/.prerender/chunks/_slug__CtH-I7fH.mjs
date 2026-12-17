import { V as __exportAll, c as getPublishedPages, d as renderEntry, v as entrySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
import { t as $$LinksPageGroups } from "./LinksPageGroups_BdsPEq2w.mjs";
//#region src/pages/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const pages = await getPublishedPages();
	const dedicatedPageSlugs = /* @__PURE__ */ new Set([
		"about",
		"friends",
		"links",
		"memos"
	]);
	return pages.filter((page) => !dedicatedPageSlugs.has(entrySlug(page))).map((page) => ({
		page,
		slug: page.data.permalink.replace(/^\/+|\/+$/g, "")
	})).filter((entry) => entry.slug && !entry.slug.includes("/")).filter((entry) => Boolean(entry.slug)).map((page) => ({
		params: { slug: page.slug },
		props: { page: page.page }
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { page } = Astro.props;
	const { Content } = await renderEntry(page);
	const description = page.data.description || page.data.title;
	const descriptionEn = page.data.descriptionEn || page.data.titleEn;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": page.data.title,
		"titleEn": page.data.titleEn,
		"description": description,
		"descriptionEn": descriptionEn,
		"bodyClass": `page page-${entrySlug(page)}`
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": page.data.title,
		"titleEn": page.data.titleEn,
		"description": page.data.description,
		"descriptionEn": page.data.descriptionEn
	}, { "default": ($$result) => renderTemplate`${page.data.groups.length ? renderTemplate`${renderComponent($$result, "LinksPageGroups", $$LinksPageGroups, { "page": page })}` : null}${renderComponent($$result, "Content", Content, {})}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/[slug].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/[slug].astro";
var $$url = "/[slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
