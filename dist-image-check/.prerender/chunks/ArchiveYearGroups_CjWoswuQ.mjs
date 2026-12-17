import { k as postHref } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
//#region src/components/ArchiveYearGroups.astro
createAstro("https://astro.build");
var $$ArchiveYearGroups = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArchiveYearGroups;
	const { posts, openYear } = Astro.props;
	const dateFormat = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Shanghai",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	});
	const groups = posts.reduce((items, post) => {
		const year = Number(dateFormat.formatToParts(post.data.date).find((part) => part.type === "year")?.value);
		const current = items[items.length - 1];
		if (current?.year === year) current.posts.push(post);
		else items.push({
			year,
			posts: [post]
		});
		return items;
	}, []);
	return renderTemplate`${maybeRenderHead($$result)}<div class="archive-year-groups" data-astro-cid-5np6eoib>${groups.map((group) => renderTemplate`<details${addAttribute(["archive-year-group", { "archive-current-year": group.year === openYear }], "class:list")}${addAttribute(group.year === openYear, "open")} data-astro-cid-5np6eoib><summary class="archive-year-heading"${addAttribute(`archive-year-${group.year}`, "id")} data-astro-cid-5np6eoib><span class="archive-year-label" data-astro-cid-5np6eoib>${group.year}</span><small data-astro-cid-5np6eoib>${group.posts.length} 篇</small></summary><ol class="archive-year-list" data-astro-cid-5np6eoib>${group.posts.map((post) => renderTemplate`<li class="archive-year-item" data-astro-cid-5np6eoib><time class="archive-year-date"${addAttribute(post.data.date.toISOString(), "datetime")} data-astro-cid-5np6eoib>${dateFormat.format(post.data.date).slice(-5)}</time><div class="archive-year-content" data-astro-cid-5np6eoib><h3 class="archive-year-title" data-astro-cid-5np6eoib><a${addAttribute(postHref(post), "href")} data-astro-cid-5np6eoib>${post.data.title}</a></h3></div></li>`)}</ol></details>`)}</div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/ArchiveYearGroups.astro", void 0);
//#endregion
export { $$ArchiveYearGroups as t };
