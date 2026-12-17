import { I as imagePreview, L as asheConfig, O as postCover, T as paginatePosts, V as __exportAll, g as categoryHref, j as postSummary, k as postHref, l as getPublishedPosts, x as formatDate, y as excerpt } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, s as Fragment, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/components/FeaturedLinks.astro
var $$FeaturedLinks = createComponent(($$result, $$props, $$slots) => {
	const links = asheConfig.featuredLinks.items;
	const className = `${asheConfig.layout.linksWidth === "boxed" ? " boxed-wrapper" : ""} clear-fix`;
	return renderTemplate`${asheConfig.featuredLinks.enabled && links.length ? renderTemplate`${maybeRenderHead($$result)}<div id="featured-links"${addAttribute(className, "class")}>${links.map((item) => renderTemplate`<div class="featured-link"><img${addAttribute(imagePreview(item.image)?.smallSrc ?? item.image, "src")}${addAttribute(item.title, "alt")} loading="lazy" decoding="async"><a${addAttribute(item.href, "href")}><div class="cv-outer"><div class="cv-inner"><h6>${item.title}</h6></div></div></a></div>`)}</div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/FeaturedLinks.astro", void 0);
//#endregion
//#region src/components/FeaturedSlider.astro
createAstro("https://astro.build");
var $$FeaturedSlider = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FeaturedSlider;
	const { posts } = Astro.props;
	const sliderPosts = posts.map((post) => ({
		post,
		cover: postCover(post)
	})).filter(({ cover }) => !asheConfig.featuredSlider.requireImages || cover).slice(0, asheConfig.featuredSlider.amount).map(({ post, cover }) => ({
		post,
		cover,
		preview: imagePreview(cover)
	}));
	const areaClass = `featured-slider-area${asheConfig.layout.sliderWidth === "boxed" ? " boxed-wrapper" : ""}`;
	const sliderClass = `ashe-astro-slider${asheConfig.layout.sliderWidth === "boxed" ? " boxed-wrapper" : ""}`;
	return renderTemplate`${asheConfig.featuredSlider.enabled && sliderPosts.length ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(areaClass, "class")}><div id="featured-slider"${addAttribute(sliderClass, "class")} data-slick="{&quot;slidesToShow&quot;:1,&quot;fade&quot;:true}"${addAttribute(String(asheConfig.featuredSlider.autoplay), "data-autoplay")}${addAttribute(String(asheConfig.featuredSlider.intervalMs), "data-interval")}>${sliderPosts.map(({ post, cover, preview }, index) => renderTemplate`<div${addAttribute(["slider-item", index === 0 && "slick-current"], "class:list")}><div class="slider-item-bg">${cover ? renderTemplate`<img${addAttribute(index === 0 ? preview?.src ?? cover : void 0, "src")}${addAttribute(index === 0 ? preview?.srcset : void 0, "srcset")}${addAttribute(preview ? "100vw" : void 0, "sizes")}${addAttribute(index > 0 ? preview?.src ?? cover : void 0, "data-slide-src")}${addAttribute(index > 0 ? preview?.srcset : void 0, "data-slide-srcset")}${addAttribute(preview?.width, "width")}${addAttribute(preview?.height, "height")}${addAttribute(index === 0 ? "high" : void 0, "fetchpriority")} decoding="async" alt="">` : null}</div><div class="cv-container image-overlay"><div class="cv-outer"><div class="cv-inner"><div class="slider-info"><div class="slider-categories">${post.data.categories.map((category, categoryIndex) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<a${addAttribute(categoryHref(category), "href")}>${category}</a>${categoryIndex < post.data.categories.length - 1 ? ", " : ""}` })}`)}</div><h2 class="slider-title"><a${addAttribute(postHref(post), "href")}>${post.data.title}</a></h2><div class="slider-content">${excerpt(postSummary(post), 24)}</div><div class="slider-read-more"><a${addAttribute(postHref(post), "href")} data-i18n="post.readMore">阅读更多</a></div><time class="slider-date"${addAttribute(post.data.date.toISOString(), "datetime")} data-i18n-date>${formatDate(post.data.date)}</time></div></div></div></div></div>`)}${asheConfig.featuredSlider.navigation ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<span class="prev-arrow icon-left-open-big"></span><span class="next-arrow icon-right-open-big"></span>` })}` : null}${asheConfig.featuredSlider.pagination ? renderTemplate`<ul class="slider-dots">${sliderPosts.map((_, index) => renderTemplate`<li${addAttribute([index === 0 && "slick-active"], "class:list")}></li>`)}</ul>` : null}</div></div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/FeaturedSlider.astro", void 0);
//#endregion
//#region src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const posts = await getPublishedPosts();
	const featuredPosts = posts.filter((post) => post.data.featured);
	const sliderPosts = featuredPosts.length ? featuredPosts : posts;
	const postPage = paginatePosts(posts, 1);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": asheConfig.site.title,
		"titleEn": asheConfig.site.title,
		"description": asheConfig.site.description,
		"descriptionEn": asheConfig.site.descriptionEn,
		"bodyClass": "home blog"
	}, { "default": ($$result) => renderTemplate`${asheConfig.featuredSlider.location === "top" ? renderTemplate`${renderComponent($$result, "FeaturedSlider", $$FeaturedSlider, { "posts": sliderPosts })}` : null}${renderComponent($$result, "FeaturedLinks", $$FeaturedLinks, {})}${asheConfig.featuredSlider.location === "before-posts" ? renderTemplate`${renderComponent($$result, "FeaturedSlider", $$FeaturedSlider, { "posts": sliderPosts })}` : null}${renderComponent($$result, "BlogList", $$BlogList, {
		"posts": postPage.items,
		"pagination": {
			...postPage.pagination,
			basePath: "/"
		}
	})}${asheConfig.featuredSlider.location === "after-posts" ? renderTemplate`${renderComponent($$result, "FeaturedSlider", $$FeaturedSlider, { "posts": sliderPosts })}` : null}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/index.astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/index.astro";
//#endregion
//#region \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
//#endregion
export { page };
