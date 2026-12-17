import { C as layoutHasRightSidebar, I as imagePreview, L as asheConfig, N as stripHtml, O as postCover, S as layoutHasLeftSidebar, g as categoryHref, j as postSummary, k as postHref, m as authorHref, w as layoutIsList, x as formatDate, y as excerpt } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, o as renderComponent, p as renderTemplate, s as Fragment, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$Sidebar } from "./Sidebar_1L9b8T82.mjs";
import { t as $$BlogPagination } from "./BlogPagination_CD1NLyzB.mjs";
//#region src/components/PostCard.astro
createAstro("https://astro.build");
var $$PostCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PostCard;
	const { post, list = false } = Astro.props;
	const articleClass = [
		"blog-post",
		"post",
		postCover(post) && "has-post-thumbnail",
		list && "clear-fix",
		asheConfig.blog.showDropcaps && "ashe-dropcaps"
	].filter(Boolean).join(" ");
	const description = asheConfig.blog.postDescription === "excerpt" ? excerpt(postSummary(post), asheConfig.blog.excerptWords) : postSummary(post);
	const cover = postCover(post);
	const preview = imagePreview(cover);
	return renderTemplate`${maybeRenderHead($$result)}<article${addAttribute(articleClass, "class")}>${cover ? renderTemplate`<div class="post-media"><a${addAttribute(postHref(post), "href")}${addAttribute(post.data.title, "aria-label")}></a><img${addAttribute(preview?.src ?? cover, "src")}${addAttribute(preview?.srcset, "srcset")}${addAttribute(preview ? "(max-width: 768px) 100vw, 768px" : void 0, "sizes")}${addAttribute(preview?.width, "width")}${addAttribute(preview?.height, "height")}${addAttribute(post.data.title, "alt")} loading="lazy" decoding="async"></div>` : null}<div class="post-content-wrap"><header class="post-header">${asheConfig.blog.showCategories && post.data.categories.length ? renderTemplate`<div class="post-categories">${post.data.categories.map((category, index) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<a${addAttribute(categoryHref(category), "href")}>${category}</a>${index < post.data.categories.length - 1 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`&nbsp;&nbsp;` })}` : null}` })}`)}</div>` : null}<h2 class="post-title"><a${addAttribute(postHref(post), "href")}>${post.data.title}</a></h2>${asheConfig.blog.showDate ? renderTemplate`<div class="post-meta clear-fix">${list && asheConfig.blog.showAuthor ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<span class="post-author"><a${addAttribute(authorHref(post.data.author), "href")}>${post.data.author}</a></span><span class="meta-sep">/</span>` })}` : null}${asheConfig.blog.showDate ? renderTemplate`<time class="post-date"${addAttribute(post.data.date.toISOString(), "datetime")} data-i18n-date>${formatDate(post.data.date)}</time>` : null}</div>` : null}</header>${asheConfig.blog.postDescription !== "none" ? renderTemplate`<div class="post-content"><p>${description}</p></div>` : null}<div class="read-more"><a${addAttribute(postHref(post), "href")} data-i18n="post.readMore">阅读更多</a></div></div>${!list ? renderTemplate`<footer class="post-footer">${asheConfig.blog.showAuthor ? renderTemplate`<span class="post-author"><a${addAttribute(authorHref(post.data.author), "href")}><img${addAttribute(asheConfig.author.fallbackAvatar, "src")} alt="" width="30" height="30" loading="lazy" decoding="async"></a><a${addAttribute(authorHref(post.data.author), "href")}>${post.data.author}</a></span>` : null}</footer>` : null}</article>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/PostCard.astro", void 0);
//#endregion
//#region src/components/BlogList.astro
createAstro("https://astro.build");
var $$BlogList = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlogList;
	const { posts, title, titleEn, description, descriptionEn, layout = asheConfig.layout.homeLayout, pagination, search = false } = Astro.props;
	const mainClass = `main-content clear-fix${asheConfig.layout.contentWidth === "boxed" ? " boxed-wrapper" : ""}`;
	const hasLeftSidebar = layoutHasLeftSidebar(layout);
	const hasRightSidebar = layoutHasRightSidebar(layout);
	const list = layoutIsList(layout);
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(mainClass, "class")}${addAttribute(layout, "data-layout")}${addAttribute(String(asheConfig.layout.sidebarSticky), "data-sidebar-sticky")}>${hasLeftSidebar ? renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, { "side": "left" })}` : null}<div class="main-container">${title || description ? renderTemplate`<div class="category-description">${title ? renderTemplate`<h4${addAttribute(titleEn, "data-i18n-en")}>${title}</h4>` : null}${description ? renderTemplate`<p${addAttribute(descriptionEn, "data-i18n-en")}>${description}</p>` : null}${search ? renderTemplate`<form class="search-page-form" action="/search/" method="get" role="search" data-search-page-form><label for="search-page-query" class="screen-reader-text" data-i18n="ui.search">搜索</label><input id="search-page-query" type="search" name="q" placeholder="搜索文章..." data-i18n-placeholder="search.inputPlaceholder"></form>` : null}</div>` : null}<ul class="blog-grid"${addAttribute(search ? "search-results" : void 0, "id")}>${posts.length ? posts.map((post) => renderTemplate`<li${addAttribute(stripHtml([
		post.data.title,
		postSummary(post),
		post.body || "",
		post.data.author,
		post.data.categories.join(" "),
		post.data.tags.join(" ")
	].join(" ")), "data-search-item")}>${renderComponent($$result, "PostCard", $$PostCard, {
		"post": post,
		"list": list
	})}</li>`) : renderTemplate`<li><div class="no-result-found"><h3 data-i18n="blog.noResultsTitle">没有找到内容</h3><p data-i18n="blog.noResultsText">没有文章匹配当前搜索条件。</p></div></li>`}${search ? renderTemplate`<li class="search-no-results" data-search-empty hidden><div class="no-result-found"><h3 data-i18n="blog.noResultsTitle">没有找到内容</h3><p data-i18n="blog.noResultsText">没有文章匹配当前搜索条件。</p></div></li>` : null}</ul>${pagination && pagination.totalPages > 1 ? renderTemplate`${renderComponent($$result, "BlogPagination", $$BlogPagination, { "pagination": pagination })}` : null}</div>${hasRightSidebar ? renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, {
		"side": "right",
		"homeRight": Astro.url.pathname === "/"
	})}` : null}</div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/BlogList.astro", void 0);
//#endregion
export { $$BlogList as t };
