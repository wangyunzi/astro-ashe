import { L as asheConfig, V as __exportAll, l as getPublishedPosts } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
import { t as $$ArchiveYearGroups } from "./ArchiveYearGroups_CjWoswuQ.mjs";
//#region src/pages/archives.astro
var archives_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Archives,
	file: () => $$file,
	url: () => $$url
});
var $$Archives = createComponent(async ($$result, $$props, $$slots) => {
	const posts = await getPublishedPosts();
	const pageConfig = asheConfig.pages.archives;
	const currentYear = Number(new Intl.DateTimeFormat("en", {
		year: "numeric",
		timeZone: "Asia/Shanghai"
	}).format(/* @__PURE__ */ new Date()));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"bodyClass": "page page-archives archive",
		"data-astro-cid-qrvccrs6": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"centered": true,
		"data-astro-cid-qrvccrs6": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ArchiveYearGroups", $$ArchiveYearGroups, {
		"posts": posts,
		"openYear": currentYear,
		"data-astro-cid-qrvccrs6": true
	})}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/archives.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/archives.astro";
var $$url = "/archives/";
//#endregion
//#region \0virtual:astro:page:src/pages/archives@_@astro
var page = () => archives_exports;
//#endregion
export { page };
