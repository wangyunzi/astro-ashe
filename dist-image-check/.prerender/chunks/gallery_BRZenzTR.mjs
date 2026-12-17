import { I as imagePreview, L as asheConfig, V as __exportAll, b as extractMarkdownImages, f as albumCover, p as albumHref, s as getPublishedAlbums, x as formatDate } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
//#region src/components/GalleryIndex.astro
createAstro("https://astro.build");
var $$GalleryIndex = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GalleryIndex;
	const { albums } = Astro.props;
	const albumCards = albums.map((album) => ({
		album,
		cover: albumCover(album),
		preview: imagePreview(albumCover(album)),
		photoCount: extractMarkdownImages(album.body).length
	}));
	return renderTemplate`${albumCards.length ? renderTemplate`${maybeRenderHead($$result)}<div class="gallery-album-grid">${albumCards.map(({ album, cover, preview, photoCount }) => renderTemplate`<article class="gallery-album-card"><a class="gallery-album-cover lazy-image-shell"${addAttribute(albumHref(album), "href")}${addAttribute(`打开相簿：${album.data.title}`, "aria-label")}${addAttribute(`Open album: ${album.data.title}`, "data-i18n-aria-label-en")}>${cover ? renderTemplate`<img${addAttribute(preview?.smallSrc ?? cover, "src")}${addAttribute(preview?.srcset, "srcset")}${addAttribute(preview ? "(max-width: 560px) 48vw, (max-width: 900px) 32vw, 300px" : void 0, "sizes")}${addAttribute(album.data.title, "alt")} class="js-lazy-image" loading="lazy" decoding="async" width="400" height="400">` : null}<span class="gallery-album-overlay"><span class="gallery-album-title">${album.data.title}</span><span class="gallery-album-meta"><time${addAttribute(album.data.date.toISOString(), "datetime")} data-i18n-date>${formatDate(album.data.date)}</time><span${addAttribute(`${photoCount} ${photoCount === 1 ? "photo" : "photos"}`, "data-i18n-en")}>${photoCount} 张照片</span></span></span></a></article>`)}</div>` : renderTemplate`<div class="no-result-found"><h3 data-i18n="gallery.noAlbumsTitle">没有找到相册</h3><p data-i18n="gallery.noAlbumsText">在 src/content/album 中添加 Markdown 相册后，会显示在这里。</p></div>`}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/GalleryIndex.astro", void 0);
//#endregion
//#region src/pages/gallery.astro
var gallery_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Gallery,
	file: () => $$file,
	url: () => $$url
});
var $$Gallery = createComponent(async ($$result, $$props, $$slots) => {
	const albums = await getPublishedAlbums();
	const pageConfig = asheConfig.pages.gallery;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"bodyClass": "page page-gallery"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(pageConfig.introEn, "data-i18n-en")}>${pageConfig.intro}</p>${renderComponent($$result, "GalleryIndex", $$GalleryIndex, { "albums": albums })}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/gallery.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/gallery.astro";
var $$url = "/gallery/";
//#endregion
//#region \0virtual:astro:page:src/pages/gallery@_@astro
var page = () => gallery_exports;
//#endregion
export { page };
