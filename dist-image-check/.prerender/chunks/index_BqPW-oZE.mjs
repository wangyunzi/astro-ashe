import { V as __exportAll, a as getPageByPermalink, c as getPublishedPages, v as entrySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
//#region src/pages/[slug]/index.astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	return (await getPublishedPages()).filter((page) => ![
		"about",
		"friends",
		"links"
	].includes(entrySlug(page))).filter((page) => {
		const permalinkSlug = page.data.permalink.replace(/^\/+|\/+$/g, "");
		return permalinkSlug && permalinkSlug !== entrySlug(page);
	}).map((page) => page.data.permalink).filter((permalink) => permalink !== "/").map((permalink) => ({ params: { slug: permalink.replace(/^\/+|\/+$/g, "") } }));
}
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const page = await getPageByPermalink(`/${Astro.params.slug || ""}/`);
	if (!page) return Astro.redirect("/404");
	return Astro.redirect(page.data.permalink, 301);
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/[slug]/index.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/[slug]/index.astro";
var $$url = "/[slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/[slug]/index@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
