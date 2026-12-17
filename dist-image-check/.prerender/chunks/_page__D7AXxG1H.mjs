import { E as paginatedPageNumbers, L as asheConfig, T as paginatePosts, V as __exportAll, l as getPublishedPosts } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/page/[page].astro
var _page__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Page,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	return paginatedPageNumbers(await getPublishedPosts()).filter((page) => page > 1).map((page) => ({
		params: { page: String(page) },
		props: { page }
	}));
}
var $$Page = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const postPage = paginatePosts(await getPublishedPosts(), Number(Astro.props.page || Astro.params.page || 1));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `第 ${postPage.pagination.currentPage} 页`,
		"titleEn": `Page ${postPage.pagination.currentPage}`,
		"description": asheConfig.site.description,
		"descriptionEn": asheConfig.site.descriptionEn,
		"bodyClass": "home blog paged"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlogList", $$BlogList, {
		"posts": postPage.items,
		"pagination": {
			...postPage.pagination,
			basePath: "/"
		}
	})}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/page/[page].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/page/[page].astro";
var $$url = "/page/[page]/";
//#endregion
//#region \0virtual:astro:page:src/pages/page/[page]@_@astro
var page = () => _page__exports;
//#endregion
export { page };
