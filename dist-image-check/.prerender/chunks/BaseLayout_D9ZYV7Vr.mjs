import { F as tagHref, I as imagePreview, L as asheConfig, _ as commentPath, g as categoryHref, h as buildDynamicCss, i as getAllTags, k as postHref, l as getPublishedPosts, r as getAllCategories, v as entrySlug, x as formatDate } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, b as defineScriptVars, o as renderComponent, p as renderTemplate, u as renderSlot, v as renderHead, w as unescapeHTML, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
//#region src/components/DynamicAsheStyle.astro
var $$DynamicAsheStyle = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`<style id="ashe_dynamic_css">${unescapeHTML(buildDynamicCss())}</style>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/DynamicAsheStyle.astro", void 0);
//#endregion
//#region src/components/LanguageSwitcher.astro
var $$LanguageSwitcher = createComponent(($$result, $$props, $$slots) => {
	const { languageSwitcher } = asheConfig;
	const currentLanguage = languageSwitcher.options.find((option) => option.locale === languageSwitcher.current) ?? languageSwitcher.options[0];
	return renderTemplate`${languageSwitcher.options.length ? renderTemplate`${maybeRenderHead($$result)}<div class="language-switcher" data-language-switcher${addAttribute(languageSwitcher.current, "data-default-language")}><button class="language-switcher-button" type="button" aria-haspopup="true" aria-expanded="false"${addAttribute(languageSwitcher.label, "aria-label")}${addAttribute(languageSwitcher.label, "title")} data-i18n-aria-label="language.label" data-i18n-title="language.label"><i class="fa-solid fa-language" aria-hidden="true"></i><span class="screen-reader-text" data-i18n="language.label">${languageSwitcher.label}</span></button><div class="language-switcher-menu" role="menu"${addAttribute(languageSwitcher.label, "aria-label")} data-i18n-aria-label="language.label">${languageSwitcher.options.map((option) => {
		const isCurrent = option.locale === currentLanguage.locale;
		return renderTemplate`<a${addAttribute(option.href, "href")}${addAttribute(option.locale, "hreflang")}${addAttribute(option.locale, "lang")} role="menuitem"${addAttribute(isCurrent ? "true" : void 0, "aria-current")}${addAttribute(option.locale, "data-language-option")}><span>${option.label}</span><i class="fa-solid fa-check language-option-check" aria-hidden="true"></i></a>`;
	})}</div></div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/LanguageSwitcher.astro", void 0);
//#endregion
//#region src/components/NavMenu.astro
createAstro("https://astro.build");
var $$NavMenu = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NavMenu;
	const { id, items, mobile = false } = Astro.props;
	const currentPath = Astro.url.pathname;
	const needsCategories = items.some((item) => item.childrenSource === "categories");
	const posts = needsCategories ? await getPublishedPosts() : [];
	const categoryItems = needsCategories ? getAllCategories(posts).map((category) => ({
		label: `${category} (${posts.filter((post) => post.data.categories.includes(category)).length})`,
		href: categoryHref(category)
	})) : [];
	const normalize = (href) => {
		if (href === "/") return "/";
		return href.endsWith("/") ? href : `${href}/`;
	};
	const isCurrent = (href) => normalize(href) === normalize(currentPath);
	const childrenFor = (item) => item.childrenSource === "categories" ? categoryItems : item.children ?? [];
	const hrefFor = (item, children) => item.href || children[0]?.href || "#";
	const isCurrentItem = (item, children) => isCurrent(hrefFor(item, children)) || children.some((child) => isCurrent(child.href));
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(id, "id")}>${items.map((item) => {
		const children = childrenFor(item);
		const href = hrefFor(item, children);
		return renderTemplate`<li${addAttribute([
			"menu-item",
			children.length && "menu-item-has-children",
			isCurrentItem(item, children) && "current-menu-item"
		], "class:list")}>${mobile && children.length ? renderTemplate`<div class="sub-menu-btn"></div>` : null}<a${addAttribute(href, "href")}${addAttribute(item.i18nKey, "data-i18n")}>${item.label}</a>${mobile && children.length ? renderTemplate`<span class="sub-menu-btn-icon"><i class="fa-solid fa-angle-down"></i></span>` : null}${children.length ? renderTemplate`<ul class="sub-menu">${children.map((child) => renderTemplate`<li${addAttribute(["menu-item", isCurrent(child.href) && "current-menu-item"], "class:list")}><a${addAttribute(child.href, "href")}${addAttribute(child.i18nKey, "data-i18n")}>${child.label}</a></li>`)}</ul>` : null}</li>`;
	})}</ul>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/NavMenu.astro", void 0);
//#endregion
//#region src/components/MainNavigation.astro
var $$MainNavigation = createComponent(($$result, $$props, $$slots) => {
	const enabled = asheConfig.navigation.enabled;
	const innerClass = asheConfig.layout.headerWidth === "contained" ? "boxed-wrapper" : void 0;
	return renderTemplate`${enabled ? renderTemplate`${maybeRenderHead($$result)}<div id="main-nav" class="clear-fix"><div${addAttribute(innerClass, "class")}>${asheConfig.navigation.showAltSidebar ? renderTemplate`<div class="main-nav-sidebar" role="button" tabindex="0" aria-label="打开侧边栏" data-i18n-aria-label="ui.openSidebar"><div><span></span><span></span><span></span></div></div>` : null}${asheConfig.navigation.miniLogo.src ? renderTemplate`<div class="mini-logo"><a href="/"${addAttribute(asheConfig.site.title, "title")}><img${addAttribute(asheConfig.navigation.miniLogo.src, "src")}${addAttribute(asheConfig.site.title, "alt")} decoding="async"></a></div>` : null}<div class="main-nav-icons">${asheConfig.darkMode.enabled ? renderTemplate`<div class="dark-mode-switcher" role="button" tabindex="0" aria-label="切换明暗模式" data-i18n-aria-label="ui.toggleDarkMode"><i class="fa-regular fa-moon" aria-hidden="true"></i></div>` : null}${asheConfig.languageSwitcher.enabled ? renderTemplate`${renderComponent($$result, "LanguageSwitcher", $$LanguageSwitcher, {})}` : null}${asheConfig.navigation.showSearch ? renderTemplate`<div class="main-nav-search" role="button" tabindex="0" aria-label="搜索" aria-controls="searchform" aria-expanded="false" data-i18n-aria-label="ui.search"><i class="fa-solid fa-magnifying-glass"></i><i class="fa-solid fa-xmark"></i></div>` : null}${asheConfig.rss.enabled ? renderTemplate`<a class="main-nav-rss"${addAttribute(asheConfig.rss.path, "href")}${addAttribute(asheConfig.rss.label, "aria-label")}${addAttribute(asheConfig.rss.label, "title")} data-i18n-aria-label="rss.label" data-i18n-title="rss.label"><i class="fa-solid fa-rss" aria-hidden="true"></i><span class="screen-reader-text" data-i18n="rss.label">${asheConfig.rss.label}</span></a>` : null}</div>${asheConfig.navigation.showSearch ? renderTemplate`<form id="searchform" action="/search/" method="get" role="search"><label class="screen-reader-text" for="s" data-i18n="ui.search">搜索</label><input id="s" type="search" name="q" required data-placeholder="搜索..." data-i18n-placeholder="ui.searchPlaceholder"><button id="searchsubmit" type="submit" data-i18n="ui.search">搜索</button></form>` : null}<nav class="main-menu-container" aria-label="主菜单" data-i18n-aria-label="ui.mainMenu">${renderComponent($$result, "NavMenu", $$NavMenu, {
		"id": "main-menu",
		"items": asheConfig.navigation.menu
	})}</nav><span class="mobile-menu-btn">${asheConfig.navigation.mobileButton === "icon" ? renderTemplate`<i class="fa-solid fa-chevron-down"></i>` : renderTemplate`<a data-i18n="ui.mobileMenuButton">${asheConfig.navigation.mobileText}</a>`}</span><nav class="mobile-menu-container" aria-label="移动端菜单" data-i18n-aria-label="ui.mobileMenu">${renderComponent($$result, "NavMenu", $$NavMenu, {
		"id": "mobile-menu",
		"items": asheConfig.navigation.menu,
		"mobile": true
	})}</nav></div></div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/MainNavigation.astro", void 0);
//#endregion
//#region src/components/SocialLinks.astro
createAstro("https://astro.build");
var $$SocialLinks = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SocialLinks;
	const { className } = Astro.props;
	const target = asheConfig.social.openInNewWindow ? "_blank" : "_self";
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(className, "class")}>${asheConfig.social.links.filter((link) => link.url).map((link) => renderTemplate`<a${addAttribute(link.url, "href")}${addAttribute(target, "target")}${addAttribute(target === "_blank" ? "noreferrer" : void 0, "rel")}${addAttribute(link.label, "aria-label")}><i${addAttribute(link.icon, "class")}></i></a>`)}</div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/SocialLinks.astro", void 0);
//#endregion
//#region src/components/SidebarWidgets.astro
createAstro("https://astro.build");
var $$SidebarWidgets = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarWidgets;
	const { variant = "sidebar" } = Astro.props;
	const isHomeRight = variant === "home-right";
	const posts = await getPublishedPosts();
	const recentPosts = posts.slice(0, 4);
	const categories = getAllCategories(posts);
	const tags = getAllTags(posts).slice(0, 12);
	const readingPicks = isHomeRight ? [
		"119",
		"164",
		"69"
	].flatMap((slug) => {
		const post = posts.find((entry) => entrySlug(entry) === slug);
		return post ? [post] : [];
	}) : [];
	const comments = asheConfig.comments;
	const recentCommentsEndpoint = isHomeRight && comments.enabled && comments.provider === "twikoo" && /^https?:\/\//i.test(comments.twikoo.envId) ? comments.twikoo.envId : "";
	const commentPosts = recentCommentsEndpoint ? Object.fromEntries(posts.map((post) => [commentPath(post).replace(/\/+$/, ""), {
		href: postHref(post),
		title: post.data.title
	}])) : {};
	const sidebarAbout = asheConfig.sidebar.about;
	const footerAbout = asheConfig.footer.about;
	const footerWidgets = asheConfig.footer.widgets;
	const about = variant === "footer" ? footerAbout : sidebarAbout;
	const aboutImage = variant === "alt" && sidebarAbout.altImage ? sidebarAbout.altImage : about.image;
	const aboutTranslation = about.translations?.en;
	const aboutTitleEn = aboutTranslation?.title;
	const aboutImageWidth = variant === "footer" && "imageWidth" in about && typeof about.imageWidth === "number" ? about.imageWidth : void 0;
	const aboutImageHeight = variant === "footer" && "imageHeight" in about && typeof about.imageHeight === "number" ? about.imageHeight : void 0;
	const aboutStyle = [aboutImageWidth ? `--footer-about-image-width: ${aboutImageWidth}px` : "", aboutImageHeight ? `--footer-about-image-height: ${aboutImageHeight}px` : ""].filter(Boolean).join("; ");
	const showAbout = about.enabled && (variant !== "footer" || footerWidgets.showAbout);
	const showFooterLinks = variant === "footer" && footerWidgets.showLinks;
	const showRecentPosts = variant !== "footer" && asheConfig.sidebar.recentPosts.enabled || variant === "footer" && footerWidgets.showRecentPosts;
	const showTags = variant === "alt" || variant === "footer" && footerWidgets.showTags;
	const runtime = asheConfig.footer.runtime;
	const year = (/* @__PURE__ */ new Date()).getFullYear().toString();
	const copyright = asheConfig.footer.copyright.replace("$year", year).replace("$copy", "&copy;");
	return renderTemplate`${showAbout ? renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(variant === "footer" ? "ashe-widget widget_text footer-about-widget" : "ashe-widget widget_text", "class")}${addAttribute(aboutStyle || void 0, "style")} data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2${addAttribute(aboutTitleEn, "data-i18n-en")} data-astro-cid-objh5zbd>${about.title}</h2></div>${aboutImage ? renderTemplate`<p data-astro-cid-objh5zbd><img${addAttribute(imagePreview(aboutImage)?.smallSrc ?? aboutImage, "src")}${addAttribute(about.imageAlt, "alt")}${addAttribute(aboutTranslation?.imageAlt, "data-i18n-alt-en")} loading="lazy" decoding="async" data-astro-cid-objh5zbd></p>` : null}${about.paragraphs.map((paragraph, index) => renderTemplate`<p${addAttribute(aboutTranslation?.paragraphs?.[index], "data-i18n-en")} data-astro-cid-objh5zbd>${paragraph}</p>`)}</section>` : null}${showFooterLinks ? renderTemplate`<section class="ashe-widget widget_footer_links" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n="footer.siteIndex" data-astro-cid-objh5zbd>${asheConfig.footer.links.title}</h2></div><ul data-astro-cid-objh5zbd>${asheConfig.footer.links.items.map((item) => renderTemplate`<li data-astro-cid-objh5zbd><a${addAttribute(item.href, "href")} data-astro-cid-objh5zbd>${item.label}</a></li>`)}</ul></section>` : null}${variant === "footer" ? renderTemplate`<section class="ashe-widget widget_footer_links widget_site_info" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n="footer.siteInfo" data-astro-cid-objh5zbd>站点信息</h2></div><ul data-astro-cid-objh5zbd><li data-astro-cid-objh5zbd><span class="footer-info-text"${addAttribute(copyright, "data-i18n-html-zh-cn")} data-astro-cid-objh5zbd>${unescapeHTML(copyright)}</span></li>${runtime.enabled ? renderTemplate`<li data-astro-cid-objh5zbd><span class="footer-info-text site-runtime" data-astro-cid-objh5zbd><span id="siteRuntime" data-astro-cid-objh5zbd>${runtime.loadingText}</span></span></li>` : null}${asheConfig.footer.menu.map((item) => renderTemplate`<li data-astro-cid-objh5zbd><a${addAttribute(item.href, "href")}${addAttribute(item.i18nKey, "data-i18n")} data-astro-cid-objh5zbd>${item.label}</a></li>`)}</ul><a class="footer-travellings" href="https://www.travellings.cn/go.html" target="_blank" rel="noopener" title="开往 · 友链接力" data-astro-cid-objh5zbd><img src="https://www.travellings.cn/assets/logo.gif" alt="开往 · 友链接力" height="32" data-astro-cid-objh5zbd></a></section>` : null}${variant === "footer" && runtime.enabled ? renderTemplate`<script>(function(){${defineScriptVars({
		runtimeStartTime: runtime.startTime,
		runtimeTemplate: runtime.template
	})}
      function createtime() {
        var now = new Date();
        var grt = new Date(runtimeStartTime);
        var siteRuntime = document.getElementById("siteRuntime");

        if (!siteRuntime || Number.isNaN(grt.getTime())) {
          return;
        }

        var diff = now - grt;

        var totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        var years = Math.floor(totalDays / 365);
        var days = totalDays % 365;
        var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

        siteRuntime.textContent = runtimeTemplate
          .replace("$years", years)
          .replace("$days", days)
          .replace("$hours", hours);
      }

      createtime();
      setInterval(createtime, 1000);
    })();<\/script>` : null}${variant !== "footer" && asheConfig.social.enabled ? renderTemplate`<section class="ashe-widget ashe_social_widget" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n="sidebar.follow" data-astro-cid-objh5zbd>关注我</h2></div>${renderComponent($$result, "SocialLinks", $$SocialLinks, {
		"className": "social-icons",
		"data-astro-cid-objh5zbd": true
	})}</section>` : null}${showRecentPosts ? renderTemplate`<section class="ashe-widget widget_recent_entries" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n="sidebar.recentPosts" data-astro-cid-objh5zbd>最新文章</h2></div><ul data-astro-cid-objh5zbd>${recentPosts.map((post) => renderTemplate`<li data-astro-cid-objh5zbd><a class="rpwwt-post-title"${addAttribute(postHref(post), "href")} data-astro-cid-objh5zbd>${post.data.title}</a><span class="rpwwt-post-date" data-astro-cid-objh5zbd><time${addAttribute(post.data.date.toISOString(), "datetime")} data-i18n-date data-astro-cid-objh5zbd>${formatDate(post.data.date)}</time></span></li>`)}</ul></section>` : null}${recentCommentsEndpoint ? renderTemplate`<section class="ashe-widget home-notes" id="home-recent-comments" aria-labelledby="home-notes-heading" hidden data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 id="home-notes-heading" data-i18n-en="Recent comments" data-astro-cid-objh5zbd>最近留言</h2></div><ul class="home-notes-list" data-astro-cid-objh5zbd></ul><script>(function(){${defineScriptVars({
		recentCommentsEndpoint,
		commentPosts
	})}
        (async () => {
          const widget = document.getElementById("home-recent-comments");
          if (!widget) return;
          try {
            // The configured HTTP deployment exposes Twikoo's public read-only recent-comments event.
            const response = await fetch(recentCommentsEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ event: "GET_RECENT_COMMENTS", pageSize: 5, includeReply: false }),
              credentials: "omit",
              signal: AbortSignal.timeout(6000)
            });
            if (!response.ok) return;
            const { data } = await response.json();
            if (!Array.isArray(data)) return;

            const list = widget.querySelector("ul");
            for (const comment of data.slice(0, 5)) {
              if (typeof comment?.url !== "string") continue;
              const path = comment.url.replace(/\\/+$/, "");
              if (!Object.hasOwn(commentPosts, path)) continue;
              const post = commentPosts[path];
              const item = document.createElement("li");
              const link = document.createElement("a");
              link.href = \`\${post.href}#comments\`;
              link.title = post.title;

              const meta = document.createElement("span");
              meta.className = "home-note-meta";
              const nick = typeof comment.nick === "string" ? comment.nick.trim() : "";
              meta.textContent = nick ? \`\${nick} · \${post.title}\` : post.title;

              const text = document.createElement("span");
              text.className = "home-note-text";
              const snippet = typeof comment.commentText === "string"
                ? comment.commentText.replace(/\\s+/g, " ").trim() : "";
              if (snippet) {
                text.textContent = snippet;
                link.append(text);
              }
              link.append(meta);
              item.append(link);
              list.append(item);
            }
            widget.hidden = list.childElementCount === 0;
          } catch {
            // Comments are optional; the reading links stay available if the service is down.
          }
        })();
      })();<\/script></section>` : null}${readingPicks.length ? renderTemplate`<section class="ashe-widget home-notes home-reading-picks" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n-en="From the archives" data-astro-cid-objh5zbd>旧文拾读</h2></div><ul class="home-notes-list" data-astro-cid-objh5zbd>${readingPicks.map((post) => renderTemplate`<li data-astro-cid-objh5zbd><a${addAttribute(postHref(post), "href")} data-astro-cid-objh5zbd>${post.data.title}</a></li>`)}</ul></section>` : null}${variant === "alt" ? renderTemplate`<section class="ashe-widget widget_categories" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n="sidebar.categories" data-astro-cid-objh5zbd>分类</h2></div><ul data-astro-cid-objh5zbd>${categories.map((category) => renderTemplate`<li data-astro-cid-objh5zbd><a${addAttribute(categoryHref(category), "href")} data-astro-cid-objh5zbd>${category}</a>${posts.filter((post) => post.data.categories.includes(category)).length}</li>`)}</ul></section>` : null}${showTags ? renderTemplate`<section class="ashe-widget widget_tag_cloud" data-astro-cid-objh5zbd><div class="widget-title" data-astro-cid-objh5zbd><h2 data-i18n="sidebar.tags" data-astro-cid-objh5zbd>标签</h2></div><div class="tagcloud" data-astro-cid-objh5zbd>${tags.map((tag) => renderTemplate`<a${addAttribute(tagHref(tag), "href")} data-astro-cid-objh5zbd>${tag}</a>`)}</div></section>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/SidebarWidgets.astro", void 0);
//#endregion
//#region src/components/FooterWidgets.astro
var $$FooterWidgets = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="footer-widgets clear-fix">${renderComponent($$result, "SidebarWidgets", $$SidebarWidgets, { "variant": "footer" })}</div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/FooterWidgets.astro", void 0);
//#endregion
//#region src/components/PageFooter.astro
var $$PageFooter = createComponent(($$result, $$props, $$slots) => {
	const footerClass = `${asheConfig.layout.footerWidth === "boxed" ? "boxed-wrapper " : ""}clear-fix`;
	const innerClass = `page-footer-inner ${asheConfig.layout.footerWidth === "contained" ? "boxed-wrapper" : ""}`.trim();
	return renderTemplate`${maybeRenderHead($$result)}<footer id="page-footer"${addAttribute(footerClass, "class")}>${asheConfig.footer.showScrollTop ? renderTemplate`<span class="scrolltop"><i class="fa-solid fa-angle-up"></i></span>` : null}<div${addAttribute(innerClass, "class")}>${renderComponent($$result, "FooterWidgets", $$FooterWidgets, {})}</div></footer>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/PageFooter.astro", void 0);
//#endregion
//#region src/components/PageHeader.astro
var $$PageHeader = createComponent(($$result, $$props, $$slots) => {
	const { site } = asheConfig;
	const titleIsHidden = !site.showHeaderText || site.headerTextColor === "blank";
	return renderTemplate`${maybeRenderHead($$result)}<div class="entry-header"><div class="cv-outer"><div class="cv-inner"><div class="header-logo">${site.logo ? renderTemplate`<a href="/"${addAttribute(site.title, "title")} class="logo-img"><img${addAttribute(site.logo, "src")}${addAttribute(site.title, "alt")} decoding="async"></a>` : renderTemplate`<h1${addAttribute(titleIsHidden ? "display: none;" : void 0, "style")}><a href="/" class="header-logo-a">${site.title}</a></h1>`}${site.showTagline ? renderTemplate`<p class="site-description"${addAttribute(site.descriptionEn, "data-i18n-en")}>${site.description}</p>` : null}</div></div></div></div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/PageHeader.astro", void 0);
//#endregion
//#region src/components/SidebarAlt.astro
var $$SidebarAlt = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${asheConfig.navigation.showAltSidebar && asheConfig.navigation.enabled ? renderTemplate`${maybeRenderHead($$result)}<div class="sidebar-alt-wrap"><div class="sidebar-alt-close image-overlay"></div><aside class="sidebar-alt"><div class="sidebar-alt-close-btn" role="button" tabindex="0" aria-label="关闭侧边栏" data-i18n-aria-label="ui.closeSidebar"><span></span><span></span></div>${renderComponent($$result, "SidebarWidgets", $$SidebarWidgets, { "variant": "alt" })}</aside></div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/SidebarAlt.astro", void 0);
//#endregion
//#region src/layouts/BaseLayout.astro
createAstro("https://astro.build");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { title = asheConfig.site.title, titleEn, description = asheConfig.site.description, descriptionEn, bodyClass = "" } = Astro.props;
	const pageTitle = title === asheConfig.site.title ? title : `${title} - ${asheConfig.site.title}`;
	const pageTitleEn = titleEn ? titleEn === asheConfig.site.title ? titleEn : `${titleEn} - ${asheConfig.site.title}` : void 0;
	const headerClass = asheConfig.layout.headerWidth === "boxed" ? "boxed-wrapper" : void 0;
	const bodyClasses = [
		"ashe-astro",
		asheConfig.site.showHeaderText ? "title-tagline-shown" : "title-tagline-hidden",
		bodyClass
	].filter(Boolean).join(" ");
	const rssUrl = new URL(asheConfig.rss.path, `${asheConfig.site.url.replace(/\/$/, "")}/`).toString();
	return renderTemplate`<html${addAttribute(asheConfig.site.language, "lang")}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description"${addAttribute(description, "content")}${addAttribute(descriptionEn, "data-i18n-content-en")}><title${addAttribute(pageTitleEn, "data-i18n-en")}>${pageTitle}</title>${asheConfig.site.favicon ? renderTemplate`<link rel="icon"${addAttribute(asheConfig.site.favicon, "href")}>` : null}${asheConfig.site.favicon ? renderTemplate`<link rel="apple-touch-icon"${addAttribute(asheConfig.site.favicon, "href")}>` : null}<link rel="alternate" type="application/rss+xml"${addAttribute(`${asheConfig.site.title} RSS`, "title")}${addAttribute(rssUrl, "href")}>${asheConfig.typography.googleFontsHref ? renderTemplate`<link rel="preconnect" href="https://fonts.googleapis.com">` : null}${asheConfig.typography.googleFontsHref ? renderTemplate`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` : null}${asheConfig.typography.googleFontsHref ? renderTemplate`<link rel="stylesheet"${addAttribute(asheConfig.typography.googleFontsHref, "href")}>` : null}<link rel="stylesheet" href="/ashe/assets/css/fontawesome.min.css"><link rel="stylesheet" href="/ashe/assets/css/fontello.css"><link rel="stylesheet" href="/ashe/assets/css/slick.css"><link rel="stylesheet" href="/ashe/assets/css/perfect-scrollbar.css"><link rel="stylesheet" href="/ashe/style.css"><link rel="stylesheet" href="/ashe/assets/css/responsive.css">${renderComponent($$result, "DynamicAsheStyle", $$DynamicAsheStyle, {})}<link rel="stylesheet" href="/ashe/ashe-astro.css"><link rel="stylesheet" href="https://fonts.loli.net/css2?family=Noto+Serif+SC:wght@400;600&amp;display=swap"><link rel="stylesheet" href="/ashe/editorial.css">${renderSlot($$result, $$slots["head"])}${renderHead($$result)}</head><body${addAttribute(bodyClasses, "class")}><div id="page-wrap"><div id="page-header"${addAttribute(headerClass, "class")}>${renderComponent($$result, "PageHeader", $$PageHeader, {})}${renderComponent($$result, "MainNavigation", $$MainNavigation, {})}</div><div class="page-content">${renderComponent($$result, "SidebarAlt", $$SidebarAlt, {})}${renderSlot($$result, $$slots["default"])}</div>${renderComponent($$result, "PageFooter", $$PageFooter, {})}</div><script src="/ashe/ashe-astro.js" defer><\/script>${renderSlot($$result, $$slots["scripts"])}</body></html>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/layouts/BaseLayout.astro", void 0);
//#endregion
export { $$SidebarWidgets as n, $$BaseLayout as t };
