import { D as createComponent, E as createAstro, _ as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
//#region src/components/LinksPageGroups.astro
createAstro("https://astro.build");
var $$LinksPageGroups = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LinksPageGroups;
	const { page } = Astro.props;
	const groups = page.data.groups;
	const getAvatarInitial = (title) => title.trim().slice(0, 1).toUpperCase();
	return renderTemplate`${groups.length ? renderTemplate`${maybeRenderHead($$result)}<div class="links-page-groups ashe-link-cards"${addAttribute(page.data.title, "aria-label")}>${groups.map((group) => renderTemplate`<section class="links-page-group"><h2${addAttribute(group.titleEn, "data-i18n-en")}>${group.title}</h2><div class="links-page-grid">${group.items.map((item) => renderTemplate`<a class="links-page-card"${addAttribute(item.href, "href")} target="_blank" rel="noreferrer"><span class="links-page-card-icon" aria-hidden="true">${item.avatar ? renderTemplate`<img${addAttribute(item.avatar, "src")} alt="" loading="lazy" decoding="async">` : renderTemplate`<span class="links-page-card-initial">${getAvatarInitial(item.title)}</span>`}</span><span class="links-page-card-content"><strong${addAttribute(item.titleEn, "data-i18n-en")}>${item.title}</strong><span${addAttribute(item.descriptionEn, "data-i18n-en")}>${item.description}</span></span></a>`)}</div></section>`)}</div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/LinksPageGroups.astro", void 0);
//#endregion
export { $$LinksPageGroups as t };
