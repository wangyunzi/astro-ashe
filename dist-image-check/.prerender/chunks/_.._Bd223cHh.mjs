import { A as postRouteParam, F as tagHref, I as imagePreview, L as asheConfig, P as stripMarkdown, V as __exportAll, _ as commentPath, d as renderEntry, g as categoryHref, j as postSummary, k as postHref, l as getPublishedPosts, m as authorHref, u as relatedPosts, x as formatDate, y as excerpt } from "./content_C2Q3gSzJ.mjs";
import { D as createComponent, E as createAstro, _ as maybeRenderHead, b as defineScriptVars, o as renderComponent, p as renderTemplate, s as Fragment, u as renderSlot, y as addAttribute } from "./server_B-tdmF_i.mjs";
import "./compiler_CGYeK3Lm.mjs";
import { t as $$BaseLayout } from "./BaseLayout_D9ZYV7Vr.mjs";
//#region src/components/AuthorDescription.astro
createAstro("https://astro.build");
var $$AuthorDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AuthorDescription;
	const { post } = Astro.props;
	const { fallbackAvatar, fallbackBio, fallbackBioEn } = asheConfig.author;
	return renderTemplate`${maybeRenderHead($$result)}<div class="author-description"><div class="author-avatar"><img${addAttribute(fallbackAvatar, "src")} alt="" width="80" height="80" loading="lazy" decoding="async"></div><h4><a${addAttribute(authorHref(post.data.author), "href")}>${post.data.author}</a></h4><p${addAttribute(post.data.authorBio ? void 0 : fallbackBioEn, "data-i18n-en")}>${post.data.authorBio || fallbackBio}</p></div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/AuthorDescription.astro", void 0);
//#endregion
//#region src/components/Remark42Comments.astro
createAstro("https://astro.build");
var $$Remark42Comments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Remark42Comments;
	const { post } = Astro.props;
	const { comments, site } = asheConfig;
	const remark42 = comments.remark42;
	const siteUrl = site.url.replace(/\/$/, "");
	const path = commentPath(post);
	const commentUrl = new URL(path.startsWith("/") ? path : `/comments/${path}/`, `${siteUrl}/`).toString();
	return renderTemplate`${maybeRenderHead($$result)}<section class="comments-area remark42-comments" data-astro-cid-3f7dudte>${!remark42.host ? renderTemplate`<p class="comment-config-notice" data-astro-cid-3f7dudte>Remark42 已就绪。请在 <code data-astro-cid-3f7dudte>src/ashe.config.ts</code> 中设置 <code data-astro-cid-3f7dudte>comments.remark42.host</code>。</p>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div id="remark42" data-astro-cid-3f7dudte><p class="comment-config-notice" data-i18n="comments.loading" data-astro-cid-3f7dudte>评论加载中...</p></div><script>(function(){${defineScriptVars({
		remark42Host: remark42.host.replace(/\/$/, ""),
		remark42Config: {
			host: remark42.host.replace(/\/$/, ""),
			site_id: remark42.siteId,
			url: commentUrl,
			components: ["embed"],
			max_shown_comments: remark42.maxShownComments,
			theme: remark42.theme,
			page_title: post.data.title,
			locale: remark42.locale,
			show_email_subscription: remark42.showEmailSubscription,
			show_rss_subscription: remark42.showRssSubscription,
			simple_view: remark42.simpleView,
			no_footer: remark42.noFooter
		}
	})}
          window.remark_config = remark42Config;

          function loadRemark42() {
            var script = document.createElement("script");
            var extension = ".js";
            var target = document.head || document.body;

            if ("noModule" in script) {
              script.type = "module";
              extension = ".mjs";
            } else {
              script.async = true;
              script.defer = true;
            }

            script.src = remark42Host + "/web/embed" + extension;
            target.appendChild(script);
          }

          var commentPanel = document.getElementById("remark42").closest("#comments");
          if (commentPanel && commentPanel.hidden) {
            commentPanel.addEventListener("comments:open", loadRemark42, { once: true });
          } else {
            loadRemark42();
          }
        })();<\/script>` })}`}</section>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/Remark42Comments.astro", void 0);
//#endregion
//#region src/components/TwikooComments.astro
createAstro("https://astro.build");
var $$TwikooComments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TwikooComments;
	const { post } = Astro.props;
	const twikoo = asheConfig.comments.twikoo;
	const path = commentPath(post);
	const twikooCdns = [
		twikoo.cdn,
		"https://cdn.jsdelivr.net/npm/twikoo@1.7.13/dist/twikoo.all.min.js",
		"https://unpkg.com/twikoo@1.7.13/dist/twikoo.all.min.js"
	].filter((cdn, index, cdns) => Boolean(cdn) && cdns.indexOf(cdn) === index);
	return renderTemplate`${renderTemplate`${maybeRenderHead($$result)}<section class="comments-area" aria-labelledby="editorial-comment-title"><h2 class="editorial-comment-title" id="editorial-comment-title" data-i18n-en="Comments">留言</h2>${!twikoo.envId ? renderTemplate`<p class="twikoo-config-notice" data-i18n-html-en="Twikoo is ready. Set &lt;code&gt;comments.twikoo.envId&lt;/code&gt; in &lt;code&gt;src/ashe.config.ts&lt;/code&gt; to enable the comment box.">Twikoo 已就绪。请在 <code>src/ashe.config.ts</code> 中设置 <code>comments.twikoo.envId</code> 以启用评论框。</p>` : null}<div id="twikoo">${twikoo.envId ? renderTemplate`<p class="twikoo-config-notice" data-i18n="comments.loading">评论加载中...</p>` : null}</div>${twikoo.envId ? renderTemplate`<script>(function(){${defineScriptVars({
		twikooCdns,
		twikooEnvId: twikoo.envId,
		twikooPath: path,
		twikooLang: twikoo.lang
	})}
          var twikooRoot = document.querySelector("#twikoo");
          var twikooTextMap = {
            "zh-CN": {
              loadFailed: "评论加载失败：",
              clientInvalid: "Twikoo 客户端未正确初始化",
              clientMissingInit: "Twikoo 客户端未提供可用的初始化方法",
              scriptFailed: "无法加载 Twikoo 客户端脚本",
              unknownError: "未知错误"
            },
            en: {
              loadFailed: "Failed to load comments: ",
              clientInvalid: "The Twikoo client did not initialize correctly",
              clientMissingInit: "The Twikoo client did not provide a usable init method",
              scriptFailed: "Unable to load the Twikoo client script",
              unknownError: "Unknown error"
            }
          };

          function getTwikooLanguage(defaultLang) {
            try {
              var queryLang = new URLSearchParams(window.location.search).get("lang");
              var storedLang = window.localStorage.getItem("asheLanguage");
              var lang = queryLang || storedLang || defaultLang || "zh-CN";

              return twikooTextMap[lang] ? lang : "zh-CN";
            } catch (error) {
              return defaultLang || "zh-CN";
            }
          }

          function twikooText(key) {
            var lang = getTwikooLanguage(twikooLang);
            return (twikooTextMap[lang] && twikooTextMap[lang][key]) || twikooTextMap["zh-CN"][key];
          }

          function showTwikooError(message) {
            if (!twikooRoot) return;
            twikooRoot.innerHTML = "";
            var notice = document.createElement("p");
            notice.className = "twikoo-config-notice";
            notice.textContent = twikooText("loadFailed") + message;
            twikooRoot.appendChild(notice);
          }

          function loadTwikooScript(src) {
            return new Promise(function (resolve, reject) {
              var script = document.createElement("script");
              script.src = src;
              script.async = true;
              script.onload = function () {
                resolve(window.twikoo);
              };
              script.onerror = function () {
                script.remove();
                reject(new Error(src));
              };
              document.head.appendChild(script);
            });
          }

          function loadTwikooClient() {
            if (resolveTwikooInit(window.twikoo)) {
              return Promise.resolve(window.twikoo);
            }

            return twikooCdns.reduce(function (promise, src) {
              return promise.catch(function () {
                return loadTwikooScript(src).then(function (twikoo) {
                  if (resolveTwikooInit(twikoo)) {
                    return twikoo;
                  }

                  throw new Error(twikooText("clientInvalid"));
                });
              });
            }, Promise.reject()).catch(function () {
              throw new Error(twikooText("scriptFailed"));
            });
          }

          function resolveTwikooInit(twikoo) {
            var candidates = [
              twikoo,
              twikoo && twikoo.default,
              twikoo && twikoo.twikoo,
              twikoo && twikoo.default && twikoo.default.default
            ];

            for (var index = 0; index < candidates.length; index += 1) {
              var candidate = candidates[index];
              if (typeof candidate === "function") {
                return candidate;
              }
              if (candidate && typeof candidate.init === "function") {
                return candidate.init.bind(candidate);
              }
            }

            return null;
          }

          function startTwikoo() {
            loadTwikooClient().then(function (twikoo) {
              var initTwikoo = resolveTwikooInit(twikoo);

              if (!initTwikoo) {
                throw new Error(twikooText("clientMissingInit"));
              }

              return initTwikoo({
                envId: twikooEnvId,
                el: "#twikoo",
                path: twikooPath,
                lang: getTwikooLanguage(twikooLang)
              });
            }).catch(function (error) {
              showTwikooError(error && error.message ? error.message : twikooText("unknownError"));
              console.error("[Twikoo]", error);
            });
          }

          var commentPanel = twikooRoot && twikooRoot.closest("#comments");
          if (commentPanel && commentPanel.hidden) {
            commentPanel.addEventListener("comments:open", startTwikoo, { once: true });
          } else {
            startTwikoo();
          }
        })();<\/script>` : null}</section>`}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/TwikooComments.astro", void 0);
