import { V as __exportAll, d as renderEntry, o as getPageBySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, _ as maybeRenderHead, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
//#region src/pages/memos.astro
var memos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Memos,
	file: () => $$file,
	url: () => $$url
});
var $$Memos = createComponent(async ($$result, $$props, $$slots) => {
	const page = await getPageBySlug("memos");
	if (!page) throw new Error("Missing content page: memos");
	const { Content } = await renderEntry(page);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": page.data.title,
		"titleEn": page.data.titleEn,
		"description": page.data.description || page.data.title,
		"descriptionEn": page.data.descriptionEn || page.data.titleEn,
		"bodyClass": "page page-memos",
		"data-astro-cid-v7w2ewoi": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": page.data.title,
		"titleEn": page.data.titleEn,
		"centered": true,
		"data-astro-cid-v7w2ewoi": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="moments-stream" data-astro-cid-v7w2ewoi><details class="moments-on-this-day" id="moments-on-this-day" open data-astro-cid-v7w2ewoi><summary data-i18n-en="On this day" data-astro-cid-v7w2ewoi>那年今日</summary><div class="moments-history-list" data-moments-history aria-live="polite" data-astro-cid-v7w2ewoi></div></details>${renderComponent($$result, "Content", Content, { "data-astro-cid-v7w2ewoi": true })}</div>` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/memos.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/memos.astro";
var $$url = "/memos/";
//#endregion
//#region \0virtual:astro:page:src/pages/memos@_@astro
var page = () => memos_exports;
//#endregion
export { page };
