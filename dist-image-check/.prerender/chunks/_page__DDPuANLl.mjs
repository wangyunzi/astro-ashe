import { E as paginatedPageNumbers, M as slugify, T as paginatePosts, V as __exportAll, g as categoryHref, l as getPublishedPosts, r as getAllCategories } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/category/[slug]/page/[page].astro
var _page__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Page,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return getAllCategories(posts).flatMap((category) => {
		const categoryPosts = posts.filter((post) => post.data.categories.includes(category));
		return paginatedPageNumbers(categoryPosts).filter((page) => page > 1).map((page) => ({
			params: {
				slug: slugify(category),
				page: String(page)
			},
			props: {
				category,
				posts: categoryPosts,
				page
			}
		}));
	});
}
var $$Page = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const category = Astro.props.category;
	const postPage = paginatePosts(Astro.props.posts || [], Number(Astro.props.page || Astro.params.page || 1));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `分类：${category} - 第 ${postPage.pagination.currentPage} 页`,
		"titleEn": `Category: ${category} - Page ${postPage.pagination.currentPage}`,
		"description": `分类 ${category} 下的文章`,
		"descriptionEn": `Posts in ${category}.`,
		"bodyClass": "archive category paged"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlogList", $$BlogList, {
		"posts": postPage.items,
		"title": `分类：${category}`,
		"titleEn": `Category: ${category}`,
		"description": `分类 ${category} 下的文章。`,
		"descriptionEn": `Posts in ${category}.`,
		"pagination": {
			...postPage.pagination,
			basePath: categoryHref(category)
		}
	})}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/category/[slug]/page/[page].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/category/[slug]/page/[page].astro";
var $$url = "/category/[slug]/page/[page]/";
//#endregion
//#region \0virtual:astro:page:src/pages/category/[slug]/page/[page]@_@astro
var page = () => _page__exports;
//#endregion
export { page };
