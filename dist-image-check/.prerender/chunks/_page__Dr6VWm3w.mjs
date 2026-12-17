import { E as paginatedPageNumbers, F as tagHref, M as slugify, T as paginatePosts, V as __exportAll, i as getAllTags, l as getPublishedPosts } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/tag/[slug]/page/[page].astro
var _page__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Page,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return getAllTags(posts).flatMap((tag) => {
		const tagPosts = posts.filter((post) => post.data.tags.includes(tag));
		return paginatedPageNumbers(tagPosts).filter((page) => page > 1).map((page) => ({
			params: {
				slug: slugify(tag),
				page: String(page)
			},
			props: {
				tag,
				posts: tagPosts,
				page
			}
		}));
	});
}
var $$Page = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const tag = Astro.props.tag;
	const postPage = paginatePosts(Astro.props.posts || [], Number(Astro.props.page || Astro.params.page || 1));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `标签：${tag} - 第 ${postPage.pagination.currentPage} 页`,
		"titleEn": `Tag: ${tag} - Page ${postPage.pagination.currentPage}`,
		"description": `标签 ${tag} 下的文章`,
		"descriptionEn": `Posts tagged ${tag}.`,
		"bodyClass": "archive tag paged"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlogList", $$BlogList, {
		"posts": postPage.items,
		"title": `标签：${tag}`,
		"titleEn": `Tag: ${tag}`,
		"description": `标签 ${tag} 下的文章。`,
		"descriptionEn": `Posts tagged ${tag}.`,
		"pagination": {
			...postPage.pagination,
			basePath: tagHref(tag)
		}
	})}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/tag/[slug]/page/[page].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/tag/[slug]/page/[page].astro";
var $$url = "/tag/[slug]/page/[page]/";
//#endregion
//#region \0virtual:astro:page:src/pages/tag/[slug]/page/[page]@_@astro
var page = () => _page__exports;
//#endregion
export { page };