//#endregion
//#region src/components/Comments.astro
createAstro("https://astro.build");
var $$Comments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Comments;
	const { post } = Astro.props;
	const { comments } = asheConfig;
	return renderTemplate`${comments.enabled ? renderTemplate`${maybeRenderHead($$result)}<div class="post-comments-panel" id="comments" hidden data-astro-cid-nuen6n26>${comments.provider === "twikoo" ? renderTemplate`${renderComponent($$result, "TwikooComments", $$TwikooComments, {
		"post": post,
		"data-astro-cid-nuen6n26": true
	})}` : null}${comments.provider === "remark42" ? renderTemplate`${renderComponent($$result, "Remark42Comments", $$Remark42Comments, {
		"post": post,
		"data-astro-cid-nuen6n26": true
	})}` : null}</div>` : null}<script>
  (() => {
    const panel = document.getElementById("comments");
    const button = document.querySelector(".post-comments-toggle[aria-controls='comments']");
    if (!panel || !button) return;

    function setOpen(open) {
      const opening = open && panel.hidden;
      panel.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      if (opening) panel.dispatchEvent(new Event("comments:open"));
    }

    function openLinkedComments() {
      if (location.hash !== "#comments") return;
      setOpen(true);
      panel.scrollIntoView({ block: "start" });
    }

    button.addEventListener("click", () => setOpen(panel.hidden));
    openLinkedComments();
    window.addEventListener("hashchange", openLinkedComments);
  })();
<\/script>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/Comments.astro", void 0);
//#endregion
//#region src/components/RelatedPosts.astro
createAstro("https://astro.build");
var $$RelatedPosts = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RelatedPosts;
	const { posts } = Astro.props;
	return renderTemplate`${posts.length ? renderTemplate`${maybeRenderHead($$result)}<div class="related-posts clear-fix"><h3 data-i18n="post.related">你可能也喜欢</h3>${posts.map((post) => renderTemplate`<section><h4><a${addAttribute(postHref(post), "href")}>${post.data.title}</a></h4><time class="related-post-date"${addAttribute(post.data.date.toISOString(), "datetime")} data-i18n-date>${formatDate(post.data.date)}</time></section>`)}</div>` : null}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/RelatedPosts.astro", void 0);
