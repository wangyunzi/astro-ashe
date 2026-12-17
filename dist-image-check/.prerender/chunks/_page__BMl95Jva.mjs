import { L as asheConfig, V as __exportAll, l as getPublishedPosts } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, o as renderComponent, p as renderTemplate } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
import { t as $$PageShell } from "./PageShell_CtXFGuYT.mjs";
import { t as $$BlogPagination } from "./BlogPagination_CD1NLyzB.mjs";
import { t as $$ArchiveYearGroups } from "./ArchiveYearGroups_CjWoswuQ.mjs";
//#region src/pages/archives/page/[page].astro
var _page__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Page,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	const perPage = asheConfig.pages.archives.perPage;
	const archiveYearGroups = posts.reduce((items, post) => {
		const year = post.data.date.getFullYear();
		const current = items[items.length - 1];
		if (current?.year === year) current.posts.push(post);
		else items.push({
			year,
			posts: [post]
		});
		return items;
	}, []);
	const totalPages = Math.max(1, Math.ceil(archiveYearGroups.length / perPage));
	return Array.from({ length: totalPages }, (_, index) => index + 1).filter((page) => page > 1).map((page) => ({
		params: { page: String(page) },
		props: { page }
	}));
}
var $$Page = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const posts = await getPublishedPosts();
	const pageConfig = asheConfig.pages.archives;
	const perPage = pageConfig.perPage;
	const archiveYearGroups = posts.reduce((items, post) => {
		const year = post.data.date.getFullYear();
		const current = items[items.length - 1];
		if (current?.year === year) current.posts.push(post);
		else items.push({
			year,
			posts: [post]
		});
		return items;
	}, []);
	const totalPages = Math.max(1, Math.ceil(archiveYearGroups.length / perPage));
	const currentPage = Number(Astro.props.page || Astro.params.page || 1);
	const start = (currentPage - 1) * perPage;
	const currentPosts = archiveYearGroups.slice(start, start + perPage).flatMap((group) => group.posts);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${pageConfig.title} - 第 ${currentPage} 页`,
		"titleEn": `${pageConfig.titleEn} - Page ${currentPage}`,
		"description": pageConfig.description,
		"descriptionEn": pageConfig.descriptionEn,
		"bodyClass": "page page-archives archive paged"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"title": pageConfig.title,
		"titleEn": pageConfig.titleEn
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ArchiveYearGroups", $$ArchiveYearGroups, { "posts": currentPosts })}${renderComponent($$result, "BlogPagination", $$BlogPagination, { "pagination": {
		currentPage,
		totalPages,
		perPage,
		totalItems: archiveYearGroups.length,
		basePath: "/archives/"
	} })}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/archives/page/[page].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/archives/page/[page].astro";
var $$url = "/archives/page/[page]/";
//#endregion
//#region \0virtual:astro:page:src/pages/archives/page/[page]@_@astro
var page = () => _page__exports;
//#endregion
export { page };
