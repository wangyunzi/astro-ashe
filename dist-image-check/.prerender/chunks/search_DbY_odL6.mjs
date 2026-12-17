import { L as asheConfig, V as __exportAll, l as getPublishedPosts } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/search.astro
var search_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Search,
	file: () => $$file,
	url: () => $$url
});
var $$Search = createComponent(async ($$result, $$props, $$slots) => {
	const posts = await getPublishedPosts();
	const pageConfig = asheConfig.pages.search;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"bodyClass": "search"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlogList", $$BlogList, {
		"posts": posts,
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"search": true
	})}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/search.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/search.astro";
var $$url = "/search/";
//#endregion
//#region \0virtual:astro:page:src/pages/search@_@astro
var page = () => search_exports;
//#endregion
export { page };
