import { C as layoutHasRightSidebar, L as asheConfig, S as layoutHasLeftSidebar } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, u as renderSlot, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$Sidebar } from "./Sidebar_1L9b8T82.mjs";
//#region src/components/PageShell.astro
createAstro("https://astro.build");
var $$PageShell = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PageShell;
	const { title, titleEn, description, descriptionEn, centered = false } = Astro.props;
	const mainClass = `main-content clear-fix${asheConfig.layout.contentWidth === "boxed" ? " boxed-wrapper" : ""}`;
	const hasLeftSidebar = !centered && layoutHasLeftSidebar(asheConfig.layout.homeLayout);
	const hasRightSidebar = !centered && layoutHasRightSidebar(asheConfig.layout.homeLayout);
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(mainClass, "class")}${addAttribute(String(asheConfig.layout.sidebarSticky), "data-sidebar-sticky")} data-astro-cid-5224qgol>${hasLeftSidebar ? renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, {
		"side": "left",
		"data-astro-cid-5224qgol": true
	})}` : null}<div${addAttribute(["main-container", { "page-shell-centered": centered }], "class:list")} data-astro-cid-5224qgol><article class="page" data-astro-cid-5224qgol><header class="post-header" data-astro-cid-5224qgol><h1 class="page-title"${addAttribute(titleEn, "data-i18n-en")} data-astro-cid-5224qgol>${title}</h1>${description ? renderTemplate`<p class="page-description"${addAttribute(descriptionEn, "data-i18n-en")} data-astro-cid-5224qgol>${description}</p>` : null}</header><div class="post-content" data-astro-cid-5224qgol>${renderSlot($$result, $$slots["default"])}</div></article></div>${hasRightSidebar ? renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, {
		"side": "right",
		"data-astro-cid-5224qgol": true
	})}` : null}</div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/PageShell.astro", void 0);
//#endregion
export { $$PageShell as t };
