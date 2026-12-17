import { V as __exportAll, d as renderEntry, o as getPageBySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
import { t as $$LinksPageGroups } from "./LinksPageGroups_BdsPEq2w.mjs";
//#region src/pages/friends.astro
var friends_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Friends,
	file: () => $$file,
	url: () => $$url
});
var $$Friends = createComponent(async ($$result, $$props, $$slots) => {
	const friendsPage = await getPageBySlug("friends");
	if (!friendsPage) throw new Error("Missing friends data page: src/content/pages/friends.md");
	const { Content } = await renderEntry(friendsPage);
	const title = friendsPage.data.title;
	const titleEn = friendsPage.data.titleEn;
	const description = friendsPage.data.description || friendsPage.data.title;
	const descriptionEn = friendsPage.data.descriptionEn || friendsPage.data.titleEn;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": title,
		"titleEn": titleEn,
		"description": description,
		"descriptionEn": descriptionEn,
		"bodyClass": "page page-friends"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": title,
		"titleEn": titleEn,
		"description": description,
		"descriptionEn": descriptionEn
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "LinksPageGroups", $$LinksPageGroups, { "page": friendsPage })}${renderComponent($$result, "Content", Content, {})}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/friends.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/friends.astro";
var $$url = "/friends/";
//#endregion
//#region \0virtual:astro:page:src/pages/friends@_@astro
var page = () => friends_exports;
//#endregion
export { page };
