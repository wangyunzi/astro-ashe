import { M as slugify, T as paginatePosts, V as __exportAll, g as categoryHref, l as getPublishedPosts, r as getAllCategories, t as findBySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/category/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return getAllCategories(posts).map((category) => ({
		params: { slug: slugify(category) },
		props: {
			category,
			posts: posts.filter((post) => post.data.categories.includes(category))
		}
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const allPosts = await getPublishedPosts();
	const { slug } = Astro.params;
	const category = Astro.props.category || findBySlug(getAllCategories(allPosts), slug || "");
	const postPage = paginatePosts(Astro.props.posts || [], 1);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `分类：${category}`,
		"titleEn": `Category: ${category}`,
		"description": `分类 ${category} 下的文章`,
		"descriptionEn": `Posts in ${category}.`,
		"bodyClass": "archive category"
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
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/category/[slug].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/category/[slug].astro";
var $$url = "/category/[slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/category/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
