import { V as __exportAll, d as renderEntry, o as getPageBySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
//#region src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(async ($$result, $$props, $$slots) => {
	const page = await getPageBySlug("about");
	if (!page) throw new Error("Missing content page: about");
	const { Content } = await renderEntry(page);
	const description = page.data.description || page.data.title;
	const descriptionEn = page.data.descriptionEn || page.data.titleEn;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": page.data.title,
		"titleEn": page.data.titleEn,
		"description": description,
		"descriptionEn": descriptionEn,
		"bodyClass": "page page-about"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": page.data.title,
		"titleEn": page.data.titleEn
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Content", Content, {})}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/about.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/about.astro";
var $$url = "/about/";
//#endregion
//#region \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
//#endregion
export { page };
