import { D as paginationHref } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
//#region src/components/BlogPagination.astro
createAstro("https://astro.build");
var $$BlogPagination = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlogPagination;
	const { pagination } = Astro.props;
	const { basePath, currentPage, totalPages } = pagination;
	function visiblePages() {
		const pages = [];
		for (let page = 1; page <= totalPages; page += 1) {
			const isEdge = page === 1 || page === totalPages;
			const isNearCurrent = Math.abs(page - currentPage) <= 2;
			if (isEdge || isNearCurrent) pages.push(page);
			else if (page < currentPage && !pages.includes("start-ellipsis")) pages.push("start-ellipsis");
			else if (page > currentPage && !pages.includes("end-ellipsis")) pages.push("end-ellipsis");
		}
		return pages;
	}
	return renderTemplate`${maybeRenderHead($$result)}<nav class="blog-pagination numeric" aria-label="文章分页">${currentPage > 1 ? renderTemplate`<a class="numeric-prev-page"${addAttribute(paginationHref(basePath, currentPage - 1), "href")} data-i18n-en="Previous">上一页</a>` : null}${visiblePages().map((page) => typeof page === "number" ? page === currentPage ? renderTemplate`<span aria-current="page">${page}</span>` : renderTemplate`<a${addAttribute(paginationHref(basePath, page), "href")}>${page}</a>` : renderTemplate`<span class="pagination-ellipsis" aria-hidden="true">...</span>`)}${currentPage < totalPages ? renderTemplate`<a class="numeric-next-page"${addAttribute(paginationHref(basePath, currentPage + 1), "href")} data-i18n-en="Next">下一页</a>` : null}</nav>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/BlogPagination.astro", void 0);
//#endregion
export { $$BlogPagination as t };
