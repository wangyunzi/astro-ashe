import { L as asheConfig, V as __exportAll } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
//#region src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
var $$Contact = createComponent(($$result, $$props, $$slots) => {
	const pageConfig = asheConfig.pages.contact;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"bodyClass": "page page-contact"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(pageConfig.introEn, "data-i18n-en")}>${pageConfig.intro}</p><p${addAttribute(pageConfig.noteEn, "data-i18n-en")}>${pageConfig.note}</p><form class="wpcf7"><p><label><span data-i18n="contact.name">姓名</span><input type="text" name="name"></label></p><p><label><span data-i18n="contact.email">邮箱</span><input type="email" name="email"></label></p><p><label><span data-i18n="contact.message">留言</span><textarea name="message"></textarea></label></p><p><button class="submit" type="submit" data-i18n="contact.send">发送</button></p></form>` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/contact.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/contact.astro";
var $$url = "/contact/";
//#endregion
//#region \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
//#endregion
export { page };
