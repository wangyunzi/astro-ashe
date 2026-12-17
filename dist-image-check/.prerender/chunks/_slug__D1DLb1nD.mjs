import { C as layoutHasRightSidebar, I as imagePreview, L as asheConfig, S as layoutHasLeftSidebar, V as __exportAll, b as extractMarkdownImages, s as getPublishedAlbums, v as entrySlug, x as formatDate } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, s as Fragment, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$Sidebar } from "./Sidebar_1L9b8T82.mjs";
//#region src/components/AlbumLayout.astro
createAstro("https://astro.build");
var $$AlbumLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AlbumLayout;
	const { album } = Astro.props;
	const images = extractMarkdownImages(album.body);
	const mainClass = `main-content clear-fix${asheConfig.layout.singleWidth === "boxed" ? " boxed-wrapper" : ""}`;
	const hasLeftSidebar = layoutHasLeftSidebar(asheConfig.layout.homeLayout);
	const hasRightSidebar = layoutHasRightSidebar(asheConfig.layout.homeLayout);
	const galleryImages = images.map((image) => ({
		...image,
		preview: imagePreview(image.src)
	}));
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(mainClass, "class")}${addAttribute(String(asheConfig.layout.sidebarSticky), "data-sidebar-sticky")}>${hasLeftSidebar ? renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, { "side": "left" })}` : null}<div class="main-container"><section class="page album-page"><header class="post-header"><h1 class="page-title">${album.data.title}</h1><div class="post-meta clear-fix"><time class="post-date"${addAttribute(album.data.date.toISOString(), "datetime")} data-i18n-date>${formatDate(album.data.date)}</time></div></header><div id="main" class="album-main"><div class="inner">${images.length ? renderTemplate`<div class="gallery-container">${galleryImages.map((image) => renderTemplate`<div class="picture-container"><a class="lazy-image-shell" target="_blank" rel="noopener"${addAttribute(image.src, "href")}${addAttribute(album.data.title, "data-lightbox")}${addAttribute(image.title || image.alt, "data-title")}><picture><img${addAttribute(image.preview?.smallSrc ?? image.src, "src")}${addAttribute(image.preview?.srcset, "srcset")}${addAttribute(image.preview ? "(max-width: 560px) 48vw, (max-width: 900px) 32vw, 300px" : void 0, "sizes")}${addAttribute(image.alt, "alt")} class="img-thumbnail js-lazy-image" loading="lazy" decoding="async" width="400" height="300"></picture></a></div>`)}</div>` : renderTemplate`<div class="no-result-found"><h3 data-i18n="gallery.noPhotosTitle">这个相簿还没有图片</h3><p data-i18n="gallery.noPhotosText">请在相册 Markdown 文件中使用图片语法添加照片。</p></div>`}</div></div></section></div>${hasRightSidebar ? renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, { "side": "right" })}` : null}</div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/AlbumLayout.astro", void 0);
//#endregion
//#region src/pages/gallery/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	return (await getPublishedAlbums()).map((album) => ({
		params: { slug: entrySlug(album) },
		props: { album }
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { album } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": album.data.title,
		"description": album.data.description || album.data.title,
		"bodyClass": "page page-album"
	}, {
		"default": ($$result) => renderTemplate`${renderComponent($$result, "AlbumLayout", $$AlbumLayout, { "album": album })}`,
		"head": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "head" }, { "default": ($$result) => renderTemplate`<link href="https://cdn.staticfile.org/lightbox2/2.11.3/css/lightbox.min.css" rel="stylesheet">` })}`,
		"scripts": ($$result) => renderTemplate`<script src="https://cdn.staticfile.org/lightbox2/2.11.3/js/lightbox-plus-jquery.min.js" charset="utf-8"><\/script>`
	})}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/gallery/[slug].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/gallery/[slug].astro";
var $$url = "/gallery/[slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/gallery/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
