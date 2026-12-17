import { L as asheConfig, V as __exportAll } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, _ as maybeRenderHead, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
//#region src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	const pageConfig = asheConfig.pages.notFound;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"bodyClass": "error404"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="no-result-found"><h3 data-i18n="blog.noResultsTitle">没有找到内容</h3><p data-i18n="error.notFoundText">你访问的页面不存在。</p></div>` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/404.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/404.astro";
var $$url = "/404/";
//#endregion
//#region \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
//#endregion
export { page };