//#endregion
//#region src/components/SinglePostLayout.astro
createAstro("https://astro.build");
var $$SinglePostLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SinglePostLayout;
	const { post, related } = Astro.props;
	const mainClass = `main-content clear-fix${asheConfig.layout.singleWidth === "boxed" ? " boxed-wrapper" : ""}`;
	const cover = asheConfig.single.showFeaturedImage ? post.data.image : void 0;
	const coverPreview = cover ? imagePreview(cover) : null;
	const plainText = stripMarkdown(post.body || "");
	const hanCount = (plainText.match(/\p{Script=Han}/gu) || []).length;
	const wordCount = (plainText.replace(/\p{Script=Han}/gu, " ").match(/[\p{L}\p{N}]+/gu) || []).length;
	const readingMinutes = plainText.trim() ? Math.max(1, Math.ceil(hanCount / 400 + wordCount / 220)) : 0;
	const articleClass = [
		"blog-post",
		"post",
		"editorial-feature",
		cover && "has-post-thumbnail",
		asheConfig.blog.showDropcaps && "ashe-dropcaps"
	].filter(Boolean).join(" ");
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([mainClass, "editorial-reading-page"], "class:list")} data-astro-cid-7ep2gyjn><div class="main-container post-reading-column" data-astro-cid-7ep2gyjn><article${addAttribute(articleClass, "class")} data-astro-cid-7ep2gyjn><header class="post-header feature-head" data-astro-cid-7ep2gyjn>${asheConfig.single.showCategories && post.data.categories.length ? renderTemplate`<div class="post-categories feature-kicker" data-astro-cid-7ep2gyjn>${post.data.categories.map((category) => renderTemplate`<a${addAttribute(categoryHref(category), "href")} data-astro-cid-7ep2gyjn>${category}</a>`)}</div>` : null}<h1 class="post-title" data-astro-cid-7ep2gyjn>${post.data.title}</h1>${asheConfig.single.showDate || asheConfig.single.showAuthor || readingMinutes ? renderTemplate`<div class="feature-byline" data-astro-cid-7ep2gyjn>${asheConfig.single.showAuthor ? renderTemplate`<span data-astro-cid-7ep2gyjn><span data-i18n-en="By" data-astro-cid-7ep2gyjn>文 /</span> <a${addAttribute(authorHref(post.data.author), "href")} data-astro-cid-7ep2gyjn>${post.data.author}</a></span>` : null}${asheConfig.single.showDate ? renderTemplate`<time${addAttribute(post.data.date.toISOString(), "datetime")} data-i18n-date data-astro-cid-7ep2gyjn>${formatDate(post.data.date)}</time>` : null}${readingMinutes ? renderTemplate`<span${addAttribute(`${readingMinutes} min read`, "data-i18n-en")} data-astro-cid-7ep2gyjn>${readingMinutes} 分钟阅读</span>` : null}</div>` : null}</header>${cover ? renderTemplate`<figure class="post-media feature-cover" data-astro-cid-7ep2gyjn><img${addAttribute(coverPreview?.src ?? cover, "src")}${addAttribute(coverPreview?.srcset, "srcset")}${addAttribute(coverPreview ? "(max-width: 680px) calc(100vw - 2rem), 40rem" : void 0, "sizes")}${addAttribute(coverPreview?.width, "width")}${addAttribute(coverPreview?.height, "height")} alt="" decoding="async" data-astro-cid-7ep2gyjn></figure>` : null}<div class="post-content feature-prose" data-astro-cid-7ep2gyjn>${renderSlot($$result, $$slots["default"])}</div><footer class="post-footer post-end" data-astro-cid-7ep2gyjn><div class="post-end-row" data-astro-cid-7ep2gyjn>${post.data.tags.length ? renderTemplate`<div class="post-tags" data-astro-cid-7ep2gyjn>${post.data.tags.map((tag) => renderTemplate`<a${addAttribute(tagHref(tag), "href")} data-astro-cid-7ep2gyjn>${tag}</a>`)}</div>` : null}${asheConfig.single.showComments && asheConfig.comments.enabled ? renderTemplate`<button class="post-comments-toggle" type="button" aria-controls="comments" aria-expanded="false" data-astro-cid-7ep2gyjn><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-7ep2gyjn><path d="M20 11.5a7 7 0 0 1-7 7H5l1.8-3.3A7 7 0 1 1 20 11.5Z" data-astro-cid-7ep2gyjn></path><path d="M9 11.5h6" data-astro-cid-7ep2gyjn></path></svg><span class="screen-reader-text" data-i18n-en="Comments" data-astro-cid-7ep2gyjn>评论</span></button>` : null}</div></footer></article>${asheConfig.single.showAuthorDescription ? renderTemplate`${renderComponent($$result, "AuthorDescription", $$AuthorDescription, {
		"post": post,
		"data-astro-cid-7ep2gyjn": true
	})}` : null}${renderComponent($$result, "RelatedPosts", $$RelatedPosts, {
		"posts": related,
		"data-astro-cid-7ep2gyjn": true
	})}${asheConfig.single.showComments ? renderTemplate`${renderComponent($$result, "Comments", $$Comments, {
		"post": post,
		"data-astro-cid-7ep2gyjn": true
	})}` : null}</div></div>`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/components/SinglePostLayout.astro", void 0);
//#endregion
//#region src/pages/[...slug].astro
var ____slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Component,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({
		params: { slug: postRouteParam(post) },
		props: {
			post,
			posts
		}
	}));
}
var $$Component = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Component;
	const { post, posts } = Astro.props;
	const { Content } = await renderEntry(post);
	const related = relatedPosts(posts, post);
	const description = excerpt(postSummary(post)) || post.data.title;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": post.data.title,
		"description": description,
		"bodyClass": "single single-post"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SinglePostLayout", $$SinglePostLayout, {
		"post": post,
		"related": related
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Content", Content, {})}` })}` })}`;
}, "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/[...slug].astro", void 0);
var $$file = "C:/Users/FW2/Desktop/workbuddy/2026-12-16-15-23-04/astro-ashe/src/pages/[...slug].astro";
var $$url = "/[...slug]/";
//#endregion
//#region \0virtual:astro:page:src/pages/[...slug]@_@astro
var page = () => ____slug__exports;
//#endregion
export { page };
