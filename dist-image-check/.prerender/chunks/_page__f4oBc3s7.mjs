import { E as paginatedPageNumbers, M as slugify, T as paginatePosts, V as __exportAll, l as getPublishedPosts, m as authorHref, n as getAllAuthors } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/author/[slug]/page/[page].astro
var _page__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Page,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return getAllAuthors(posts).flatMap((author) => {
		const authorPosts = posts.filter((post) => post.data.author === author);
		return paginatedPageNumbers(authorPosts).filter((page) => page > 1).map((page) => ({
			params: {
				slug: slugify(author),
				page: String(page)
			},
			props: {
				author,
				posts: authorPosts,
				page
			}
		}));
	});
}
var $$Page = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const author = Astro.props.author;
	const postPage = paginatePosts(Astro.props.posts || [], Number(Astro.props.page || Astro.params.page || 1));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `作者：${author} - 第 ${postPage.pagination.currentPage} 页`,
		"titleEn": `Author: ${author} - Page ${postPage.pagination.currentPage}`,
		"description": `${author} 发布的文章`,
		"descriptionEn": `Posts published by ${author}.`,
		"bodyClass": "archive author paged"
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
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/author/[slug]/page/[page].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/author/[slug]/page/[page].astro";
var $$url = "/author/[slug]/page/[page]/";
//#endregion
//#region \0virtual:astro:page:src/pages/author/[slug]/page/[page]@_@astro
var page = () => _page__exports;
//#endregion
export { page };
