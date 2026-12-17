import { L as asheConfig } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { n as $$SidebarWidgets } from "./BaseLayout_D9ZYV7Vr.mjs";
//#region src/components/Sidebar.astro
createAstro("https://astro.build");
var $$Sidebar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Sidebar;
	const { side, homeRight = false } = Astro.props;
	const isHomeRight = side === "right" && homeRight;
	const hasWidgets = isHomeRight || asheConfig.sidebar.about.enabled || asheConfig.sidebar.recentPosts.enabled || asheConfig.social.enabled;
	const wrapClass = side === "left" ? "sidebar-left-wrap" : "sidebar-right-wrap";
	const asideClass = side === "left" ? "sidebar-left" : "sidebar-right";
	return renderTemplate`${hasWidgets && renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(wrapClass, "class")}><aside${addAttribute(asideClass, "class")}>${renderComponent($$result, "SidebarWidgets", $$SidebarWidgets, { "variant": isHomeRight ? "home-right" : "sidebar" })}</aside></div>`}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/Sidebar.astro", void 0);
//#endregion
export { $$Sidebar as t };
