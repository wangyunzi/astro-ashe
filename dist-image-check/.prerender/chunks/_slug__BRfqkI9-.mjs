import { F as tagHref, M as slugify, T as paginatePosts, V as __exportAll, i as getAllTags, l as getPublishedPosts, t as findBySlug } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$BlogList } from "./BlogList_DaUxoAVC.mjs";
//#region src/pages/tag/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return getAllTags(posts).map((tag) => ({
		params: { slug: slugify(tag) },
		props: {
			tag,
			posts: posts.filter((post) => post.data.tags.includes(tag))
		}
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const allPosts = await getPublishedPosts();
	const { slug } = Astro.params;
	const tag = Astro.props.tag || findBySlug(getAllTags(allPosts), slug || "");
	const postPage = paginatePosts(Astro.props.posts || [], 1);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `标签：${tag}`,
		"titleEn": `Tag: ${tag}`,
		"description": `标签 ${tag} 下的文章`,
		"descriptionEn": `Posts tagged ${tag}.`,
		"bodyClass": "archive tag"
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
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/tag/[slug].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/tag/[slug].astro";
var $$url = "/tag/[slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/tag/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
