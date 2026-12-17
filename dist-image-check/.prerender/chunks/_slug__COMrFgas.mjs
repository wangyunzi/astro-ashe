import { M as slugify, T as paginatePosts, V as __exportAll, l as getPublishedPosts, m as authorHref, n as getAllAuthors, t as findBySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/author/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return getAllAuthors(posts).map((author) => ({
		params: { slug: slugify(author) },
		props: {
			author,
			posts: posts.filter((post) => post.data.author === author)
		}
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const allPosts = await getPublishedPosts();
	const { slug } = Astro.params;
	const author = Astro.props.author || findBySlug(getAllAuthors(allPosts), slug || "");
	const postPage = paginatePosts(Astro.props.posts || [], 1);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `作者：${author}`,
		"titleEn": `Author: ${author}`,
		"description": `${author} 发布的文章`,
		"descriptionEn": `Posts published by ${author}.`,
		"bodyClass": "archive author"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlogList", $$BlogList, {
		"posts": postPage.items,
		"title": `作者：${author}`,
		"titleEn": `Author: ${author}`,
		"description": `${author} 发布的文章。`,
		"descriptionEn": `Posts published by ${author}.`,
		"pagination": {
			...postPage.pagination,
			basePath: authorHref(author)
		}
	})}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/author/[slug].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/author/[slug].astro";
var $$url = "/author/[slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/author/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
