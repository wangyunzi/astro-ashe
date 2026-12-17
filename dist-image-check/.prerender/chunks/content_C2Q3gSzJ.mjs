import { B as RenderUndefinedEntryError, Y as UnknownContentCollectionError, ct as prependForwardSlash, lt as removeBase, ot as isRemotePath, t as AstroError } from "./errors_Bn358sZu.mjs";
import { D as createComponent, S as createHeadAndContent, g as generateCspDigest, n as renderScriptElement, o as renderComponent, p as renderTemplate, r as renderUniqueStylesheet, t as spreadAttributes, w as unescapeHTML } from "./server_B-tdmF_i.mjs";
import { escape } from "html-escaper";
import * as z from "zod/v4";
import * as devalue from "devalue";
import { Traverse } from "neotraverse/modern";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/astro/dist/assets/consts.js
var VALID_INPUT_FORMATS = [
	"jpeg",
	"jpg",
	"png",
	"tiff",
	"webp",
	"gif",
	"svg",
	"avif"
];
var VALID_SUPPORTED_FORMATS = [
	"jpeg",
	"jpg",
	"png",
	"tiff",
	"webp",
	"gif",
	"svg",
	"avif"
];
var DEFAULT_OUTPUT_FORMAT = "webp";
var DEFAULT_HASH_PROPS = [
	"src",
	"width",
	"height",
	"format",
	"quality",
	"fit",
	"position",
	"background"
];
//#endregion
//#region src/ashe.runtime-config.mjs
var asheRuntimeConfig = {
	siteUrl: "https://wangyunzi.com",
	feeds: {
		cacheUserAgent: "Mozilla/5.0 (compatible; Astro Ashe Feed Cache/1.0; +$siteUrl)",
		discoveryUserAgent: "Mozilla/5.0 (compatible; Astro Ashe Feed Discovery/1.0; +$siteUrl)"
	}
};
//#endregion
//#region src/ashe.config.ts
var asheConfig = {
	site: {
		title: "RAE",
		description: "此行山高路远，我只剩口袋玫瑰一片。",
		descriptionEn: "The road is long and rough, and I only have a pocket rose left.",
		url: asheRuntimeConfig.siteUrl,
		language: "zh-CN",
		logo: "",
		favicon: "https://blog.wangyunzi.com/avatar.png",
		headerImage: "/ashe/assets/images/ashe_bg.png",
		headerHeight: 500,
		headerBackgroundSize: "cover",
		headerBackgroundPosition: "center center",
		headerTextColor: "#111111",
		showHeaderText: true,
		showTagline: true
	},
	navigation: {
		enabled: true,
		align: "center",
		showSearch: true,
		showAltSidebar: true,
		mobileButton: "icon",
		mobileText: "菜单",
		miniLogo: {
			src: "",
			width: 70
		},
		menu: [
			{
				label: "首页",
				href: "/",
				i18nKey: "nav.home"
			},
			{
				label: "相册",
				href: "/gallery/",
				i18nKey: "nav.gallery"
			},
			{
				label: "关于",
				href: "/about/",
				i18nKey: "nav.about"
			}
		]
	},
	sidebar: {
		recentPosts: { enabled: false },
		about: {
			enabled: false,
			title: "关于我",
			image: "/image.png",
			altImage: "/image.png",
			imageAlt: "此行山高路远，我只剩口袋玫瑰一片。",
			paragraphs: ["此行山高路远，我只剩口袋玫瑰一片。"],
			translations: { en: {
				title: "About Me",
				imageAlt: "Sidebar about me image",
				paragraphs: ["Write your bio, interests, or contact details here."]
			} }
		}
	},
	social: {
		enabled: false,
		openInNewWindow: true,
		links: []
	},
	footer: {
		showScrollTop: true,
		widgets: {
			showAbout: true,
			showLinks: true,
			showRecentPosts: false,
			showTags: false
		},
		about: {
			enabled: true,
			title: "关于 RAE",
			image: "/ashe/assets/images/rae.jpg",
			imageWidth: 160,
			imageHeight: 130,
			imageAlt: "RAE",
			paragraphs: ["不知道说什么了，就这样吧。"],
			translations: { en: {
				title: "About Ashe",
				imageAlt: "Ashe blog preview",
				paragraphs: ["That's all,nothing to say."]
			} }
		},
		links: {
			title: "站内索引",
			items: [
				{
					label: "旧文",
					href: "/archives/",
					i18nKey: "nav.archives"
				},
				{
					label: "影像",
					href: "/gallery/",
					i18nKey: "nav.gallery"
				},
				{
					label: "好友",
					href: "/friends/",
					i18nKey: "nav.friendLinks"
				},
				{
					label: "友邻",
					href: "/links/",
					i18nKey: "nav.friendsFeed"
				},
				{
					label: "片刻",
					href: "/memos/",
					i18nKey: "nav.memos"
				},
				{
					label: "技术",
					href: "https://iamraya.cc/",
					i18nKey: "nav.about"
				}
			]
		},
		copyright: "$copy $year Ashe Astro。保留所有权利。Ashe 主题由 <a href=\"https://wp-royal-themes.com/\">WP Royal</a> 提供，Astro 移植版。",
		runtime: {
			enabled: true,
			startTime: "2022/05/10 17:38:00",
			template: "小破站在风雨中飘摇了 $years 年 $days 天 $hours 小时",
			loadingText: "正在计算..."
		},
		menu: [{
			label: "隐私政策",
			href: "/privacy/",
			i18nKey: "footer.privacy"
		}, {
			label: "使用条款",
			href: "/terms/",
			i18nKey: "footer.terms"
		}]
	},
	rss: {
		enabled: true,
		path: "/rss.xml",
		label: "RSS 订阅"
	},
	languageSwitcher: {
		enabled: true,
		current: "zh-CN",
		label: "切换语言",
		options: [{
			label: "简体中文",
			locale: "zh-CN",
			href: "?lang=zh-CN"
		}, {
			label: "English",
			locale: "en",
			href: "?lang=en"
		}]
	},
	darkMode: { enabled: true },
	comments: {
		enabled: true,
		provider: "twikoo",
		pathStrategy: "pathname",
		twikoo: {
			envId: "https://twikoo.wangyunzi.com",
			cdn: "https://cdn.jsdelivr.net/npm/twikoo@1.7.13/dist/twikoo.all.min.js",
			lang: "zh-CN"
		},
		remark42: {
			host: "",
			siteId: "remark",
			theme: "light",
			locale: "zh",
			maxShownComments: 15,
			showEmailSubscription: true,
			showRssSubscription: true,
			simpleView: false,
			noFooter: false
		}
	},
	pages: {
		archives: {
			title: "归档",
			titleEn: "Archives",
			description: "按年份浏览所有文章",
			descriptionEn: "Browse all posts by year.",
			perPage: 3
		},
		search: {
			title: "搜索",
			titleEn: "Search",
			description: "按标题、分类、标签或摘要搜索文章。",
			descriptionEn: "Search posts by title, category, tag, or excerpt."
		},
		gallery: {
			title: "相册",
			titleEn: "Gallery",
			description: "照片相簿集合",
			descriptionEn: "Photo album collection",
			intro: "光影、四季、街巷与寻常日子，都被安静地收在这里，作为生活曾经经过的痕迹。",
			introEn: "Light, seasons, streets, and ordinary days are kept here as quiet proof that life once passed by beautifully."
		},
		contact: {
			title: "联系",
			titleEn: "Contact",
			description: "联系页面",
			descriptionEn: "Contact page",
			intro: "在这里添加你的联系方式，或替换为你偏好的 Astro 表单集成方案。",
			introEn: "Add your contact details here, or replace this with the Astro form integration you prefer.",
			note: "下方表单控件会复用 Ashe 已有的输入框和文本域样式。",
			noteEn: "The form controls below reuse Ashe's existing input and textarea styles."
		},
		notFound: {
			title: "404",
			titleEn: "404",
			description: "页面不存在",
			descriptionEn: "Page not found"
		}
	},
	author: {
		fallbackAvatar: "/ashe/assets/images/img12.jpg",
		fallbackBio: "这个作者负责维护 Ashe Astro 版本中的内容与编辑说明。",
		fallbackBioEn: "This author maintains the content and editorial notes in the Ashe Astro version."
	},
	assets: {
		commentTextareaImage: "/ashe/assets/images/comment-withered-lotus.svg",
		galleryPlaceholderImage: "/ashe/assets/images/gallery-placeholder.svg"
	},
	colors: {
		accent: "#ca9b52",
		contentBackground: "#ffffff",
		headerBackground: "#ffffff",
		footerBackground: "#f6f6f6"
	},
	layout: {
		headerWidth: "contained",
		sliderWidth: "boxed",
		linksWidth: "boxed",
		contentWidth: "boxed",
		singleWidth: "boxed",
		footerWidth: "contained",
		homeLayout: "col1-rsidebar",
		sidebarWidth: 270,
		sidebarSticky: true,
		boxedMaxWidth: 1160
	},
	typography: {
		googleFontsHref: "https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Playfair+Display:wght@400;700&family=Kalam:wght@400;700&family=Rokkitt:wght@400;600&display=swap",
		bodyFamily: "Open Sans",
		headingFamily: "Playfair Display",
		logoFamily: "Open Sans",
		navFamily: "Open Sans",
		navItalic: false,
		navUppercase: true
	},
	featuredSlider: {
		enabled: true,
		location: "top",
		amount: 3,
		requireImages: true,
		navigation: true,
		pagination: true,
		autoplay: true,
		intervalMs: 5200
	},
	featuredLinks: {
		enabled: true,
		items: []
	},
	friendsFeed: {
		title: "好友动态",
		titleEn: "Friends Feed",
		description: "通过 RSS 聚合好友博客的最新更新。",
		descriptionEn: "A live RSS-powered stream of updates from friendly blogs.",
		path: "/links/",
		limit: 8
	},
	feeds: {
		cacheUserAgent: asheRuntimeConfig.feeds.cacheUserAgent,
		discoveryUserAgent: asheRuntimeConfig.feeds.discoveryUserAgent
	},
	blog: {
		postPathPrefix: "/posts/",
		postDescription: "excerpt",
		excerptWords: 45,
		pagination: {
			enabled: true,
			perPage: 5
		},
		showCategories: true,
		showDate: true,
		showDropcaps: false,
		showAuthor: false
	},
	single: {
		showFeaturedImage: false,
		showCategories: true,
		showDate: true,
		showAuthor: false,
		showComments: true,
		showAuthorDescription: false
	},
	responsive: {
		featuredSlider: true,
		featuredLinks: false,
		relatedPosts: false,
		sidebar: false
	}
};
//#endregion
//#region src/lib/image-previews.json
var image_previews_default = {
	"/ashe/assets/images/ashe_bg.png": {
		"width": 1664,
		"height": 624,
		"variants": [{
			"path": "/assets/optimized/abeb7166ecfa9d697678-640.webp",
			"width": 640,
			"height": 240
		}, {
			"path": "/assets/optimized/abeb7166ecfa9d697678-1280.webp",
			"width": 1280,
			"height": 480
		}]
	},
	"/ashe/assets/images/rae.jpg": {
		"width": 752,
		"height": 879,
		"variants": [{
			"path": "/assets/optimized/b6b1d60ea843f936c6fd-640.webp",
			"width": 640,
			"height": 748
		}, {
			"path": "/assets/optimized/b6b1d60ea843f936c6fd-752.webp",
			"width": 752,
			"height": 879
		}]
	},
	"/image.png": {
		"width": 256,
		"height": 256,
		"variants": [{
			"path": "/assets/optimized/c37d116fa39106aee747-256.webp",
			"width": 256,
			"height": 256
		}]
	},
	"https://blog.wangyunzi.com/2022/12/2a6ed60d97984f5b3c28482a5d044762.jpg": {
		"width": 1e3,
		"height": 1334,
		"variants": [{
			"path": "/assets/optimized/ccf94c02f26c52337f07-640.webp",
			"width": 640,
			"height": 854
		}, {
			"path": "/assets/optimized/ccf94c02f26c52337f07-1000.webp",
			"width": 1e3,
			"height": 1334
		}]
	},
	"https://blog.wangyunzi.com/2022/12/3b04313098f9fddb41434bacb0a31685.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/a5487607e0af140d50db-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/a5487607e0af140d50db-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2022/12/3e87b7fd4acd8e097b62cfa2faf8a037.jpg": {
		"width": 2560,
		"height": 1156,
		"variants": [{
			"path": "/assets/optimized/2a08286e6edae1fd852c-640.webp",
			"width": 640,
			"height": 289
		}, {
			"path": "/assets/optimized/2a08286e6edae1fd852c-1280.webp",
			"width": 1280,
			"height": 578
		}]
	},
	"https://blog.wangyunzi.com/2022/12/49391d4e68b4a512514a0ef2958496f4.png": {
		"width": 2552,
		"height": 1323,
		"variants": [{
			"path": "/assets/optimized/caf03b3a91d47cdc053e-640.webp",
			"width": 640,
			"height": 332
		}, {
			"path": "/assets/optimized/caf03b3a91d47cdc053e-1280.webp",
			"width": 1280,
			"height": 664
		}]
	},
	"https://blog.wangyunzi.com/2022/12/7a9e3f0bc0a2468893a3ed1edbe64c27.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/a63e9793c5d0dac8c4ed-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/a63e9793c5d0dac8c4ed-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2022/12/8e0745845c2ea8d2b113fa78c98521b9.jpg": {
		"width": 2560,
		"height": 1156,
		"variants": [{
			"path": "/assets/optimized/dd9f7d4c1d9205440d60-640.webp",
			"width": 640,
			"height": 289
		}, {
			"path": "/assets/optimized/dd9f7d4c1d9205440d60-1280.webp",
			"width": 1280,
			"height": 578
		}]
	},
	"https://blog.wangyunzi.com/2022/12/92ef8d493e45a4e59bb04b4d1186eeaa.jpg": {
		"width": 1779,
		"height": 1334,
		"variants": [{
			"path": "/assets/optimized/bb76d00c97c3161d927e-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/bb76d00c97c3161d927e-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2022/12/a08a60cf2087d8e571bd13e92b57bd61.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/8c4a87bbaab38c7be6eb-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/8c4a87bbaab38c7be6eb-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2022/12/c69ac75e0e6e67aca8ed89ba8eb4d17b.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/874bc2283f18cdb13743-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/874bc2283f18cdb13743-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2022/12/de8ecd5f943ba2b0b8df45cd97a655f5.jpg": {
		"width": 1349,
		"height": 1334,
		"variants": [{
			"path": "/assets/optimized/200b1be71f8c7e4e01e4-640.webp",
			"width": 640,
			"height": 633
		}, {
			"path": "/assets/optimized/200b1be71f8c7e4e01e4-1280.webp",
			"width": 1280,
			"height": 1266
		}]
	},
	"https://blog.wangyunzi.com/2022/12/ee8bc4d4041fe93b73d0caa368efc92d.png": {
		"width": 2560,
		"height": 1325,
		"variants": [{
			"path": "/assets/optimized/a3c984b29aeaee4e0f04-640.webp",
			"width": 640,
			"height": 331
		}, {
			"path": "/assets/optimized/a3c984b29aeaee4e0f04-1280.webp",
			"width": 1280,
			"height": 663
		}]
	},
	"https://blog.wangyunzi.com/2023/02/1132abf6069a3b9b477201fd7ce2ced1.jpg": {
		"width": 4608,
		"height": 3456,
		"variants": [{
			"path": "/assets/optimized/425237470f0a69787eda-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/425237470f0a69787eda-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/02/5e39318bf2cd2ebb86070851ac0b0dc3.png": {
		"width": 2555,
		"height": 1540,
		"variants": [{
			"path": "/assets/optimized/cd64025cd3932a27c6bc-640.webp",
			"width": 640,
			"height": 386
		}, {
			"path": "/assets/optimized/cd64025cd3932a27c6bc-1280.webp",
			"width": 1280,
			"height": 772
		}]
	},
	"https://blog.wangyunzi.com/2023/02/7cbe5c5060155b4b1c1f6f647abb18a5.png": {
		"width": 1636,
		"height": 409,
		"variants": [{
			"path": "/assets/optimized/800235acab157584de4e-640.webp",
			"width": 640,
			"height": 160
		}, {
			"path": "/assets/optimized/800235acab157584de4e-1280.webp",
			"width": 1280,
			"height": 320
		}]
	},
	"https://blog.wangyunzi.com/2023/03/30/1680186630.png": {
		"width": 1940,
		"height": 443,
		"variants": [{
			"path": "/assets/optimized/1192b928b41de4fadedc-640.webp",
			"width": 640,
			"height": 146
		}, {
			"path": "/assets/optimized/1192b928b41de4fadedc-1280.webp",
			"width": 1280,
			"height": 292
		}]
	},
	"https://blog.wangyunzi.com/2023/03/6b4462575c43318fa3de9655f1df4b00.png": {
		"width": 2421,
		"height": 1016,
		"variants": [{
			"path": "/assets/optimized/70bddd2beb81ea83786b-640.webp",
			"width": 640,
			"height": 269
		}, {
			"path": "/assets/optimized/70bddd2beb81ea83786b-1280.webp",
			"width": 1280,
			"height": 537
		}]
	},
	"https://blog.wangyunzi.com/2023/03/ddafdb44afccdbd3f271096efb0dd28d.png": {
		"width": 612,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/f2d9f23edb10f72bd6a2-612.webp",
			"width": 612,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/04/05/1680677075.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/9d66d0ddc5bac4aa6aaf-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/9d66d0ddc5bac4aa6aaf-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2023/04/05/1680677136.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/5a424dc0a55261bb6707-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/5a424dc0a55261bb6707-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2023/04/05/1680677148.png": {
		"width": 1331,
		"height": 974,
		"variants": [{
			"path": "/assets/optimized/8e0b47097e353d9fdee0-640.webp",
			"width": 640,
			"height": 468
		}, {
			"path": "/assets/optimized/8e0b47097e353d9fdee0-1280.webp",
			"width": 1280,
			"height": 937
		}]
	},
	"https://blog.wangyunzi.com/2023/04/05/1680677900.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/6bbeb69c4a3f3fbc8c02-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/6bbeb69c4a3f3fbc8c02-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/2023/04/06/1680784854.png": {
		"width": 2524,
		"height": 1174,
		"variants": [{
			"path": "/assets/optimized/f85016f11355cbf0fe1f-640.webp",
			"width": 640,
			"height": 298
		}, {
			"path": "/assets/optimized/f85016f11355cbf0fe1f-1280.webp",
			"width": 1280,
			"height": 595
		}]
	},
	"https://blog.wangyunzi.com/2023/04/11/1681186397.png": {
		"width": 2560,
		"height": 1133,
		"variants": [{
			"path": "/assets/optimized/259236342cc87281e75c-640.webp",
			"width": 640,
			"height": 283
		}, {
			"path": "/assets/optimized/259236342cc87281e75c-1280.webp",
			"width": 1280,
			"height": 567
		}]
	},
	"https://blog.wangyunzi.com/2023/04/11/1681186416.png": {
		"width": 2560,
		"height": 1122,
		"variants": [{
			"path": "/assets/optimized/8a950725ac3711ee32f4-640.webp",
			"width": 640,
			"height": 281
		}, {
			"path": "/assets/optimized/8a950725ac3711ee32f4-1280.webp",
			"width": 1280,
			"height": 561
		}]
	},
	"https://blog.wangyunzi.com/2023/04/11/1681186557.png": {
		"width": 739,
		"height": 546,
		"variants": [{
			"path": "/assets/optimized/6e2a9996051d493716c8-640.webp",
			"width": 640,
			"height": 473
		}, {
			"path": "/assets/optimized/6e2a9996051d493716c8-739.webp",
			"width": 739,
			"height": 546
		}]
	},
	"https://blog.wangyunzi.com/2023/04/13/IMG_20230413_202530.jpg": {
		"width": 3456,
		"height": 4608,
		"variants": [{
			"path": "/assets/optimized/12043b36627685a6550a-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/12043b36627685a6550a-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2023/04/16/1681616913.png": {
		"width": 2550,
		"height": 1164,
		"variants": [{
			"path": "/assets/optimized/0758cd01e4fc4c759ac6-640.webp",
			"width": 640,
			"height": 292
		}, {
			"path": "/assets/optimized/0758cd01e4fc4c759ac6-1280.webp",
			"width": 1280,
			"height": 584
		}]
	},
	"https://blog.wangyunzi.com/2023/04/16/1681617291.png": {
		"width": 2552,
		"height": 1170,
		"variants": [{
			"path": "/assets/optimized/afd8dfe61a0714546479-640.webp",
			"width": 640,
			"height": 293
		}, {
			"path": "/assets/optimized/afd8dfe61a0714546479-1280.webp",
			"width": 1280,
			"height": 587
		}]
	},
	"https://blog.wangyunzi.com/2023/04/16/1681617554.png": {
		"width": 2546,
		"height": 1896,
		"variants": [{
			"path": "/assets/optimized/84bec6112b3965afa952-640.webp",
			"width": 640,
			"height": 477
		}, {
			"path": "/assets/optimized/84bec6112b3965afa952-1280.webp",
			"width": 1280,
			"height": 953
		}]
	},
	"https://blog.wangyunzi.com/2023/04/16/1681617670.png": {
		"width": 2553,
		"height": 1114,
		"variants": [{
			"path": "/assets/optimized/a46913f1216b709e3d96-640.webp",
			"width": 640,
			"height": 279
		}, {
			"path": "/assets/optimized/a46913f1216b709e3d96-1280.webp",
			"width": 1280,
			"height": 559
		}]
	},
	"https://blog.wangyunzi.com/2023/04/16/1681618469.png": {
		"width": 1576,
		"height": 751,
		"variants": [{
			"path": "/assets/optimized/39c4b1726ba317cc8e85-640.webp",
			"width": 640,
			"height": 305
		}, {
			"path": "/assets/optimized/39c4b1726ba317cc8e85-1280.webp",
			"width": 1280,
			"height": 610
		}]
	},
	"https://blog.wangyunzi.com/2023/04/16/1681618663.png": {
		"width": 2560,
		"height": 1175,
		"variants": [{
			"path": "/assets/optimized/5de6658defa0b9e03d61-640.webp",
			"width": 640,
			"height": 294
		}, {
			"path": "/assets/optimized/5de6658defa0b9e03d61-1280.webp",
			"width": 1280,
			"height": 588
		}]
	},
	"https://blog.wangyunzi.com/2023/07/01/IMG_20230701_165047.jpg": {
		"width": 2448,
		"height": 2448,
		"variants": [{
			"path": "/assets/optimized/c45dfc8193ba4fc58525-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/c45dfc8193ba4fc58525-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/07/01/IMG_20230701_170730.jpg": {
		"width": 2448,
		"height": 2448,
		"variants": [{
			"path": "/assets/optimized/1f4c27733adc7d49f93f-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/1f4c27733adc7d49f93f-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/07/01/IMG_20230701_170745.jpg": {
		"width": 2448,
		"height": 2448,
		"variants": [{
			"path": "/assets/optimized/fdc83e9d694ee1681390-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/fdc83e9d694ee1681390-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/07/01/IMG_20230701_170748.jpg": {
		"width": 2448,
		"height": 2448,
		"variants": [{
			"path": "/assets/optimized/b873b0cc94c8de90c3ba-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/b873b0cc94c8de90c3ba-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/07/04/IMG_20230704_205724.jpg": {
		"width": 2448,
		"height": 3264,
		"variants": [{
			"path": "/assets/optimized/a1a5bf800ba0d4c8b846-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/a1a5bf800ba0d4c8b846-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2023/07/04/IMG_20230704_212008.jpg": {
		"width": 4608,
		"height": 3456,
		"variants": [{
			"path": "/assets/optimized/ca6ee4208ba2e00897dd-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/ca6ee4208ba2e00897dd-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/09/08/1694187842.jpg": {
		"width": 1280,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/6e33a3bf282440e72bdf-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/6e33a3bf282440e72bdf-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/09/08/1694187848.jpg": {
		"width": 1280,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/9510d831c1f583f5e5bd-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/9510d831c1f583f5e5bd-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2023/10/17/1BrrXi.JPG": {
		"width": 2304,
		"height": 1728,
		"variants": [{
			"path": "/assets/optimized/44ffc2cc2565ab1ae940-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/44ffc2cc2565ab1ae940-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/0oUPnF.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/9f44a54af228746ff0eb-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/2Fc5wl.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/301e1350733904146785-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/2WBMbn.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/f5923c1abc960b7a715d-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/3ZPO51.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/3bf17d058141f2dfe0b5-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/4brGhu.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/d2f0f29ab8af85f34c99-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/5sVZEN.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/12641266b243aae12910-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/6tjnYn.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/ea6b93720d6ce9e2a01f-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/7P9ywJ.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/531d54a837112fe13b9f-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/8PrMSd.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/e3eb179ec70fce8aa77d-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/9NCYza.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/2cc84a93c1df664a946c-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/9skiKv.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/16aea93b897b8a8d57cc-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/A06D3P.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/2ac4a0ee7d9db5d65c2e-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/ACJihE.JPG": {
		"width": 480,
		"height": 640,
		"variants": [{
			"path": "/assets/optimized/f54b9097732ea6935f4b-480.webp",
			"width": 480,
			"height": 640
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/dlu8Bt.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/a8a8dc2bb498fb97335e-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/dTEyqh.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/f50c6cd5eff8d914a722-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/flp09E.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/73db429616d7a254c832-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/FMsbpC.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/7bbd9fe3fa257f6fceb9-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/g16KYz.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/c63d6ca3c53f3aa50ce1-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/GNtR6N.JPG": {
		"width": 480,
		"height": 640,
		"variants": [{
			"path": "/assets/optimized/728d43f1762681f4431a-480.webp",
			"width": 480,
			"height": 640
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/grGu3Q.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/7005c03cae1bacc71be7-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/HvlufC.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/2c7188ade4fc45f0c785-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/itKhHm.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/87e4b3f09ca544912548-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/J3iT9m.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/0bbe4cb4138a0e8bd886-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/k2bffN.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/8da0130684e1bfccf293-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/KllLVD.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/8ceb617ba52ad1515782-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/l7fQyt.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/d663ee3c0a741436f974-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/lERkpl.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/9583d8dcbeb41c9586ae-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/lr0LhI.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/a891b39e10a2288c8725-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/m7qyi8.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/66f1146cf0a7572d31b4-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/mIvTrf.JPG": {
		"width": 480,
		"height": 640,
		"variants": [{
			"path": "/assets/optimized/c8dbdc55f3d2c6c62435-480.webp",
			"width": 480,
			"height": 640
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/nn4UgD.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/961ff6496ab0892292c7-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/NnxmCY.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/92a87ea1812f9321b713-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/obCf87.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/7439be3d0ba8d942c4ef-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/ogeNWK.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/82fde628cb7ac441219c-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/OTYwyk.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/9c2387460f121a730eb0-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/P4Lu32.JPG": {
		"width": 480,
		"height": 640,
		"variants": [{
			"path": "/assets/optimized/a36c5779ac23811824a2-480.webp",
			"width": 480,
			"height": 640
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/pa7t6l.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/e6f815e9d4b43ad2ee21-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/poNYCD.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/3943da76ada3aa0392d1-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/pYEFXi.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/3122d07a1843c0e501b9-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/q4KBbG.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/44ec7b4d69676feb9090-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/QJ07L8.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/fdf0d2e76c0faecbd9a4-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/SkCiMY.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/32ef173de500a1a116d7-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/spi2B7.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/b6e2d281683573454ca7-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/sW516O.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/8f2ca87765ab8ae4cb61-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/uB0Pg1.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/17d512b05fcd6ee3ac05-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/ueCHIf.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/b0f38d1e643643d74279-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/VxVlSV.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/2307a395ac3ecf1ed821-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/wAvmt7.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/33a169ced3e669de1ec1-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/WdIl6j.JPG": {
		"width": 480,
		"height": 640,
		"variants": [{
			"path": "/assets/optimized/bed064e9a8262012c876-480.webp",
			"width": 480,
			"height": 640
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/WDKOoW.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/ae8cc18423c163e7ef72-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/XdytUA.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/bc4dd4970c45e25d2226-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/XXJEGB.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/b6d8ba7bf4c6640ec39b-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/yg7O0D.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/7d160b2eb6461cdaa68b-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/YlzbEH.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/73be3a9958606350a67a-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/YMgHRM.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/53c7c159c4b8394c1e47-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/10/23/ZDnyNU.JPG": {
		"width": 640,
		"height": 480,
		"variants": [{
			"path": "/assets/optimized/c26d7bad27293265a580-640.webp",
			"width": 640,
			"height": 480
		}]
	},
	"https://blog.wangyunzi.com/2023/123a424123e9d1abfbcb8c03628df90a.png": {
		"width": 1693,
		"height": 558,
		"variants": [{
			"path": "/assets/optimized/feb900907f7b3e1a8b37-640.webp",
			"width": 640,
			"height": 211
		}, {
			"path": "/assets/optimized/feb900907f7b3e1a8b37-1280.webp",
			"width": 1280,
			"height": 422
		}]
	},
	"https://blog.wangyunzi.com/2023/1fa479f4-ad01-478d-9d2d-39319b5c2ba9.jpg": {
		"width": 4608,
		"height": 3456,
		"variants": [{
			"path": "/assets/optimized/f76c6f799cde250de8d7-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/f76c6f799cde250de8d7-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/2019da82-2f24-4dc7-8e84-ffc04ce51a3c.jpg": {
		"width": 1920,
		"height": 1080,
		"variants": [{
			"path": "/assets/optimized/78af7fc561e19063146b-640.webp",
			"width": 640,
			"height": 360
		}, {
			"path": "/assets/optimized/78af7fc561e19063146b-1280.webp",
			"width": 1280,
			"height": 720
		}]
	},
	"https://blog.wangyunzi.com/2023/31b06529-f3da-4ae4-a0b0-70c383eebd98.jpg": {
		"width": 4428,
		"height": 3320,
		"variants": [{
			"path": "/assets/optimized/01bb51a7f65540257b8a-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/01bb51a7f65540257b8a-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/388cb0ed51d8b4b43b812644994f3630.jpg": {
		"width": 1076,
		"height": 704,
		"variants": [{
			"path": "/assets/optimized/721631cba221341c44af-640.webp",
			"width": 640,
			"height": 419
		}, {
			"path": "/assets/optimized/721631cba221341c44af-1076.webp",
			"width": 1076,
			"height": 704
		}]
	},
	"https://blog.wangyunzi.com/2023/46db4aa5-1f93-444e-b600-b71aff45e4ed.jpg": {
		"width": 4608,
		"height": 3456,
		"variants": [{
			"path": "/assets/optimized/d0c1af1b7f1dcafbf491-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/d0c1af1b7f1dcafbf491-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/4954151c51df1d663c308e18d9403a73.jpg": {
		"width": 4608,
		"height": 3456,
		"variants": [{
			"path": "/assets/optimized/42dbf3dca88bda3cc5c7-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/42dbf3dca88bda3cc5c7-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2023/9741c51d96cc6cf8a4a2f05b5ee6220e.jpg": {
		"width": 3456,
		"height": 4608,
		"variants": [{
			"path": "/assets/optimized/0c1179027255ca1a9fa1-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/0c1179027255ca1a9fa1-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2023/a02fe86800fe0310d4c77d619115beaa.png": {
		"width": 906,
		"height": 1986,
		"variants": [{
			"path": "/assets/optimized/b89b6b7fd8eb29ec5956-640.webp",
			"width": 640,
			"height": 1403
		}, {
			"path": "/assets/optimized/b89b6b7fd8eb29ec5956-906.webp",
			"width": 906,
			"height": 1986
		}]
	},
	"https://blog.wangyunzi.com/2023/bdd114af-7758-4840-832e-de600725ca6f.jpg": {
		"width": 3024,
		"height": 1772,
		"variants": [{
			"path": "/assets/optimized/1cd4eae42c04320d9759-640.webp",
			"width": 640,
			"height": 375
		}, {
			"path": "/assets/optimized/1cd4eae42c04320d9759-1280.webp",
			"width": 1280,
			"height": 750
		}]
	},
	"https://blog.wangyunzi.com/2023/d3591c64f57d449e8d2fcaa4af1524e4.png": {
		"width": 920,
		"height": 2005,
		"variants": [{
			"path": "/assets/optimized/c2de94942904e5cba058-640.webp",
			"width": 640,
			"height": 1395
		}, {
			"path": "/assets/optimized/c2de94942904e5cba058-920.webp",
			"width": 920,
			"height": 2005
		}]
	},
	"https://blog.wangyunzi.com/2023/f22f76fc-9aa9-41a7-a2fe-85a001da07e0.png": {
		"width": 2560,
		"height": 1441,
		"variants": [{
			"path": "/assets/optimized/a2194670f2dcf1028492-640.webp",
			"width": 640,
			"height": 360
		}, {
			"path": "/assets/optimized/a2194670f2dcf1028492-1280.webp",
			"width": 1280,
			"height": 721
		}]
	},
	"https://blog.wangyunzi.com/2023/f275307018ebb1b8819588d8ac85cdff.jpg": {
		"width": 1080,
		"height": 664,
		"variants": [{
			"path": "/assets/optimized/3b81493319fe1f407d8b-640.webp",
			"width": 640,
			"height": 393
		}, {
			"path": "/assets/optimized/3b81493319fe1f407d8b-1080.webp",
			"width": 1080,
			"height": 664
		}]
	},
	"https://blog.wangyunzi.com/2023/fd585006-b2b1-4ebc-81db-2c38a0bdeb89.png": {
		"width": 1452,
		"height": 1135,
		"variants": [{
			"path": "/assets/optimized/6a692b88eedf7d3aaa13-640.webp",
			"width": 640,
			"height": 500
		}, {
			"path": "/assets/optimized/6a692b88eedf7d3aaa13-1280.webp",
			"width": 1280,
			"height": 1001
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/AWZMMf.jpg": {
		"width": 3024,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/f9d2682f1edc6ead8b89-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/f9d2682f1edc6ead8b89-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/D9znoa.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/9fefd89992a54dcda422-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/9fefd89992a54dcda422-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/e80RaC.JPG": {
		"width": 5214,
		"height": 3910,
		"variants": [{
			"path": "/assets/optimized/5f80e86fc33a80756a0b-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/5f80e86fc33a80756a0b-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/hj7trY.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/3f81d932e781cf040a54-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/3f81d932e781cf040a54-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/jlTKUR.JPG": {
		"width": 3024,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/f3d99bd2734f1dd5b21d-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/f3d99bd2734f1dd5b21d-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/NszMqY.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/0b038ee64719da8eff5b-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/0b038ee64719da8eff5b-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/ybbOd0.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/657265c74fd6c1526cfd-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/657265c74fd6c1526cfd-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/08/YnV6WU.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/1abc44609bb9a6df7200-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/1abc44609bb9a6df7200-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/21/ATc3Sh.jpg": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/380db5f39d54b5fa04d0-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/380db5f39d54b5fa04d0-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/21/h8mh11.jpg": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/23e9298f6447cd3fffd8-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/23e9298f6447cd3fffd8-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/21/ue7bdT.jpg": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/39bfe8d76151ccff6f8e-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/39bfe8d76151ccff6f8e-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/21/xdE7f0.jpg": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/dc9aef463cc75ac14d19-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/dc9aef463cc75ac14d19-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/03/22/bwGdJu.jpg": {
		"width": 1e3,
		"height": 1954,
		"variants": [{
			"path": "/assets/optimized/51de8680a89243abbf94-640.webp",
			"width": 640,
			"height": 1251
		}, {
			"path": "/assets/optimized/51de8680a89243abbf94-1000.webp",
			"width": 1e3,
			"height": 1954
		}]
	},
	"https://blog.wangyunzi.com/2024/03/22/ip78uD.jpg": {
		"width": 1e3,
		"height": 2402,
		"variants": [{
			"path": "/assets/optimized/3f65bfbcd79531916097-640.webp",
			"width": 640,
			"height": 1537
		}, {
			"path": "/assets/optimized/3f65bfbcd79531916097-1000.webp",
			"width": 1e3,
			"height": 2402
		}]
	},
	"https://blog.wangyunzi.com/2024/03/22/Nc9QUM.jpg": {
		"width": 1006,
		"height": 2055,
		"variants": [{
			"path": "/assets/optimized/8f90cdb5977d81a70519-640.webp",
			"width": 640,
			"height": 1307
		}, {
			"path": "/assets/optimized/8f90cdb5977d81a70519-1006.webp",
			"width": 1006,
			"height": 2055
		}]
	},
	"https://blog.wangyunzi.com/2024/03/22/nI8jgO.jpg": {
		"width": 978,
		"height": 2268,
		"variants": [{
			"path": "/assets/optimized/4bb27e206373100ad3a7-640.webp",
			"width": 640,
			"height": 1484
		}, {
			"path": "/assets/optimized/4bb27e206373100ad3a7-978.webp",
			"width": 978,
			"height": 2268
		}]
	},
	"https://blog.wangyunzi.com/2024/03/22/pdBo7N.jpg": {
		"width": 990,
		"height": 2144,
		"variants": [{
			"path": "/assets/optimized/d864e9a03f731f4ccc5b-640.webp",
			"width": 640,
			"height": 1386
		}, {
			"path": "/assets/optimized/d864e9a03f731f4ccc5b-990.webp",
			"width": 990,
			"height": 2144
		}]
	},
	"https://blog.wangyunzi.com/2024/03/22/zrJw24.jpg": {
		"width": 1013,
		"height": 1908,
		"variants": [{
			"path": "/assets/optimized/3a82c670b5e01046e91b-640.webp",
			"width": 640,
			"height": 1205
		}, {
			"path": "/assets/optimized/3a82c670b5e01046e91b-1013.webp",
			"width": 1013,
			"height": 1908
		}]
	},
	"https://blog.wangyunzi.com/2024/04/03/ez4pRI.jpg": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/284228541268abdc2590-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/284228541268abdc2590-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/04/03/hc3lKm.jpg": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/1e5a7390bdd7cbf50f98-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/1e5a7390bdd7cbf50f98-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/04/03/kYYYpN.jpg": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/f594debbbd50e3615223-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/f594debbbd50e3615223-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/04/03/NEnJIp.jpg": {
		"width": 2989,
		"height": 1910,
		"variants": [{
			"path": "/assets/optimized/5f49d3794d0d4b05d0ca-640.webp",
			"width": 640,
			"height": 409
		}, {
			"path": "/assets/optimized/5f49d3794d0d4b05d0ca-1280.webp",
			"width": 1280,
			"height": 818
		}]
	},
	"https://blog.wangyunzi.com/2024/04/03/Voga41.jpg": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/e8b8819cdcadbbea8977-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/e8b8819cdcadbbea8977-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/04/06/p3juZq.jpg": {
		"width": 1560,
		"height": 1444,
		"variants": [{
			"path": "/assets/optimized/7ba4d3ae07ec67dff3d6-640.webp",
			"width": 640,
			"height": 592
		}, {
			"path": "/assets/optimized/7ba4d3ae07ec67dff3d6-1280.webp",
			"width": 1280,
			"height": 1185
		}]
	},
	"https://blog.wangyunzi.com/2024/04/06/QdToyi.jpg": {
		"width": 1178,
		"height": 1312,
		"variants": [{
			"path": "/assets/optimized/0765da391f4293ee80b8-640.webp",
			"width": 640,
			"height": 713
		}, {
			"path": "/assets/optimized/0765da391f4293ee80b8-1178.webp",
			"width": 1178,
			"height": 1312
		}]
	},
	"https://blog.wangyunzi.com/2024/04/07/vJCG3F.jpg": {
		"width": 2048,
		"height": 1361,
		"variants": [{
			"path": "/assets/optimized/d006037f9f1eaff80987-640.webp",
			"width": 640,
			"height": 425
		}, {
			"path": "/assets/optimized/d006037f9f1eaff80987-1280.webp",
			"width": 1280,
			"height": 851
		}]
	},
	"https://blog.wangyunzi.com/2024/04/09/cF5yl2.jpg": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/58362657185a78eafed3-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/58362657185a78eafed3-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/04/09/LIpBH3.jpg": {
		"width": 1308,
		"height": 1744,
		"variants": [{
			"path": "/assets/optimized/08e58d93d609dcc00c78-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/08e58d93d609dcc00c78-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/04/09/xvG11E.jpg": {
		"width": 1308,
		"height": 1744,
		"variants": [{
			"path": "/assets/optimized/c74e04ff3c2f3be5a34b-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/c74e04ff3c2f3be5a34b-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/04/16/dwPAML.jpg": {
		"width": 1179,
		"height": 2556,
		"variants": [{
			"path": "/assets/optimized/00a8f3a04ee99ce4531e-640.webp",
			"width": 640,
			"height": 1387
		}, {
			"path": "/assets/optimized/00a8f3a04ee99ce4531e-1179.webp",
			"width": 1179,
			"height": 2556
		}]
	},
	"https://blog.wangyunzi.com/2024/04/16/e5r9uj.jpg": {
		"width": 2658,
		"height": 1676,
		"variants": [{
			"path": "/assets/optimized/c306ab2a0b2375876ec6-640.webp",
			"width": 640,
			"height": 404
		}, {
			"path": "/assets/optimized/c306ab2a0b2375876ec6-1280.webp",
			"width": 1280,
			"height": 807
		}]
	},
	"https://blog.wangyunzi.com/2024/04/9K22fE.jpg": {
		"width": 1995,
		"height": 2803,
		"variants": [{
			"path": "/assets/optimized/34bd78938c54074e5a04-640.webp",
			"width": 640,
			"height": 899
		}, {
			"path": "/assets/optimized/34bd78938c54074e5a04-1280.webp",
			"width": 1280,
			"height": 1798
		}]
	},
	"https://blog.wangyunzi.com/2024/04/Cotv1V.jpg": {
		"width": 1324,
		"height": 356,
		"variants": [{
			"path": "/assets/optimized/a8d361c54fe124edc0a2-640.webp",
			"width": 640,
			"height": 172
		}, {
			"path": "/assets/optimized/a8d361c54fe124edc0a2-1280.webp",
			"width": 1280,
			"height": 344
		}]
	},
	"https://blog.wangyunzi.com/2024/04/j5Pnms.jpg": {
		"width": 1330,
		"height": 516,
		"variants": [{
			"path": "/assets/optimized/770d972202602b06e927-640.webp",
			"width": 640,
			"height": 248
		}, {
			"path": "/assets/optimized/770d972202602b06e927-1280.webp",
			"width": 1280,
			"height": 497
		}]
	},
	"https://blog.wangyunzi.com/2024/04/P5mjz2.jpg": {
		"width": 2940,
		"height": 1912,
		"variants": [{
			"path": "/assets/optimized/f07f3e0326fa10269adf-640.webp",
			"width": 640,
			"height": 416
		}, {
			"path": "/assets/optimized/f07f3e0326fa10269adf-1280.webp",
			"width": 1280,
			"height": 832
		}]
	},
	"https://blog.wangyunzi.com/2024/04/S2YlEf.jpg": {
		"width": 2930,
		"height": 1842,
		"variants": [{
			"path": "/assets/optimized/1caaa7432a1888adc3b0-640.webp",
			"width": 640,
			"height": 402
		}, {
			"path": "/assets/optimized/1caaa7432a1888adc3b0-1280.webp",
			"width": 1280,
			"height": 805
		}]
	},
	"https://blog.wangyunzi.com/2024/04/u6ty0b.jpg": {
		"width": 2940,
		"height": 1850,
		"variants": [{
			"path": "/assets/optimized/8bee1b0cdb36848ec31f-640.webp",
			"width": 640,
			"height": 403
		}, {
			"path": "/assets/optimized/8bee1b0cdb36848ec31f-1280.webp",
			"width": 1280,
			"height": 805
		}]
	},
	"https://blog.wangyunzi.com/2024/04/yofJUl.jpg": {
		"width": 2634,
		"height": 1666,
		"variants": [{
			"path": "/assets/optimized/b81f60d292a957226b5f-640.webp",
			"width": 640,
			"height": 405
		}, {
			"path": "/assets/optimized/b81f60d292a957226b5f-1280.webp",
			"width": 1280,
			"height": 810
		}]
	},
	"https://blog.wangyunzi.com/2024/04/zxFTR6.jpg": {
		"width": 2940,
		"height": 1828,
		"variants": [{
			"path": "/assets/optimized/46eb1c577345d4c63d59-640.webp",
			"width": 640,
			"height": 398
		}, {
			"path": "/assets/optimized/46eb1c577345d4c63d59-1280.webp",
			"width": 1280,
			"height": 796
		}]
	},
	"https://blog.wangyunzi.com/2024/05/B1ZJJu.jpg": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/eefa7bba79a25cc9ad9d-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/eefa7bba79a25cc9ad9d-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/05/D1qEo6.jpg": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/0988b4c9cc5da5c96915-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/0988b4c9cc5da5c96915-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/05/EJhopc.jpg": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/827b18836b94beaf5d45-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/827b18836b94beaf5d45-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/1jcAEP.jpg": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/3f78195c38486d3fcd36-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/3f78195c38486d3fcd36-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/8LVt73.jpg": {
		"width": 2445,
		"height": 3868,
		"variants": [{
			"path": "/assets/optimized/a6a5899fcafe0536e1b7-640.webp",
			"width": 640,
			"height": 1013
		}, {
			"path": "/assets/optimized/a6a5899fcafe0536e1b7-1280.webp",
			"width": 1280,
			"height": 2025
		}]
	},
	"https://blog.wangyunzi.com/2024/06/aca7w1.jpg": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/6cb518b24031c6d324b4-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/6cb518b24031c6d324b4-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/06/G7R0rF.jpg": {
		"width": 4096,
		"height": 3072,
		"variants": [{
			"path": "/assets/optimized/366958cbae61da2b7ee8-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/366958cbae61da2b7ee8-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/hCOnEZ.jpg": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/3a528c775c728da71331-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/3a528c775c728da71331-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/06/nVIwnv.jpg": {
		"width": 4096,
		"height": 3072,
		"variants": [{
			"path": "/assets/optimized/745a291763ea67e276bb-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/745a291763ea67e276bb-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/o5vFN7.jpg": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/551ea48d5ec9ebd6b47f-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/551ea48d5ec9ebd6b47f-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/OB5DAy.jpg": {
		"width": 3072,
		"height": 4096,
		"variants": [{
			"path": "/assets/optimized/743501403a62b1169b4f-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/743501403a62b1169b4f-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/06/OmdQZN.jpg": {
		"width": 1660,
		"height": 284,
		"variants": [{
			"path": "/assets/optimized/3dcd801c2bbc9c870807-640.webp",
			"width": 640,
			"height": 109
		}, {
			"path": "/assets/optimized/3dcd801c2bbc9c870807-1280.webp",
			"width": 1280,
			"height": 219
		}]
	},
	"https://blog.wangyunzi.com/2024/06/VRjSUO.jpg": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/fb178456a398940e858d-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/fb178456a398940e858d-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/VTTivY.jpg": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/99e47f1f8033d1e6011b-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/99e47f1f8033d1e6011b-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/06/W9GCCh.jpg": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/4765798a665181805a0c-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/4765798a665181805a0c-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/07/mXsPhY.jpg": {
		"width": 1215,
		"height": 356,
		"variants": [{
			"path": "/assets/optimized/a37853a4e61f3916a827-640.webp",
			"width": 640,
			"height": 188
		}, {
			"path": "/assets/optimized/a37853a4e61f3916a827-1215.webp",
			"width": 1215,
			"height": 356
		}]
	},
	"https://blog.wangyunzi.com/2024/07/zHzD1p.jpg": {
		"width": 1720,
		"height": 1244,
		"variants": [{
			"path": "/assets/optimized/db8150162f276ccc0839-640.webp",
			"width": 640,
			"height": 463
		}, {
			"path": "/assets/optimized/db8150162f276ccc0839-1280.webp",
			"width": 1280,
			"height": 926
		}]
	},
	"https://blog.wangyunzi.com/2024/08/4064d2e9a0c2b78128672bcd88086e49.png": {
		"width": 1206,
		"height": 1304,
		"variants": [{
			"path": "/assets/optimized/64fc4a007db195c46cb6-640.webp",
			"width": 640,
			"height": 692
		}, {
			"path": "/assets/optimized/64fc4a007db195c46cb6-1206.webp",
			"width": 1206,
			"height": 1304
		}]
	},
	"https://blog.wangyunzi.com/2024/08/435951d3eec6ae655feaaffbc3b3bcb6.png": {
		"width": 500,
		"height": 500,
		"variants": [{
			"path": "/assets/optimized/0dc4555a4df17646769d-500.webp",
			"width": 500,
			"height": 500
		}]
	},
	"https://blog.wangyunzi.com/2024/08/4423f8e8586292459b0a10f3229c9482.png": {
		"width": 564,
		"height": 846,
		"variants": [{
			"path": "/assets/optimized/d686bb3d5856a0ac5a32-564.webp",
			"width": 564,
			"height": 846
		}]
	},
	"https://blog.wangyunzi.com/2024/08/525d9eac0660e8a38c3a249ee0cc76d5.png": {
		"width": 2046,
		"height": 652,
		"variants": [{
			"path": "/assets/optimized/0f194bb852448f088d93-640.webp",
			"width": 640,
			"height": 204
		}, {
			"path": "/assets/optimized/0f194bb852448f088d93-1280.webp",
			"width": 1280,
			"height": 408
		}]
	},
	"https://blog.wangyunzi.com/2024/08/8aeb0aa6571b4d5ddd54d509aa1bf867.JPG": {
		"width": 1080,
		"height": 1439,
		"variants": [{
			"path": "/assets/optimized/9add406ab65d41e4d127-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/9add406ab65d41e4d127-1080.webp",
			"width": 1080,
			"height": 1439
		}]
	},
	"https://blog.wangyunzi.com/2024/08/f560fd7621100c680788f4320254bca8.jpg": {
		"width": 564,
		"height": 595,
		"variants": [{
			"path": "/assets/optimized/ad893f1dab55661e50c8-564.webp",
			"width": 564,
			"height": 595
		}]
	},
	"https://blog.wangyunzi.com/2024/09/231316.PNG": null,
	"https://blog.wangyunzi.com/2024/09/244500.png": {
		"width": 1884,
		"height": 202,
		"variants": [{
			"path": "/assets/optimized/4fc3a7cf94e8ac828b4e-640.webp",
			"width": 640,
			"height": 69
		}, {
			"path": "/assets/optimized/4fc3a7cf94e8ac828b4e-1280.webp",
			"width": 1280,
			"height": 137
		}]
	},
	"https://blog.wangyunzi.com/2024/09/254630.png": {
		"width": 2940,
		"height": 1663,
		"variants": [{
			"path": "/assets/optimized/fda0905854f3e3ae81a9-640.webp",
			"width": 640,
			"height": 362
		}, {
			"path": "/assets/optimized/fda0905854f3e3ae81a9-1280.webp",
			"width": 1280,
			"height": 724
		}]
	},
	"https://blog.wangyunzi.com/2024/09/255507.png": {
		"width": 2940,
		"height": 1576,
		"variants": [{
			"path": "/assets/optimized/8d95f53dc237fd8c851e-640.webp",
			"width": 640,
			"height": 343
		}, {
			"path": "/assets/optimized/8d95f53dc237fd8c851e-1280.webp",
			"width": 1280,
			"height": 686
		}]
	},
	"https://blog.wangyunzi.com/2024/10/282613.png": {
		"width": 2834,
		"height": 1478,
		"variants": [{
			"path": "/assets/optimized/bfba64c37548ad954ba6-640.webp",
			"width": 640,
			"height": 334
		}, {
			"path": "/assets/optimized/bfba64c37548ad954ba6-1280.webp",
			"width": 1280,
			"height": 668
		}]
	},
	"https://blog.wangyunzi.com/2024/10/282823.png": {
		"width": 1626,
		"height": 1164,
		"variants": [{
			"path": "/assets/optimized/7a8217f006e8098a5831-640.webp",
			"width": 640,
			"height": 458
		}, {
			"path": "/assets/optimized/7a8217f006e8098a5831-1280.webp",
			"width": 1280,
			"height": 916
		}]
	},
	"https://blog.wangyunzi.com/2024/10/283155.png": {
		"width": 2936,
		"height": 1528,
		"variants": [{
			"path": "/assets/optimized/12a1bfa65b3528d718cf-640.webp",
			"width": 640,
			"height": 333
		}, {
			"path": "/assets/optimized/12a1bfa65b3528d718cf-1280.webp",
			"width": 1280,
			"height": 666
		}]
	},
	"https://blog.wangyunzi.com/2024/10/294218.png": {
		"width": 1778,
		"height": 706,
		"variants": [{
			"path": "/assets/optimized/c63066bc0459ebbff81e-640.webp",
			"width": 640,
			"height": 254
		}, {
			"path": "/assets/optimized/c63066bc0459ebbff81e-1280.webp",
			"width": 1280,
			"height": 508
		}]
	},
	"https://blog.wangyunzi.com/2024/11/184802.JPG": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/bf4071cbd67e41672835-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/bf4071cbd67e41672835-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2024/11/184816.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/193973e25de5301051ab-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/193973e25de5301051ab-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2024/11/184826.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/f8d8e30e2d5dad45c4a0-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/f8d8e30e2d5dad45c4a0-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2025/03/101857.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/87a8433d280ed02eec19-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/87a8433d280ed02eec19-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102253.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6bbaa8369b0a411b356c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6bbaa8369b0a411b356c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102416.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/18f2cd0e0d10d36168f8-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/18f2cd0e0d10d36168f8-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102522.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c97b24cf4dc644ea914e-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c97b24cf4dc644ea914e-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102543.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6ba1993ac07a1ef9ceba-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6ba1993ac07a1ef9ceba-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102626.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a7ee5765e92e41dacfed-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a7ee5765e92e41dacfed-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102652.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/7d5104a0a7681185ce43-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/7d5104a0a7681185ce43-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102725.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/03005638b70bfc2aadb8-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/03005638b70bfc2aadb8-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/102907.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/9dd5e2684424fbaf8bba-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/9dd5e2684424fbaf8bba-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103158.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/480ffe681dc63846c3db-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/480ffe681dc63846c3db-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103232.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c300f9de2e6d31693db7-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c300f9de2e6d31693db7-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103251.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a4861f82ebcc8eaad1b9-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a4861f82ebcc8eaad1b9-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103259.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/0a75baca98caf59cfc67-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0a75baca98caf59cfc67-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103318.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/13867584fb69ca949414-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/13867584fb69ca949414-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103331.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/5e2c441035eae6d03fab-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/5e2c441035eae6d03fab-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103348.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/ce2ae1de3a77d9da6dab-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/ce2ae1de3a77d9da6dab-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103355.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/4af415fcd8eaab3eac29-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/4af415fcd8eaab3eac29-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103416.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/cb77c12ac4c895d1f392-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/cb77c12ac4c895d1f392-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103458.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/973e4a6246d9310d3602-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/973e4a6246d9310d3602-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103505.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/9972b8e9da1358e65865-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/9972b8e9da1358e65865-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103524.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/3ee883324798bb79dfce-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/3ee883324798bb79dfce-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103543.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/14acdbd328626fdc57b4-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/14acdbd328626fdc57b4-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103600.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/88b3ffc7c06adb31cc1b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/88b3ffc7c06adb31cc1b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103603.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/cd67c2a1f880204f333c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/cd67c2a1f880204f333c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103628.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/aeb53721ccedd15b29ef-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/aeb53721ccedd15b29ef-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103631.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a3289b4337a116886350-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a3289b4337a116886350-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103639.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/51d8698f67af6be1e517-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/51d8698f67af6be1e517-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103651.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/87e2d0acf04a5fbb4f09-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/87e2d0acf04a5fbb4f09-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103727.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/174f722b03c4ff3464a2-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/174f722b03c4ff3464a2-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103746.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/778ce362e56555520ad1-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/778ce362e56555520ad1-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103909.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/168ecc301c417f38883c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/168ecc301c417f38883c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/103946.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/cbab4384afe3c9586e8c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/cbab4384afe3c9586e8c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104006.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/03cb763f6023cf728618-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/03cb763f6023cf728618-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104119.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a696ae704f807359ae63-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a696ae704f807359ae63-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104136.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/2bf35c2f1092dde38046-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/2bf35c2f1092dde38046-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104206.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/8755a2d18ebd2bfcef88-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/8755a2d18ebd2bfcef88-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104223.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/fb4d2a1b64b27f27bdad-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/fb4d2a1b64b27f27bdad-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104243.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/222d4dc90edd85b9ebc5-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/222d4dc90edd85b9ebc5-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104251.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/269f96f9cde26f03ac17-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/269f96f9cde26f03ac17-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104314.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8c53304e749cb4878f47-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8c53304e749cb4878f47-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104322.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/906a3c5a860a1bf7de2b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/906a3c5a860a1bf7de2b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104424.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/b1d1f0c92cd83bd6e530-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/b1d1f0c92cd83bd6e530-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104435.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c7c42761ba55a22b8c5a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c7c42761ba55a22b8c5a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104451.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f63ab5cb1f37753b7ea4-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f63ab5cb1f37753b7ea4-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104504.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/9ceb94e4f9e6d897848b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/9ceb94e4f9e6d897848b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104824.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/404d00cce31de2f3f817-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/404d00cce31de2f3f817-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/104842.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/7e1bdbede66adac74877-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/7e1bdbede66adac74877-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105035.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d42beba27b7899b8c12f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d42beba27b7899b8c12f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105214.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/77670a4d1949d0ec9065-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/77670a4d1949d0ec9065-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105225.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/24366f756066266da484-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/24366f756066266da484-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105250.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/b35bef1c37397ccf51c1-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/b35bef1c37397ccf51c1-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105317.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a1134e8585a855f6f4b3-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a1134e8585a855f6f4b3-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105355.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f928745659a78bfa6a4b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f928745659a78bfa6a4b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105410.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/042759aee44d24f4e8a6-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/042759aee44d24f4e8a6-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105424.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/008979748b58a841a412-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/008979748b58a841a412-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105435.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a712ea1f5c039ac964cf-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a712ea1f5c039ac964cf-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105503.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/9c863677514b9363c265-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/9c863677514b9363c265-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105515.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/004307e3db2632c15b67-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/004307e3db2632c15b67-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/105629.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/11e39e246e2b719fcfd2-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/11e39e246e2b719fcfd2-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/150358.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/067a0c348c426e0dfc75-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/067a0c348c426e0dfc75-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/150454.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/b462f3a2b7e02d2cb52c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/b462f3a2b7e02d2cb52c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/150525.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/dbb20cbd741747be502a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/dbb20cbd741747be502a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/150641.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d0712457f400c2b6cc98-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d0712457f400c2b6cc98-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/150758.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/fe9cb1a73695fd93fd64-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/fe9cb1a73695fd93fd64-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151338.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/1f926b2b116e2c15ee01-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/1f926b2b116e2c15ee01-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151355.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/433f1bf0bed581989ecc-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/433f1bf0bed581989ecc-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151415.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/e407216cc66d0bfcc910-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/e407216cc66d0bfcc910-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151432.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/5146e4a760155970998a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/5146e4a760155970998a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151457.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/2378736f97f0caac6ec6-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/2378736f97f0caac6ec6-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151505.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/0ea072a6f91e08826690-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0ea072a6f91e08826690-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151513.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c876107c2451c8ad797b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c876107c2451c8ad797b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151524.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f610909eab004c04a8ff-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f610909eab004c04a8ff-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151534.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/b4f153131af240fc97fc-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/b4f153131af240fc97fc-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151544.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f3d79969e06e92a06fe4-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f3d79969e06e92a06fe4-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151555.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/942ba7d2d1a0fd3b9497-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/942ba7d2d1a0fd3b9497-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151606.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/e331c3c4ef0ccf322de6-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/e331c3c4ef0ccf322de6-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151617.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/69479594755a50e78d0f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/69479594755a50e78d0f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151629.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/44e65a26d2214434517b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/44e65a26d2214434517b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151640.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/7ebcc678c4d1993e0b18-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/7ebcc678c4d1993e0b18-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151719.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/f035aed3f8f35854630d-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/f035aed3f8f35854630d-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151731.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d13bbfeceb4ea6233af0-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d13bbfeceb4ea6233af0-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151756.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/031df1b8028f01a6b395-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/031df1b8028f01a6b395-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151815.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/ab30fccee639592bdee6-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/ab30fccee639592bdee6-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151828.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/714b15947432a74a7bea-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/714b15947432a74a7bea-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151846.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d042a54a1da866fd8f7c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d042a54a1da866fd8f7c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151917.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a9a1c16bdbad54efc1d1-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a9a1c16bdbad54efc1d1-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/151932.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/394d2447e219f74fd05f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/394d2447e219f74fd05f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/152006.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/3307790cd03d292c5bb7-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/3307790cd03d292c5bb7-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/152244.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/eebdacfe339e0faf2674-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/eebdacfe339e0faf2674-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/311143.png": {
		"width": 1500,
		"height": 1998,
		"variants": [{
			"path": "/assets/optimized/6dac027d9bc0ce3cb8d5-640.webp",
			"width": 640,
			"height": 852
		}, {
			"path": "/assets/optimized/6dac027d9bc0ce3cb8d5-1280.webp",
			"width": 1280,
			"height": 1705
		}]
	},
	"https://blog.wangyunzi.com/2025/03/311618.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/bfd6034f5aa35574c3f2-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/bfd6034f5aa35574c3f2-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/03/311715.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/2d51ef47a60096520c31-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/2d51ef47a60096520c31-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/022311.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/b1989b5f233b83d8b619-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/b1989b5f233b83d8b619-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/022541.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c5e3040aac5bb6c2a430-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c5e3040aac5bb6c2a430-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/170022.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/8e0acf9e1222df99753c-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/8e0acf9e1222df99753c-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/170313.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/14fe4178f264449a914f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/14fe4178f264449a914f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/171247.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/ace2fd4a8d70d1218a18-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/ace2fd4a8d70d1218a18-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/174520.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f44148070431298a1837-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f44148070431298a1837-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/174637.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f48be678f406483ea352-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f48be678f406483ea352-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/174720.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/93e0a113468832c90434-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/93e0a113468832c90434-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/174734.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/9fe5999c43ebf73c2750-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/9fe5999c43ebf73c2750-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175401.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/687ec93672960b4a432a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/687ec93672960b4a432a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175440.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/73b864e6cedbdd076fff-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/73b864e6cedbdd076fff-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175457.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/1632db9fb642ece3b347-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/1632db9fb642ece3b347-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175514.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/1a2f8273ad34f7304e8c-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/1a2f8273ad34f7304e8c-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175528.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6abfcdc5c59271692f39-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6abfcdc5c59271692f39-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175553.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/92a7d2a314eeb0d77dbd-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/92a7d2a314eeb0d77dbd-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175608.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/046af10e3c24c74f28cb-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/046af10e3c24c74f28cb-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175654.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c42f952ee51c53dc4ed6-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c42f952ee51c53dc4ed6-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/175910.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/eeaa0434baa4269dd00c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/eeaa0434baa4269dd00c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180009.jpg": {
		"width": 1280,
		"height": 1707,
		"variants": [{
			"path": "/assets/optimized/a006fad317b81a89b385-640.webp",
			"width": 640,
			"height": 854
		}, {
			"path": "/assets/optimized/a006fad317b81a89b385-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180035.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/4798c32cee4639f767b3-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/4798c32cee4639f767b3-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180057.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/0254d51a4ac81bab3f4d-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0254d51a4ac81bab3f4d-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180112.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c2ec674256497f3e30c5-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c2ec674256497f3e30c5-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180123.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/ed13964855ee24dffe2d-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/ed13964855ee24dffe2d-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180135.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/16e0238ae10d240f7ce9-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/16e0238ae10d240f7ce9-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180255.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/973c4c3d97b78afe20d8-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/973c4c3d97b78afe20d8-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180530.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6866b53de78c9ccba754-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6866b53de78c9ccba754-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180544.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/27854b7ea0cc693b0cd0-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/27854b7ea0cc693b0cd0-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180557.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6a1bd646a113d381177e-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6a1bd646a113d381177e-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180617.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8b592820d9095da219b8-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8b592820d9095da219b8-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180646.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f8c4dda5cb773ba212fe-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f8c4dda5cb773ba212fe-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180700.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/5ae2efb93b248f6736cc-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/5ae2efb93b248f6736cc-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180752.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/58a499a11eb4adb63f80-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/58a499a11eb4adb63f80-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180809.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/5c3c50d8e2b1c811de92-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/5c3c50d8e2b1c811de92-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180824.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/83bd57e0fb4ecbe2cf4d-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/83bd57e0fb4ecbe2cf4d-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180854.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/b096e02f4c6cdb5879f9-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/b096e02f4c6cdb5879f9-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180918.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/1d718928a6e25c8f5e41-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/1d718928a6e25c8f5e41-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/180935.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/ec8e2577381cab4a9767-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/ec8e2577381cab4a9767-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181104.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/5a6b43ecba18a5f6254c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/5a6b43ecba18a5f6254c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181122.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/cbc8c9613a3ac87ad1e2-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/cbc8c9613a3ac87ad1e2-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181148.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/f60cef2fbe9a24a89be1-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/f60cef2fbe9a24a89be1-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181227.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/de9c1fdff822b4918030-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/de9c1fdff822b4918030-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181252.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/1525259762d675b4c67b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/1525259762d675b4c67b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181311.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/76446fcd9a8f0a513de7-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/76446fcd9a8f0a513de7-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181331.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/7a4d6aac3e2a90bac45e-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/7a4d6aac3e2a90bac45e-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181348.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8ce9fc77904521e86f2c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8ce9fc77904521e86f2c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181409.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/2400a0768b030c815028-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/2400a0768b030c815028-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181438.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/86515bab0147cc86932c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/86515bab0147cc86932c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181520.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/0df45d4c1b06b25948fe-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0df45d4c1b06b25948fe-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181558.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/909206f4ab00c1675158-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/909206f4ab00c1675158-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181638.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/ba19a483f49751386a55-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/ba19a483f49751386a55-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181654.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/f448da934d60b155aa9a-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/f448da934d60b155aa9a-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181717.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/f22fb3986f1b815cedf8-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/f22fb3986f1b815cedf8-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181728.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/7a5ca6afd4893e0a6bee-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/7a5ca6afd4893e0a6bee-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181820.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/aefc30d6e25927eace92-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/aefc30d6e25927eace92-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181838.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/30280788b448302ef46f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/30280788b448302ef46f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181856.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/5d66f286d00e4feea79a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/5d66f286d00e4feea79a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181911.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d56e177db5f37ccd3bff-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d56e177db5f37ccd3bff-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181938.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/46dfb72728da5b535e3a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/46dfb72728da5b535e3a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/181956.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c671980ed6ae9ef77d33-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c671980ed6ae9ef77d33-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182029.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8203bee365c3824f077a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8203bee365c3824f077a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182046.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/bb6c35fc44f03f43333e-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/bb6c35fc44f03f43333e-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182216.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/c2600cb711c3713d3645-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/c2600cb711c3713d3645-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182233.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/ffc7906f825c1849ee1b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/ffc7906f825c1849ee1b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182250.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/4b27950808f7b2347905-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/4b27950808f7b2347905-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182311.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6eac698b58ad24e0a9db-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6eac698b58ad24e0a9db-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182329.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/acd77270ec9206ceb642-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/acd77270ec9206ceb642-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182350.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/0f33f379aa16c3b509c1-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0f33f379aa16c3b509c1-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182411.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/ce6bdbbffba5d2e074e0-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/ce6bdbbffba5d2e074e0-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182512.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/0d32063549ff6169d8a7-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0d32063549ff6169d8a7-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182556.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/eb47e9fe04f200fc484a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/eb47e9fe04f200fc484a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182656.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d34d444647eebf9e58db-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d34d444647eebf9e58db-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182708.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/db78125bcaf3ce360b30-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/db78125bcaf3ce360b30-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182722.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/811b4eb228362b6e421f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/811b4eb228362b6e421f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182742.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/9aa900fb9214a830cfaa-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/9aa900fb9214a830cfaa-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182925.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/10391848b432f3997f35-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/10391848b432f3997f35-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/182941.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8df7073283db4ed7cf1b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8df7073283db4ed7cf1b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183211.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/00fb3a6a0a1b4df7dbb7-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/00fb3a6a0a1b4df7dbb7-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183250.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/665c3637f5fc9f96446c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/665c3637f5fc9f96446c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183302.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/d3c9bc567ca965e45075-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/d3c9bc567ca965e45075-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183429.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/43070a830b8e5e310709-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/43070a830b8e5e310709-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183444.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/fdc296bfe593312b7747-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/fdc296bfe593312b7747-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183500.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/6d9e42de966d26fc8d80-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/6d9e42de966d26fc8d80-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183512.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/cf81ffa48518ded2c92d-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/cf81ffa48518ded2c92d-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183526.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/cb3a282428b5395f2558-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/cb3a282428b5395f2558-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183545.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/d2c7faae21ebb9a09a43-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/d2c7faae21ebb9a09a43-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183558.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/cb70a2a3b492efd47004-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/cb70a2a3b492efd47004-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183610.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/15dddaa6665fae8af551-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/15dddaa6665fae8af551-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183641.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/116920c2d3d46c3b4dca-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/116920c2d3d46c3b4dca-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183654.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/e70f91a0848415ebec2f-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/e70f91a0848415ebec2f-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183711.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/f4515ca4eceb3aad63c8-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/f4515ca4eceb3aad63c8-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183854.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/08b9e4abff3ab4cb6fd3-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/08b9e4abff3ab4cb6fd3-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183913.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/e9efd35dc3d7d907ef8e-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/e9efd35dc3d7d907ef8e-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/183938.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/a089dc16bf4e1c24d276-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/a089dc16bf4e1c24d276-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184023.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/f2899a45d678d704c84b-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f2899a45d678d704c84b-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184319.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/74c9ddd32256b2a428f8-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/74c9ddd32256b2a428f8-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184335.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/72946be60e9066cde7df-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/72946be60e9066cde7df-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184356.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/2c81d1ccccffa5dee725-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/2c81d1ccccffa5dee725-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184416.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/c84d32356e11aad8c340-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/c84d32356e11aad8c340-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184431.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/2b9bcc1c3e90a595a991-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/2b9bcc1c3e90a595a991-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184444.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/660087cd6fd7bf3c1b6f-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/660087cd6fd7bf3c1b6f-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184455.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/bdf6cc40d5dcb2d6e85a-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/bdf6cc40d5dcb2d6e85a-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184506.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/35c0f75b5f444e2eaff6-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/35c0f75b5f444e2eaff6-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184516.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/9a57db5fad81fe904d7a-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/9a57db5fad81fe904d7a-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184527.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/84afabfef7a879ff2999-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/84afabfef7a879ff2999-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184539.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/15b44a725e6be4966ad8-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/15b44a725e6be4966ad8-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184659.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/348e89f2fabc3721ca66-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/348e89f2fabc3721ca66-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/05/184708.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/929f7256bb8cefcc8888-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/929f7256bb8cefcc8888-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/185821.jpg": {
		"width": 1707,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/0de0ef20a5bca8212c5e-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/0de0ef20a5bca8212c5e-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2025/05/223a592c432538311117b624195485de.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/3d7755bfdbff43836441-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/3d7755bfdbff43836441-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/722a8ef947be476d3e764ac6b508824b.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/4b99e7eb8a5755de8ff1-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/4b99e7eb8a5755de8ff1-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/7b2e6af97e3f680b0220a5bf50a0d62e.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/11549c95868f0ba92959-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/11549c95868f0ba92959-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/05/d6a77ac5cf1bf4573b8c1810bb8ed3fc.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/5311fb1292d30ca8358a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/5311fb1292d30ca8358a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/09/062044.jpg": {
		"width": 1439,
		"height": 1757,
		"variants": [{
			"path": "/assets/optimized/3f644ba66b0a07af5928-640.webp",
			"width": 640,
			"height": 781
		}, {
			"path": "/assets/optimized/3f644ba66b0a07af5928-1280.webp",
			"width": 1280,
			"height": 1563
		}]
	},
	"https://blog.wangyunzi.com/2025/09/062223.PNG": {
		"width": 762,
		"height": 762,
		"variants": [{
			"path": "/assets/optimized/8888f617c4da54ccc6a8-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/8888f617c4da54ccc6a8-762.webp",
			"width": 762,
			"height": 762
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201055.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/a18638d4e1341bb62e7f-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/a18638d4e1341bb62e7f-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201109.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/b476c876e1aa98be8a2a-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/b476c876e1aa98be8a2a-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201138.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/01e0880d1539513387b0-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/01e0880d1539513387b0-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201320.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/1ec3a54a5b4cfbf21c57-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/1ec3a54a5b4cfbf21c57-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201456.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8c8dcf7aed7a34563813-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8c8dcf7aed7a34563813-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201504.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/96d873c7591758fc553f-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/96d873c7591758fc553f-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/09/201703.JPG": {
		"width": 3712,
		"height": 5568,
		"variants": [{
			"path": "/assets/optimized/bba133386c52d16c9742-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/bba133386c52d16c9742-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/09/202014.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/87da232a38a36f552f2c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/87da232a38a36f552f2c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/09/202046.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/389351c2112f37165ce4-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/389351c2112f37165ce4-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/09/203227.png": {
		"width": 1280,
		"height": 720,
		"variants": [{
			"path": "/assets/optimized/2a2a33a4d8098b468572-640.webp",
			"width": 640,
			"height": 360
		}, {
			"path": "/assets/optimized/2a2a33a4d8098b468572-1280.webp",
			"width": 1280,
			"height": 720
		}]
	},
	"https://blog.wangyunzi.com/2025/09/203802.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/8d96345f93ca1c30cbd4-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/8d96345f93ca1c30cbd4-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/10/074208.JPG": {
		"width": 2689,
		"height": 4033,
		"variants": [{
			"path": "/assets/optimized/94e97353bd370f0d7a0f-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/94e97353bd370f0d7a0f-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/10/074212.JPG": {
		"width": 3025,
		"height": 4538,
		"variants": [{
			"path": "/assets/optimized/76839ced485db9e94e90-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/76839ced485db9e94e90-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2025/11/094148.JPG": {
		"width": 4032,
		"height": 2688,
		"variants": [{
			"path": "/assets/optimized/0b181996c21b4170fee5-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/0b181996c21b4170fee5-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2025/11/094314.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/8dcbf89bb81f85bca21d-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/8dcbf89bb81f85bca21d-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/01/312724.JPG": {
		"width": 3025,
		"height": 4538,
		"variants": [{
			"path": "/assets/optimized/967980334c00535b2ded-640.webp",
			"width": 640,
			"height": 960
		}, {
			"path": "/assets/optimized/967980334c00535b2ded-1280.webp",
			"width": 1280,
			"height": 1920
		}]
	},
	"https://blog.wangyunzi.com/2026/03/181017.JPG": {
		"width": 1920,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/fd432e818280a5ef0269-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/fd432e818280a5ef0269-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2026/05/114300.JPG": {
		"width": 5568,
		"height": 3712,
		"variants": [{
			"path": "/assets/optimized/03f5cbd1d0e1e0dc526c-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/03f5cbd1d0e1e0dc526c-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://blog.wangyunzi.com/2026/06/214900.png": {
		"width": 2681,
		"height": 549,
		"variants": [{
			"path": "/assets/optimized/8c1b124f39c206b5d8c6-640.webp",
			"width": 640,
			"height": 131
		}, {
			"path": "/assets/optimized/8c1b124f39c206b5d8c6-1280.webp",
			"width": 1280,
			"height": 262
		}]
	},
	"https://blog.wangyunzi.com/2026/10/141822.JPG": {
		"width": 1920,
		"height": 1080,
		"variants": [{
			"path": "/assets/optimized/264336f9b955090347ba-640.webp",
			"width": 640,
			"height": 360
		}, {
			"path": "/assets/optimized/264336f9b955090347ba-1280.webp",
			"width": 1280,
			"height": 720
		}]
	},
	"https://blog.wangyunzi.com/2026/10/142330.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/a41811a7dd4f866e5d1e-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/a41811a7dd4f866e5d1e-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/142547.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/364f0b5b3aa8e37967db-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/364f0b5b3aa8e37967db-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/142604.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/ba52a5ba422209d11d36-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/ba52a5ba422209d11d36-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/142617.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/ebd22271bc6d95178124-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/ebd22271bc6d95178124-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143028.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/56647c73cd62942a142b-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/56647c73cd62942a142b-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143046.JPG": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/132f63ef78d32c6a872e-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/132f63ef78d32c6a872e-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143209.JPG": {
		"width": 1920,
		"height": 1080,
		"variants": [{
			"path": "/assets/optimized/9c89029f47ef69d2ee10-640.webp",
			"width": 640,
			"height": 360
		}, {
			"path": "/assets/optimized/9c89029f47ef69d2ee10-1280.webp",
			"width": 1280,
			"height": 720
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143220.JPG": {
		"width": 4032,
		"height": 3024,
		"variants": [{
			"path": "/assets/optimized/7d4ad6750b4a36109b09-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/7d4ad6750b4a36109b09-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143235.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/cf1305c9b07d4a09467e-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/cf1305c9b07d4a09467e-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143248.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/3a617f1cce9a5afeebd6-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/3a617f1cce9a5afeebd6-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/10/143257.JPG": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/7eb5a50e579180f1b15d-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/7eb5a50e579180f1b15d-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/10/144713.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/9125c10d372ca3ae0151-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/9125c10d372ca3ae0151-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/112736.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/33697ab0f01ebf0e7e96-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/33697ab0f01ebf0e7e96-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/112807.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/5527d501c5f22cea90d1-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/5527d501c5f22cea90d1-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113115.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/9a0b16cfd71faa1c7531-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/9a0b16cfd71faa1c7531-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113131.JPG": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/584fa8d8dfe975ef88ee-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/584fa8d8dfe975ef88ee-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113213.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/1d9b2246b269aff5afac-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/1d9b2246b269aff5afac-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113236.jpg": {
		"width": 1280,
		"height": 1707,
		"variants": [{
			"path": "/assets/optimized/997015848ecabc101690-640.webp",
			"width": 640,
			"height": 854
		}, {
			"path": "/assets/optimized/997015848ecabc101690-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113252.jpg": {
		"width": 1280,
		"height": 1707,
		"variants": [{
			"path": "/assets/optimized/1f4d82e1422ade4c5831-640.webp",
			"width": 640,
			"height": 854
		}, {
			"path": "/assets/optimized/1f4d82e1422ade4c5831-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113315.JPG": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/2356325fd0777a3d4d6e-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/2356325fd0777a3d4d6e-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113330.JPG": {
		"width": 1920,
		"height": 1080,
		"variants": [{
			"path": "/assets/optimized/4b304fcc97176b5a8ed5-640.webp",
			"width": 640,
			"height": 360
		}, {
			"path": "/assets/optimized/4b304fcc97176b5a8ed5-1280.webp",
			"width": 1280,
			"height": 720
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113345.JPG": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/69e4b5a2b1860ff340e3-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/69e4b5a2b1860ff340e3-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113423.jpg": {
		"width": 1707,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/686f041e48c013e73bc6-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/686f041e48c013e73bc6-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113442.PNG": {
		"width": 1179,
		"height": 2556,
		"variants": [{
			"path": "/assets/optimized/2559ca5cf9ff9eef2ee1-640.webp",
			"width": 640,
			"height": 1387
		}, {
			"path": "/assets/optimized/2559ca5cf9ff9eef2ee1-1179.webp",
			"width": 1179,
			"height": 2556
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113459.JPG": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/86fdf3e4af745a22cc4e-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/86fdf3e4af745a22cc4e-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113514.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/6079ba59bdee02002487-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/6079ba59bdee02002487-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113527.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/0a8cfab29e305e2412bc-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/0a8cfab29e305e2412bc-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113537.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/39686860a67a1a978586-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/39686860a67a1a978586-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113608.JPG": {
		"width": 5712,
		"height": 4284,
		"variants": [{
			"path": "/assets/optimized/b867c0379434ef9834f1-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/b867c0379434ef9834f1-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/2026/11/113645.JPG": {
		"width": 4284,
		"height": 5712,
		"variants": [{
			"path": "/assets/optimized/ace887c24de583a59b14-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/ace887c24de583a59b14-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/2026/11/114048.JPG": {
		"width": 3024,
		"height": 4032,
		"variants": [{
			"path": "/assets/optimized/5f357d8d88e6ba78ec3e-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/5f357d8d88e6ba78ec3e-1280.webp",
			"width": 1280,
			"height": 1707
		}]
	},
	"https://blog.wangyunzi.com/article/1.png": null,
	"https://blog.wangyunzi.com/article/10.jpg": {
		"width": 1800,
		"height": 818,
		"variants": [{
			"path": "/assets/optimized/f13b4bfcafd4d3163ba1-640.webp",
			"width": 640,
			"height": 291
		}, {
			"path": "/assets/optimized/f13b4bfcafd4d3163ba1-1280.webp",
			"width": 1280,
			"height": 582
		}]
	},
	"https://blog.wangyunzi.com/article/11.jpg": {
		"width": 2220,
		"height": 575,
		"variants": [{
			"path": "/assets/optimized/8621a04979178e58cd73-640.webp",
			"width": 640,
			"height": 165
		}, {
			"path": "/assets/optimized/8621a04979178e58cd73-1280.webp",
			"width": 1280,
			"height": 332
		}]
	},
	"https://blog.wangyunzi.com/article/12.jpg": {
		"width": 2250,
		"height": 1135,
		"variants": [{
			"path": "/assets/optimized/b9093e91459123235471-640.webp",
			"width": 640,
			"height": 323
		}, {
			"path": "/assets/optimized/b9093e91459123235471-1280.webp",
			"width": 1280,
			"height": 646
		}]
	},
	"https://blog.wangyunzi.com/article/2.jpg": {
		"width": 1345,
		"height": 165,
		"variants": [{
			"path": "/assets/optimized/fe1818490d13e19799fc-640.webp",
			"width": 640,
			"height": 79
		}, {
			"path": "/assets/optimized/fe1818490d13e19799fc-1280.webp",
			"width": 1280,
			"height": 157
		}]
	},
	"https://blog.wangyunzi.com/article/2022-09-16-notion.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/76882ae3018a7a9297b0-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/76882ae3018a7a9297b0-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/article/2022-09-16-obsidian.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/e515fd2108196a3186b3-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/e515fd2108196a3186b3-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/article/2022-09-16-siyuan.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/861e849b0e39411096f3-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/861e849b0e39411096f3-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/article/2022-09-16-siyuan1.png": {
		"width": 2560,
		"height": 1600,
		"variants": [{
			"path": "/assets/optimized/574427021ed351a932db-640.webp",
			"width": 640,
			"height": 400
		}, {
			"path": "/assets/optimized/574427021ed351a932db-1280.webp",
			"width": 1280,
			"height": 800
		}]
	},
	"https://blog.wangyunzi.com/article/2022-09-30_%E5%A4%A7%E6%B1%9F.jpg": {
		"width": 3264,
		"height": 2448,
		"variants": [{
			"path": "/assets/optimized/c5c293fc985e0a459b4e-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/c5c293fc985e0a459b4e-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/article/2022-09-30_%E6%9D%AD%E5%B7%9E%E7%AB%99.jpg": {
		"width": 3264,
		"height": 2448,
		"variants": [{
			"path": "/assets/optimized/1b5b425b9405b4da5f50-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/1b5b425b9405b4da5f50-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/article/3.jpg": {
		"width": 2198,
		"height": 1242,
		"variants": [{
			"path": "/assets/optimized/343b92f627da91d6befe-640.webp",
			"width": 640,
			"height": 362
		}, {
			"path": "/assets/optimized/343b92f627da91d6befe-1280.webp",
			"width": 1280,
			"height": 723
		}]
	},
	"https://blog.wangyunzi.com/article/4.jpg": {
		"width": 2064,
		"height": 1279,
		"variants": [{
			"path": "/assets/optimized/cdba16fb74747b09efe7-640.webp",
			"width": 640,
			"height": 396
		}, {
			"path": "/assets/optimized/cdba16fb74747b09efe7-1280.webp",
			"width": 1280,
			"height": 793
		}]
	},
	"https://blog.wangyunzi.com/article/5.jpg": {
		"width": 2031,
		"height": 1141,
		"variants": [{
			"path": "/assets/optimized/cedf090f2bfc885fbca3-640.webp",
			"width": 640,
			"height": 359
		}, {
			"path": "/assets/optimized/cedf090f2bfc885fbca3-1280.webp",
			"width": 1280,
			"height": 719
		}]
	},
	"https://blog.wangyunzi.com/article/6.jpg": {
		"width": 2051,
		"height": 931,
		"variants": [{
			"path": "/assets/optimized/40a5f957ab154e39d10a-640.webp",
			"width": 640,
			"height": 290
		}, {
			"path": "/assets/optimized/40a5f957ab154e39d10a-1280.webp",
			"width": 1280,
			"height": 581
		}]
	},
	"https://blog.wangyunzi.com/article/7.jpg": {
		"width": 1174,
		"height": 317,
		"variants": [{
			"path": "/assets/optimized/7488c0b3684456e85d53-640.webp",
			"width": 640,
			"height": 173
		}, {
			"path": "/assets/optimized/7488c0b3684456e85d53-1174.webp",
			"width": 1174,
			"height": 317
		}]
	},
	"https://blog.wangyunzi.com/article/8.jpg": {
		"width": 1130,
		"height": 432,
		"variants": [{
			"path": "/assets/optimized/a45568b78470933ed9b9-640.webp",
			"width": 640,
			"height": 245
		}, {
			"path": "/assets/optimized/a45568b78470933ed9b9-1130.webp",
			"width": 1130,
			"height": 432
		}]
	},
	"https://blog.wangyunzi.com/article/9.jpg": {
		"width": 1658,
		"height": 687,
		"variants": [{
			"path": "/assets/optimized/1a5dffb8e54b90f25a24-640.webp",
			"width": 640,
			"height": 265
		}, {
			"path": "/assets/optimized/1a5dffb8e54b90f25a24-1280.webp",
			"width": 1280,
			"height": 530
		}]
	},
	"https://blog.wangyunzi.com/article/蛋黄酥.jpg": {
		"width": 4608,
		"height": 3456,
		"variants": [{
			"path": "/assets/optimized/e92b247a3a61bdbe79da-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/e92b247a3a61bdbe79da-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/article/刘艳老师聊天记录.png": {
		"width": 756,
		"height": 1415,
		"variants": [{
			"path": "/assets/optimized/054c72ea5030f872df49-640.webp",
			"width": 640,
			"height": 1198
		}, {
			"path": "/assets/optimized/054c72ea5030f872df49-756.webp",
			"width": 756,
			"height": 1415
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220527152530735.png": {
		"width": 1744,
		"height": 2150,
		"variants": [{
			"path": "/assets/optimized/fe570c3f4814a3e9dc24-640.webp",
			"width": 640,
			"height": 789
		}, {
			"path": "/assets/optimized/fe570c3f4814a3e9dc24-1280.webp",
			"width": 1280,
			"height": 1578
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220528122548731.png": null,
	"https://blog.wangyunzi.com/article/image-20220528123924449.png": {
		"width": 1428,
		"height": 274,
		"variants": [{
			"path": "/assets/optimized/5d4739456883c04f9142-640.webp",
			"width": 640,
			"height": 123
		}, {
			"path": "/assets/optimized/5d4739456883c04f9142-1280.webp",
			"width": 1280,
			"height": 246
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220528124309643.png": {
		"width": 488,
		"height": 428,
		"variants": [{
			"path": "/assets/optimized/c10bbf82dc60e70483ae-488.webp",
			"width": 488,
			"height": 428
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220528124650882.png": {
		"width": 1822,
		"height": 312,
		"variants": [{
			"path": "/assets/optimized/838a502284f25f4d08b4-640.webp",
			"width": 640,
			"height": 110
		}, {
			"path": "/assets/optimized/838a502284f25f4d08b4-1280.webp",
			"width": 1280,
			"height": 219
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220528173536193.png": {
		"width": 2297,
		"height": 202,
		"variants": [{
			"path": "/assets/optimized/662563bce5e76b77cc0f-640.webp",
			"width": 640,
			"height": 56
		}, {
			"path": "/assets/optimized/662563bce5e76b77cc0f-1280.webp",
			"width": 1280,
			"height": 113
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220528191205618.png": {
		"width": 1079,
		"height": 982,
		"variants": [{
			"path": "/assets/optimized/157d050445c1c5bc6dfd-640.webp",
			"width": 640,
			"height": 582
		}, {
			"path": "/assets/optimized/157d050445c1c5bc6dfd-1079.webp",
			"width": 1079,
			"height": 982
		}]
	},
	"https://blog.wangyunzi.com/article/image-20220531211516835.png": {
		"width": 1706,
		"height": 1280,
		"variants": [{
			"path": "/assets/optimized/308c0eee2b5decf20e68-640.webp",
			"width": 640,
			"height": 480
		}, {
			"path": "/assets/optimized/308c0eee2b5decf20e68-1280.webp",
			"width": 1280,
			"height": 960
		}]
	},
	"https://blog.wangyunzi.com/article/R.jpg": null,
	"https://blog.wangyunzi.com/avatar.png": {
		"width": 2048,
		"height": 2048,
		"variants": [{
			"path": "/assets/optimized/1224c752a5a4dcd819a6-640.webp",
			"width": 640,
			"height": 640
		}, {
			"path": "/assets/optimized/1224c752a5a4dcd819a6-1280.webp",
			"width": 1280,
			"height": 1280
		}]
	},
	"https://blog.wangyunzi.com/siteshot.png": {
		"width": 2559,
		"height": 1294,
		"variants": [{
			"path": "/assets/optimized/57e23bdcbb0fb25fb0dc-640.webp",
			"width": 640,
			"height": 324
		}, {
			"path": "/assets/optimized/57e23bdcbb0fb25fb0dc-1280.webp",
			"width": 1280,
			"height": 647
		}]
	},
	"https://cdn.pixabay.com/photo/2017/04/12/12/41/cat-2224459_1280.jpg": {
		"width": 1280,
		"height": 853,
		"variants": [{
			"path": "/assets/optimized/3a28074ff4019c72d727-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/3a28074ff4019c72d727-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://cdn.pixabay.com/photo/2017/09/28/03/56/hiccup-2794251_1280.jpg": {
		"width": 1280,
		"height": 893,
		"variants": [{
			"path": "/assets/optimized/c82b6c517b55c2e932e1-640.webp",
			"width": 640,
			"height": 447
		}, {
			"path": "/assets/optimized/c82b6c517b55c2e932e1-1280.webp",
			"width": 1280,
			"height": 893
		}]
	},
	"https://cdn.pixabay.com/photo/2017/10/16/10/32/forest-2856863_1280.jpg": {
		"width": 1280,
		"height": 853,
		"variants": [{
			"path": "/assets/optimized/2b54a6169b07fa9763f3-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/2b54a6169b07fa9763f3-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://cdn.pixabay.com/photo/2018/09/11/07/15/mid-autumn-festival-3668762_1280.jpg": {
		"width": 1280,
		"height": 849,
		"variants": [{
			"path": "/assets/optimized/cee97dfd4bee310df29f-640.webp",
			"width": 640,
			"height": 425
		}, {
			"path": "/assets/optimized/cee97dfd4bee310df29f-1280.webp",
			"width": 1280,
			"height": 849
		}]
	},
	"https://cdn.pixabay.com/photo/2019/09/10/10/08/fall-4465774_1280.jpg": {
		"width": 1280,
		"height": 853,
		"variants": [{
			"path": "/assets/optimized/f85f27bcc21a591edfaf-640.webp",
			"width": 640,
			"height": 427
		}, {
			"path": "/assets/optimized/f85f27bcc21a591edfaf-1280.webp",
			"width": 1280,
			"height": 853
		}]
	},
	"https://cdn.pixabay.com/photo/2023/01/17/17/35/piggy-bank-7725120_1280.jpg": {
		"width": 1280,
		"height": 807,
		"variants": [{
			"path": "/assets/optimized/f066c572016fdec3d19e-640.webp",
			"width": 640,
			"height": 404
		}, {
			"path": "/assets/optimized/f066c572016fdec3d19e-1280.webp",
			"width": 1280,
			"height": 807
		}]
	},
	"https://cdn.pixabay.com/photo/2024/05/30/19/37/girl-8799169_1280.jpg": {
		"width": 1280,
		"height": 602,
		"variants": [{
			"path": "/assets/optimized/be2d772a0370c3205a68-640.webp",
			"width": 640,
			"height": 301
		}, {
			"path": "/assets/optimized/be2d772a0370c3205a68-1280.webp",
			"width": 1280,
			"height": 602
		}]
	},
	"https://cdn.pixabay.com/photo/2024/07/03/10/19/lanterns-8869560_1280.jpg": {
		"width": 1280,
		"height": 730,
		"variants": [{
			"path": "/assets/optimized/3d9ac7e43bb26da7e079-640.webp",
			"width": 640,
			"height": 365
		}, {
			"path": "/assets/optimized/3d9ac7e43bb26da7e079-1280.webp",
			"width": 1280,
			"height": 730
		}]
	},
	"https://cdn1.npcdn.net/images/1401951852pujian_logo.jpg": {
		"width": 300,
		"height": 300,
		"variants": [{
			"path": "/assets/optimized/a02cf91958fdfc11f20b-300.webp",
			"width": 300,
			"height": 300
		}]
	},
	"https://forum-zh.obsidian.md/uploads/default/original/2X/b/b2f4c49214d3fa1023a4b421beb9baecc5066667.jpeg": {
		"width": 1920,
		"height": 1030,
		"variants": [{
			"path": "/assets/optimized/bcae7b01bbdf21d30a0b-640.webp",
			"width": 640,
			"height": 343
		}, {
			"path": "/assets/optimized/bcae7b01bbdf21d30a0b-1280.webp",
			"width": 1280,
			"height": 687
		}]
	},
	"https://img.imsun.org/avatar.jpg": {
		"width": 640,
		"height": 640,
		"variants": [{
			"path": "/assets/optimized/f1677bb4bc516e53ba08-640.webp",
			"width": 640,
			"height": 640
		}]
	},
	"https://media.self.com/photos/57d88e6e46d0cb351c8c4e6c/2:1/w_1280,c_limit/vitamins-correctly_facebook.png": {
		"width": 1200,
		"height": 600,
		"variants": [{
			"path": "/assets/optimized/a1502b2b2bb072970ee0-640.webp",
			"width": 640,
			"height": 320
		}, {
			"path": "/assets/optimized/a1502b2b2bb072970ee0-1200.webp",
			"width": 1200,
			"height": 600
		}]
	},
	"https://picgocloud.com/m/2e146b87-5f8b-4a9b-adfb-d150c689ccd3.jpeg": {
		"width": 1086,
		"height": 1448,
		"variants": [{
			"path": "/assets/optimized/98ef9cf7a9990acc7d1f-640.webp",
			"width": 640,
			"height": 853
		}, {
			"path": "/assets/optimized/98ef9cf7a9990acc7d1f-1086.webp",
			"width": 1086,
			"height": 1448
		}]
	}
};
//#endregion
//#region src/lib/rehype-image-loading.mjs
function imagePreview(src) {
	const entry = Object.hasOwn(image_previews_default, src) ? image_previews_default[src] : null;
	if (!entry?.variants?.length) return null;
	return {
		src: entry.variants.at(-1).path,
		smallSrc: entry.variants[0].path,
		srcset: entry.variants.map(({ path, width }) => `${path} ${width}w`).join(", "),
		width: entry.width,
		height: entry.height
	};
}
//#endregion
//#region src/lib/ashe.ts
function hexToRgba(hex, alpha) {
	const normalized = hex.replace("#", "");
	const value = normalized.length === 3 ? normalized.split("").map((char) => char + char).join("") : normalized;
	const numberValue = Number.parseInt(value, 16);
	return `rgba(${numberValue >> 16 & 255},${numberValue >> 8 & 255},${numberValue & 255},${alpha})`;
}
function fontName(family) {
	return family.replace(/\+/g, " ");
}
function slugify(value) {
	return value.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-").replace(/^-+|-+$/g, "");
}
function entrySlug(entry) {
	return String(entry.data.slug ?? entry.id).replace(/^\/+|\/+$/g, "");
}
function categoryHref(category) {
	return `/category/${slugify(category)}/`;
}
function tagHref(tag) {
	return `/tag/${slugify(tag)}/`;
}
function authorHref(author) {
	return `/author/${slugify(author)}/`;
}
function postRouteParam(post) {
	const prefix = asheConfig.blog.postPathPrefix.trim();
	const normalizedPrefix = !prefix || prefix === "/" ? "" : prefix.replace(/^\/+|\/+$/g, "");
	const slug = entrySlug(post);
	return normalizedPrefix ? `${normalizedPrefix}/${slug}` : slug;
}
function postHref(post) {
	return `/${postRouteParam(post)}/`;
}
function commentPath(post) {
	return asheConfig.comments.pathStrategy === "slug" ? entrySlug(post) : postHref(post);
}
function albumHref(album) {
	return `/gallery/${entrySlug(album)}/`;
}
function paginationHref(basePath, page) {
	const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
	if (page <= 1) return normalizedBase;
	return `${normalizedBase}page/${page}/`;
}
function paginatePosts(posts, currentPage = 1) {
	const { enabled, perPage } = asheConfig.blog.pagination;
	const safePerPage = Math.max(1, perPage);
	if (!enabled) return {
		items: posts,
		pagination: {
			currentPage: 1,
			totalPages: 1,
			perPage: posts.length || safePerPage,
			totalItems: posts.length
		}
	};
	const totalPages = Math.max(1, Math.ceil(posts.length / safePerPage));
	const page = Math.min(Math.max(1, currentPage), totalPages);
	const start = (page - 1) * safePerPage;
	return {
		items: posts.slice(start, start + safePerPage),
		pagination: {
			currentPage: page,
			totalPages,
			perPage: safePerPage,
			totalItems: posts.length
		}
	};
}
function paginatedPageNumbers(posts) {
	return Array.from({ length: paginatePosts(posts).pagination.totalPages }, (_, index) => index + 1);
}
function extractMarkdownImages(markdown = "") {
	const images = [];
	for (const match of markdown.matchAll(/!\[([^\]]*)\]\((\S+?)(?:\s+["']([^"']*)["'])?\)/g)) images.push({
		alt: match[1] || "",
		src: match[2] || "",
		title: match[3] || ""
	});
	return images;
}
function albumCover(album) {
	return album.data.cover || extractMarkdownImages(album.body || "")[0]?.src || "";
}
function postCover(post) {
	return post.data.image || extractMarkdownImages(post.body || "")[0]?.src || "";
}
function decodeCommonEntities(value) {
	return value.replace(/&emsp;|&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;|&apos;/g, "'");
}
function stripMarkdown(value) {
	return stripHtml(decodeCommonEntities(value)).replace(/```[\s\S]*?```/g, " ").replace(/~~~[\s\S]*?~~~/g, " ").replace(/!\[[^\]]*]\([^)]+\)/g, " ").replace(/\[([^\]]+)]\([^)]+\)/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/^\s{0,3}#{1,6}\s+/gm, "").replace(/^\s{0,3}>\s?/gm, "").replace(/^\s*[-*+]\s+/gm, "").replace(/^\s*\d+[.)]\s+/gm, "").replace(/[*_~#|[\]()`]/g, "").replace(/\s+/g, " ").trim();
}
function postSummary(post) {
	return stripMarkdown(post.data.description || post.body || "");
}
function formatDate(date) {
	return new Intl.DateTimeFormat(asheConfig.site.language, {
		month: "long",
		day: "numeric",
		year: "numeric"
	}).format(date);
}
function stripHtml(value) {
	return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function excerpt(value, words = asheConfig.blog.excerptWords) {
	const text = stripMarkdown(value);
	if (/[\u3400-\u9fff]/.test(text)) {
		const maxLength = Math.max(80, words * 3);
		if (text.length <= maxLength) return text;
		return `${text.slice(0, maxLength).replace(/[，。！？、；：,\s]+$/, "")}...`;
	}
	const parts = text.split(/\s+/).filter(Boolean);
	if (parts.length <= words) return text;
	return `${parts.slice(0, words).join(" ")}...`;
}
function layoutHasLeftSidebar(layout) {
	return layout.includes("lsidebar");
}
function layoutHasRightSidebar(layout) {
	return layout.includes("rsidebar");
}
function layoutIsList(layout) {
	return layout.startsWith("list");
}
function cssUrl(value) {
	return value ? `url("${value.replace(/"/g, "\\\"")}")` : "none";
}
function buildDynamicCss() {
	const { colors, layout, site, typography, navigation, featuredLinks, responsive, darkMode } = asheConfig;
	const headerPreview = imagePreview(site.headerImage);
	const accentHover = hexToRgba(colors.accent, .8);
	const featuredLinkCount = Math.max(1, featuredLinks.items.filter((item) => item.image).length);
	const featuredLinksGutter = 20;
	const contentSidebarWidth = layout.sidebarWidth + 37;
	const hasLeft = layoutHasLeftSidebar(layout.homeLayout);
	const hasRight = layoutHasRightSidebar(layout.homeLayout);
	const mainContainerWidth = hasLeft && hasRight ? `calc(100% - ${contentSidebarWidth * 2}px)` : hasLeft || hasRight ? `calc(100% - ${contentSidebarWidth}px)` : "100%";
	const webkitMainContainerWidth = mainContainerWidth.startsWith("calc") ? mainContainerWidth.replace("calc", "-webkit-calc") : mainContainerWidth;
	const listLayoutCss = layoutIsList(layout.homeLayout) ? `
      [data-layout*="list"] .blog-grid .has-post-thumbnail .post-media {
        float: left;
        max-width: 300px;
        width: 100%;
      }

      [data-layout*="list"] .blog-grid .has-post-thumbnail .post-media img {
        width: 100%;
      }

      [data-layout*="list"] .blog-grid .has-post-thumbnail .post-content-wrap {
        width: calc(100% - 300px);
        width: -webkit-calc(100% - 300px);
        float: left;
        padding-left: 37px;
      }

      [data-layout*="list"] .blog-grid > li {
        padding-bottom: 39px;
        margin-bottom: 39px;
      }

      [data-layout*="list"] .blog-grid .post-header,
      [data-layout*="list"] .blog-grid .read-more {
        text-align: left;
      }
    ` : "";
	const dropcapsCss = asheConfig.blog.showDropcaps ? `
      .post-content > p:not(.wp-block-tag-cloud):first-of-type:first-letter {
        font-family: var(--ashe-heading-font);
        font-weight: 400;
        float: left;
        margin: 0px 12px 0 0;
        font-size: 80px;
        line-height: 65px;
        text-align: center;
      }

      .blog-post .post-content > p:not(.wp-block-tag-cloud):first-of-type:first-letter {
        color: #030303;
      }
    ` : "";
	const navCaseCss = typography.navUppercase ? `
      #main-menu li a,
      #mobile-menu li,
      .mobile-menu-btn a {
        text-transform: uppercase;
      }
    ` : "";
	const navItalicCss = typography.navItalic ? `
      #main-menu li a,
      #mobile-menu li {
        font-style: italic;
      }
    ` : "";
	const hiddenHeaderTextCss = site.showHeaderText ? "" : `
      .header-logo a:not(.logo-img),
      .site-description {
        display: none;
      }
    `;
	const responsiveCss = `
    ${responsive.featuredSlider ? "" : `
      @media screen and (max-width: 768px) {
        .featured-slider-area {
          display: none;
        }
      }
    `}
    ${responsive.featuredLinks ? "" : `
      @media screen and (max-width: 768px) {
        #featured-links {
          display: none;
        }
      }
    `}
    ${responsive.relatedPosts ? "" : `
      @media screen and (max-width: 640px) {
        .related-posts {
          display: none;
        }
      }
    `}
    ${responsive.sidebar ? "" : `
      @media screen and (max-width: 979px) {
        .sidebar-left-wrap,
        .sidebar-right-wrap {
          display: none !important;
        }
      }
    `}
  `;
	const darkModeCss = darkMode.enabled ? `
      body.ashe-dark-mode {
        background: #222222 !important;
      }

      body.ashe-dark-mode #main-nav,
      body.ashe-dark-mode #main-menu .sub-menu,
      body.ashe-dark-mode #main-nav #s {
        background-color: #111111;
      }

      body.ashe-dark-mode #main-nav a,
      body.ashe-dark-mode #main-nav i,
      body.ashe-dark-mode #main-nav #s {
        color: #ffffff;
      }

      body.ashe-dark-mode #main-nav .language-switcher-button {
        color: #ffffff;
      }

      body.ashe-dark-mode #main-nav .language-switcher-menu {
        background-color: #181818;
        border-color: ${hexToRgba("#ffffff", .12)};
        box-shadow: 0 14px 30px ${hexToRgba("#000000", .35)},
          0 2px 8px ${hexToRgba("#000000", .3)};
      }

      body.ashe-dark-mode #main-nav .language-switcher-menu a {
        background-color: #181818;
        color: #f4f4f4;
      }

      body.ashe-dark-mode #main-nav .language-switcher-menu a:hover,
      body.ashe-dark-mode #main-nav .language-switcher-menu a[aria-current="true"] {
        background-color: #242424;
        color: ${colors.accent};
      }

      body.ashe-dark-mode #main-menu .sub-menu {
        border-color: ${hexToRgba("#ffffff", .12)};
        box-shadow: 0 14px 30px ${hexToRgba("#000000", .35)},
          0 2px 8px ${hexToRgba("#000000", .3)};
      }

      body.ashe-dark-mode #main-menu .sub-menu,
      body.ashe-dark-mode #main-menu .sub-menu a,
      body.ashe-dark-mode #mobile-menu .sub-menu {
        background-color: #181818;
      }

      body.ashe-dark-mode #main-menu .sub-menu a {
        color: #f4f4f4;
        border-color: ${hexToRgba("#ffffff", .1)};
      }

      body.ashe-dark-mode #main-menu .sub-menu a:hover,
      body.ashe-dark-mode #main-menu .sub-menu li.current-menu-item > a,
      body.ashe-dark-mode #main-menu .sub-menu li.current-menu-ancestor > a {
        background-color: #242424;
        color: ${colors.accent};
      }

      body.ashe-dark-mode #mobile-menu .sub-menu a {
        color: #e8e8e8;
      }

      body.ashe-dark-mode .sidebar-alt,
      body.ashe-dark-mode #featured-links,
      body.ashe-dark-mode .main-content,
      body.ashe-dark-mode .featured-slider-area,
      body.ashe-dark-mode .page-content select,
      body.ashe-dark-mode .page-content input,
      body.ashe-dark-mode .page-content textarea {
        background-color: #222222;
      }

      body.ashe-dark-mode .page-content,
      body.ashe-dark-mode .page-content select,
      body.ashe-dark-mode .page-content input,
      body.ashe-dark-mode .page-content textarea,
      body.ashe-dark-mode .page-content .post-author a,
      body.ashe-dark-mode .page-content .ashe-widget a,
      body.ashe-dark-mode .page-content .comment-author {
        color: #c4c4c4;
      }

      body.ashe-dark-mode .page-content h1,
      body.ashe-dark-mode .page-content h2,
      body.ashe-dark-mode .page-content h3,
      body.ashe-dark-mode .page-content h4,
      body.ashe-dark-mode .page-content h5,
      body.ashe-dark-mode .page-content h6,
      body.ashe-dark-mode .page-content .post-title a,
      body.ashe-dark-mode blockquote,
      body.ashe-dark-mode .page-content .post-share a {
        color: #ffffff;
      }

      body.ashe-dark-mode .page-content .post-date,
      body.ashe-dark-mode .page-content .post-comments,
      body.ashe-dark-mode .page-content .post-author,
      body.ashe-dark-mode .page-content .comment-meta a,
      body.ashe-dark-mode .page-content .post-tags a {
        color: #9e9e9e;
      }

      body.ashe-dark-mode #featured-links h6 {
        background-color: rgba(34, 34, 34, 0.85);
        color: #c4c4c4;
      }

      body.ashe-dark-mode .main-nav-sidebar span,
      body.ashe-dark-mode .sidebar-alt-close-btn span {
        background-color: #ffffff;
      }

      body.ashe-dark-mode #page-footer,
      body.ashe-dark-mode #page-footer select,
      body.ashe-dark-mode #page-footer input,
      body.ashe-dark-mode #page-footer textarea {
        background-color: #333333;
        color: #c4c4c4;
      }

      body.ashe-dark-mode #page-footer,
      body.ashe-dark-mode #page-footer a {
        color: #c4c4c4;
      }

      body.ashe-dark-mode #page-footer h1,
      body.ashe-dark-mode #page-footer h2,
      body.ashe-dark-mode #page-footer h3,
      body.ashe-dark-mode #page-footer h4,
      body.ashe-dark-mode #page-footer h5,
      body.ashe-dark-mode #page-footer h6 {
        color: #f2f2f2;
      }

      body.ashe-dark-mode .page-content .post-footer,
      body.ashe-dark-mode [data-layout*="list"] .blog-grid > li,
      body.ashe-dark-mode .page-content .author-description,
      body.ashe-dark-mode .page-content .related-posts,
      body.ashe-dark-mode .page-content .entry-comments,
      body.ashe-dark-mode .page-content .ashe-widget li,
      body.ashe-dark-mode .page-content input,
      body.ashe-dark-mode .page-content textarea,
      body.ashe-dark-mode .widget-title h2:before,
      body.ashe-dark-mode .widget-title h2:after,
      body.ashe-dark-mode .post-tags a,
      body.ashe-dark-mode table tr,
      body.ashe-dark-mode table th,
      body.ashe-dark-mode table td,
      body.ashe-dark-mode pre,
      body.ashe-dark-mode .category-description,
      body.ashe-dark-mode #page-footer a,
      body.ashe-dark-mode #page-footer .ashe-widget li,
      body.ashe-dark-mode #page-footer .widget-title h2:before,
      body.ashe-dark-mode #page-footer .widget-title h2:after,
      body.ashe-dark-mode .footer-widgets {
        border-color: #6d6d6d;
      }
    ` : "";
	return `
    :root {
      --ashe-accent: ${colors.accent};
      --ashe-accent-hover: ${accentHover};
      --ashe-accent-soft: ${hexToRgba(colors.accent, .12)};
      --ashe-accent-soft-light: ${hexToRgba(colors.accent, .1)};
      --ashe-accent-soft-medium: ${hexToRgba(colors.accent, .16)};
      --ashe-accent-soft-strong: ${hexToRgba(colors.accent, .18)};
      --ashe-accent-border: ${hexToRgba(colors.accent, .22)};
      --ashe-accent-border-strong: ${hexToRgba(colors.accent, .4)};
      --ashe-accent-border-heavy: ${hexToRgba(colors.accent, .45)};
      --ashe-accent-shadow: ${hexToRgba(colors.accent, .12)};
      --ashe-accent-timeline: ${hexToRgba(colors.accent, .13)};
      --ashe-accent-line: ${hexToRgba(colors.accent, .34)};
      --ashe-accent-line-strong: ${hexToRgba(colors.accent, .4)};
      --ashe-accent-dark-line: ${hexToRgba(colors.accent, .28)};
      --ashe-body-font: "${fontName(typography.bodyFamily)}";
      --ashe-heading-font: "${fontName(typography.headingFamily)}";
      --ashe-comment-textarea-image: ${cssUrl(asheConfig.assets.commentTextareaImage)};
      --ashe-gallery-placeholder-image: ${cssUrl(asheConfig.assets.galleryPlaceholderImage)};
    }

    body {
      background-color: #ffffff;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }

    .header-logo a,
    .site-description {
      color: ${site.headerTextColor === "blank" ? "#111111" : site.headerTextColor};
    }

    .entry-header {
      height: ${site.headerHeight}px;
      background-color: ${colors.headerBackground};
      background-image: url(${JSON.stringify(headerPreview?.src ?? site.headerImage)});
      background-size: ${site.headerBackgroundSize};
      background-position: ${site.headerBackgroundPosition};
    }

    @media screen and (max-width: 1280px) {
      .entry-header {
        height: ${Math.round(site.headerHeight * .86)}px;
      }
    }

    @media screen and (max-width: 1080px) {
      .entry-header {
        height: ${Math.round(site.headerHeight * .7)}px;
      }
    }

    @media screen and (max-width: 880px) {
      .entry-header {
        height: ${Math.round(site.headerHeight * .58)}px;
      }
    }

    @media screen and (max-width: 750px) {
      .entry-header {
        height: ${Math.round(site.headerHeight * .5)}px;
      }
    }

    @media screen and (max-width: 690px) {
      .entry-header {
        ${headerPreview ? `background-image: url(${JSON.stringify(headerPreview.smallSrc)});` : ""}
        height: ${Math.round(site.headerHeight * .42)}px;
      }
    }

    @media screen and (max-width: 550px) {
      .entry-header {
        height: auto;
        padding: ${Math.round(site.headerHeight * .1)}px 0;
      }
    }

    #main-nav {
      background-color: #ffffff;
      box-shadow: 0px 1px 5px ${hexToRgba("#000000", .1)};
      text-align: ${navigation.align};
    }

    #featured-links h6 {
      background-color: ${hexToRgba("#ffffff", .85)};
      color: #000000;
    }

    #main-nav a,
    #main-nav i,
    #main-nav #s {
      color: #000000;
    }

    #main-nav .language-switcher-button {
      color: #000000;
    }

    #main-nav .language-switcher-menu {
      background-color: #ffffff;
      border-color: ${hexToRgba("#000000", .08)};
      box-shadow: 0 14px 30px ${hexToRgba("#000000", .12)},
        0 2px 8px ${hexToRgba("#000000", .08)};
    }

    #main-nav .language-switcher-menu a {
      background-color: #ffffff;
      color: #000000;
    }

    #main-nav .language-switcher-menu a:hover,
    #main-nav .language-switcher-menu a[aria-current="true"] {
      background-color: #f8f8f8;
      color: ${colors.accent};
    }

    .main-nav-sidebar span,
    .sidebar-alt-close-btn span {
      background-color: #000000;
    }

    #main-nav a:hover,
    #main-nav i:hover,
    #main-nav li.current-menu-item > a,
    #main-nav li.current-menu-ancestor > a,
    #main-nav .sub-menu li.current-menu-item > a,
    #main-nav .sub-menu li.current-menu-ancestor > a,
    .main-nav-sidebar:hover span {
      color: ${colors.accent};
    }

    .main-nav-sidebar:hover span {
      background-color: ${colors.accent};
    }

    #main-menu .sub-menu,
    #main-menu .sub-menu a {
      background-color: #ffffff;
      border-color: ${hexToRgba("#000000", .05)};
    }

    #main-nav #s {
      background-color: #ffffff;
    }

    .sidebar-alt,
    #featured-links,
    .main-content,
    .featured-slider-area,
    .page-content select,
    .page-content input,
    .page-content textarea {
      background-color: ${colors.contentBackground};
    }

    .page-content,
    .page-content select,
    .page-content input,
    .page-content textarea,
    .page-content .post-author a,
    .page-content .ashe-widget a,
    .page-content .comment-author {
      color: #464646;
    }

    .page-content h1,
    .page-content h2,
    .page-content h3,
    .page-content h4,
    .page-content h5,
    .page-content h6,
    .page-content .post-title a,
    .page-content .author-description h4 a,
    .page-content .related-posts h4 a,
    .page-content .blog-pagination .previous-page a,
    .page-content .blog-pagination .next-page a,
    blockquote,
    .page-content .post-share a {
      color: #030303;
    }

    .page-content .post-title a:hover {
      color: ${hexToRgba("#030303", .75)};
    }

    .page-content .post-date,
    .page-content .post-comments,
    .page-content .post-author,
    .page-content [data-layout*="list"] .post-author a,
    .page-content .related-post-date,
    .page-content .comment-meta a,
    .page-content .author-share a,
    .page-content .post-tags a,
    .page-content .tagcloud a,
    .widget_categories li,
    .widget_archive li {
      color: #a1a1a1;
    }

    a,
    .post-categories,
    .page-content .ashe-widget.widget_text a {
      color: ${colors.accent};
    }

    a:not(.header-logo-a):hover {
      color: ${accentHover};
    }

    blockquote {
      border-color: ${colors.accent};
    }

    ::selection {
      color: #ffffff;
      background: ${colors.accent};
    }

    ::-moz-selection {
      color: #ffffff;
      background: ${colors.accent};
    }

    .page-content .post-footer,
    [data-layout*="list"] .blog-grid > li,
    .page-content .author-description,
    .page-content .related-posts,
    .page-content .entry-comments,
    .page-content .ashe-widget li,
    .page-content #wp-calendar,
    .page-content #wp-calendar caption,
    .page-content #wp-calendar tbody td,
    .page-content .widget_nav_menu li a,
    .page-content .tagcloud a,
    .page-content select,
    .page-content input,
    .page-content textarea,
    .widget-title h2:before,
    .widget-title h2:after,
    .post-tags a,
    .gallery-caption,
    .wp-caption-text,
    table tr,
    table th,
    table td,
    pre,
    .category-description {
      border-color: #e8e8e8;
    }

    hr {
      background-color: #e8e8e8;
    }

    .widget_search i,
    .widget_search #searchsubmit,
    .wp-block-search button,
    .single-navigation i,
    .page-content .submit,
    .page-content .blog-pagination.numeric a,
    .page-content .blog-pagination.load-more a,
    .page-content .post-password-form input[type="submit"],
    .page-content .wpcf7 [type="submit"] {
      color: #ffffff;
      background-color: #333333;
    }

    .single-navigation i:hover,
    .page-content .submit:hover,
    .page-content .blog-pagination.numeric a:hover,
    .page-content .blog-pagination.numeric span,
    .page-content .blog-pagination.load-more a:hover,
    .page-content .post-password-form input[type="submit"]:hover,
    .page-content .wpcf7 [type="submit"]:hover {
      color: #ffffff;
      background-color: ${colors.accent};
    }

    .image-overlay,
    #infscr-loading,
    .page-content h4.image-overlay {
      color: #ffffff;
      background-color: ${hexToRgba("#494949", .3)};
    }

    .image-overlay a,
    .post-slider .prev-arrow,
    .post-slider .next-arrow,
    .page-content .image-overlay a,
    #featured-slider .slick-arrow,
    #featured-slider .slider-dots {
      color: #ffffff;
    }

    #featured-slider .slick-active {
      background: #ffffff;
    }

    #page-footer,
    #page-footer select,
    #page-footer input,
    #page-footer textarea {
      background-color: ${colors.footerBackground};
      color: #333333;
    }

    #page-footer,
    #page-footer a,
    #page-footer select,
    #page-footer input,
    #page-footer textarea {
      color: #333333;
    }

    #page-footer h1,
    #page-footer h2,
    #page-footer h3,
    #page-footer h4,
    #page-footer h5,
    #page-footer h6 {
      color: #111111;
    }

    #page-footer a:hover {
      color: ${colors.accent};
    }

    #page-footer a,
    #page-footer .ashe-widget li,
    #page-footer #wp-calendar,
    #page-footer #wp-calendar caption,
    #page-footer #wp-calendar tbody td,
    #page-footer .widget_nav_menu li a,
    #page-footer select,
    #page-footer input,
    #page-footer textarea,
    #page-footer .widget-title h2:before,
    #page-footer .widget-title h2:after,
    .footer-widgets {
      border-color: #e0dbdb;
    }

    #page-footer hr {
      background-color: #e0dbdb;
    }

    .boxed-wrapper {
      max-width: ${layout.boxedMaxWidth}px;
    }

    .sidebar-alt {
      max-width: ${layout.sidebarWidth + 70}px;
      left: -${layout.sidebarWidth + 70}px;
      padding: 85px 35px 0px;
    }

    .sidebar-left,
    .sidebar-right {
      width: ${contentSidebarWidth}px;
    }

    .main-container {
      width: ${mainContainerWidth};
      width: ${webkitMainContainerWidth};
    }

    .main-content:not(:has(> :is(.sidebar-left-wrap, .sidebar-right-wrap))) > .main-container {
      float: none;
      width: 100%;
      max-width: 48rem;
      margin-inline: auto;
    }

    #main-nav > div,
    #featured-links,
    .main-content,
    .page-footer-inner,
    .featured-slider-area.boxed-wrapper {
      padding-left: 40px;
      padding-right: 40px;
    }

    .logo-img {
      max-width: 500px;
    }

    .mini-logo a {
      max-width: ${navigation.miniLogo.width}px;
    }

    ${navigation.align === "center" ? `
      .main-nav-sidebar {
        position: absolute;
        top: 0px;
        left: 40px;
        z-index: 1;
      }

      .main-nav-icons {
        position: absolute;
        top: 0px;
        right: 40px;
        z-index: 2;
      }

      .mini-logo {
        position: absolute;
        left: auto;
        top: 0;
      }

      .main-nav-sidebar ~ .mini-logo {
        margin-left: 30px;
      }
    ` : `
      .main-nav-sidebar,
      .mini-logo {
        float: left;
        margin-right: 15px;
      }

      .main-nav-icons {
        float: right;
        margin-left: 15px;
      }
    `}

    #featured-links .featured-link {
      margin-right: ${featuredLinksGutter}px;
      width: calc((100% - ${(featuredLinkCount - 1) * featuredLinksGutter}px) / ${featuredLinkCount} - 1px);
      width: -webkit-calc((100% - ${(featuredLinkCount - 1) * featuredLinksGutter}px) / ${featuredLinkCount} - 1px);
    }

    #featured-links .featured-link:last-of-type {
      margin-right: 0;
    }

    .blog-grid > li {
      width: 100%;
      margin-bottom: 30px;
    }

    ${hasLeft ? `
      .sidebar-left {
        padding-right: 37px;
      }
    ` : ""}

    ${hasRight ? `
      .sidebar-right {
        padding-left: 37px;
      }
    ` : ""}

    .footer-widgets > .ashe-widget {
      width: 30%;
      margin-right: 5%;
    }

    .footer-widgets > .ashe-widget:nth-child(3n+3) {
      margin-right: 0;
    }

    .footer-widgets > .ashe-widget:nth-child(3n+4) {
      clear: both;
    }

    .copyright-info {
      float: right;
    }

    .footer-socials {
      float: left;
    }

    .header-logo a {
      font-family: "${fontName(typography.logoFamily)}";
    }

    #main-menu li a,
    #mobile-menu li,
    .mobile-menu-btn a {
      font-family: "${fontName(typography.navFamily)}";
    }

    ${listLayoutCss}
    ${dropcapsCss}
    ${navCaseCss}
    ${navItalicCss}
    ${hiddenHeaderTextCss}
    ${responsiveCss}
    ${darkModeCss}
  `;
}
//#endregion
//#region node_modules/astro/dist/assets/runtime.js
function createSvgComponent({ meta, attributes, children, styles }) {
	const hasStyles = styles.length > 0;
	const Component = createComponent({
		async factory(result, props) {
			const normalizedProps = normalizeProps(attributes, props);
			if (hasStyles && result.cspDestination) for (const style of styles) {
				const hash = await generateCspDigest(style, result.cspAlgorithm);
				result._metadata.extraStyleHashes.push(hash);
			}
			return renderTemplate`<svg${spreadAttributes(normalizedProps)}>${unescapeHTML(children)}</svg>`;
		},
		propagation: hasStyles ? "self" : "none"
	});
	Object.defineProperty(Component, "toJSON", {
		value: () => meta,
		enumerable: false
	});
	return Object.assign(Component, meta);
}
var ATTRS_TO_DROP = [
	"xmlns",
	"xmlns:xlink",
	"version"
];
var DEFAULT_ATTRS = {};
function dropAttributes(attributes) {
	for (const attr of ATTRS_TO_DROP) delete attributes[attr];
	return attributes;
}
function normalizeProps(attributes, props) {
	return dropAttributes({
		...DEFAULT_ATTRS,
		...attributes,
		...props
	});
}
var CONTENT_IMAGE_FLAG = "astroContentImageFlag";
var IMAGE_IMPORT_PREFIX = "__ASTRO_IMAGE_";
//#endregion
//#region node_modules/astro/dist/assets/utils/resolveImports.js
function imageSrcToImportId(imageSrc, filePath) {
	imageSrc = removeBase(imageSrc, IMAGE_IMPORT_PREFIX);
	if (isRemotePath(imageSrc)) return;
	const ext = imageSrc.split(".").at(-1)?.toLowerCase();
	if (!ext || !VALID_INPUT_FORMATS.includes(ext)) return;
	const params = new URLSearchParams(CONTENT_IMAGE_FLAG);
	if (filePath) params.set("importer", filePath);
	return `${imageSrc}?${params.toString()}`;
}
//#endregion
//#region node_modules/astro/dist/content/data-store.js
var ImmutableDataStore = class ImmutableDataStore {
	_collections = /* @__PURE__ */ new Map();
	constructor() {
		this._collections = /* @__PURE__ */ new Map();
	}
	get(collectionName, key) {
		return this._collections.get(collectionName)?.get(String(key));
	}
	entries(collectionName) {
		return [...(this._collections.get(collectionName) ?? /* @__PURE__ */ new Map()).entries()];
	}
	values(collectionName) {
		return [...(this._collections.get(collectionName) ?? /* @__PURE__ */ new Map()).values()];
	}
	keys(collectionName) {
		return [...(this._collections.get(collectionName) ?? /* @__PURE__ */ new Map()).keys()];
	}
	has(collectionName, key) {
		const collection = this._collections.get(collectionName);
		if (collection) return collection.has(String(key));
		return false;
	}
	hasCollection(collectionName) {
		return this._collections.has(collectionName);
	}
	collections() {
		return this._collections;
	}
	/**
	* Attempts to load a DataStore from the virtual module.
	* This only works in Vite.
	*/
	static async fromModule() {
		try {
			const data = await import("./_astro_data-layer-content_Dpe36CyY.mjs");
			if (data.default instanceof Map) return ImmutableDataStore.fromMap(data.default);
			const map = devalue.unflatten(data.default);
			return ImmutableDataStore.fromMap(map);
		} catch {}
		return new ImmutableDataStore();
	}
	static async fromMap(data) {
		const store = new ImmutableDataStore();
		store._collections = data;
		return store;
	}
};
function dataStoreSingleton() {
	let instance = void 0;
	return {
		get: async () => {
			if (!instance) instance = ImmutableDataStore.fromModule();
			return instance;
		},
		set: (store) => {
			instance = store;
		}
	};
}
var globalDataStore = dataStoreSingleton();
//#endregion
//#region node_modules/astro/dist/content/loaders/errors.js
function formatZodError(error) {
	return error.issues.map((issue) => `  **${issue.path.join(".")}**: ${issue.message}`);
}
var LiveCollectionError = class LiveCollectionError extends Error {
	collection;
	message;
	cause;
	constructor(collection, message, cause) {
		super(message);
		this.collection = collection;
		this.message = message;
		this.cause = cause;
		this.name = "LiveCollectionError";
		if (cause?.stack) this.stack = cause.stack;
	}
	static is(error) {
		return error instanceof LiveCollectionError;
	}
};
var LiveEntryNotFoundError = class extends LiveCollectionError {
	constructor(collection, entryFilter) {
		super(collection, `Entry ${collection} \u2192 ${typeof entryFilter === "string" ? entryFilter : JSON.stringify(entryFilter)} was not found.`);
		this.name = "LiveEntryNotFoundError";
	}
	static is(error) {
		return error?.name === "LiveEntryNotFoundError";
	}
};
var LiveCollectionValidationError = class extends LiveCollectionError {
	constructor(collection, entryId, error) {
		super(collection, [
			`**${collection} \u2192 ${entryId}** data does not match the collection schema.
`,
			...formatZodError(error),
			""
		].join("\n"));
		this.name = "LiveCollectionValidationError";
	}
	static is(error) {
		return error?.name === "LiveCollectionValidationError";
	}
};
var LiveCollectionCacheHintError = class extends LiveCollectionError {
	constructor(collection, entryId, error) {
		super(collection, [
			`**${String(collection)}${entryId ? ` \u2192 ${String(entryId)}` : ""}** returned an invalid cache hint.
`,
			...formatZodError(error),
			""
		].join("\n"));
		this.name = "LiveCollectionCacheHintError";
	}
	static is(error) {
		return error?.name === "LiveCollectionCacheHintError";
	}
};
//#endregion
//#region node_modules/astro/dist/content/runtime.js
var cacheHintSchema = z.object({
	tags: z.array(z.string()).optional(),
	lastModified: z.date().optional()
});
async function parseLiveEntry(entry, schema, collection) {
	try {
		const parsed = await z.safeParseAsync(schema, entry.data);
		if (!parsed.success) return { error: new LiveCollectionValidationError(collection, entry.id, parsed.error) };
		if (entry.cacheHint) {
			const cacheHint = cacheHintSchema.safeParse(entry.cacheHint);
			if (!cacheHint.success) return { error: new LiveCollectionCacheHintError(collection, entry.id, cacheHint.error) };
			entry.cacheHint = cacheHint.data;
		}
		return { entry: {
			...entry,
			data: parsed.data
		} };
	} catch (error) {
		return { error: new LiveCollectionError(collection, `Unexpected error parsing entry ${entry.id} in collection ${collection}`, error) };
	}
}
function createGetCollection({ liveCollections }) {
	return async function getCollection(collection, filter) {
		if (collection in liveCollections) throw new AstroError({
			...UnknownContentCollectionError,
			message: `Collection "${collection}" is a live collection. Use getLiveCollection() instead of getCollection().`
		});
		const hasFilter = typeof filter === "function";
		const store = await globalDataStore.get();
		if (store.hasCollection(collection)) {
			const { default: imageAssetMap } = await import("./content-assets_DXqEyLLP.mjs");
			const result = [];
			for (const rawEntry of store.values(collection)) {
				const data = updateImageReferencesInData(rawEntry.data, rawEntry.filePath, imageAssetMap);
				let entry = {
					...rawEntry,
					data,
					collection
				};
				if (hasFilter && !filter(entry)) continue;
				result.push(entry);
			}
			return result;
		} else {
			console.warn(`The collection ${JSON.stringify(collection)} does not exist or is empty. Please check your content config file for errors.`);
			return [];
		}
	};
}
function createGetEntry({ liveCollections }) {
	return async function getEntry(collectionOrLookupObject, lookup) {
		let collection, lookupId;
		if (typeof collectionOrLookupObject === "string") {
			collection = collectionOrLookupObject;
			if (!lookup) throw new AstroError({
				...UnknownContentCollectionError,
				message: "`getEntry()` requires an entry identifier as the second argument."
			});
			lookupId = lookup;
		} else {
			collection = collectionOrLookupObject.collection;
			lookupId = "id" in collectionOrLookupObject ? collectionOrLookupObject.id : collectionOrLookupObject.slug;
		}
		if (collection in liveCollections) throw new AstroError({
			...UnknownContentCollectionError,
			message: `Collection "${collection}" is a live collection. Use getLiveEntry() instead of getEntry().`
		});
		if (typeof lookupId === "object") throw new AstroError({
			...UnknownContentCollectionError,
			message: `The entry identifier must be a string. Received object.`
		});
		const store = await globalDataStore.get();
		if (store.hasCollection(collection)) {
			const entry = store.get(collection, lookupId);
			if (!entry) {
				console.warn(`Entry ${collection} → ${lookupId} was not found.`);
				return;
			}
			const { default: imageAssetMap } = await import("./content-assets_DXqEyLLP.mjs");
			const data = updateImageReferencesInData(entry.data, entry.filePath, imageAssetMap);
			const result = {
				...entry,
				data,
				collection
			};
			warnForPropertyAccess(result.data, "slug", `[content] Attempted to access deprecated property on "${collection}" entry.
The "slug" property is no longer automatically added to entries. Please use the "id" property instead.`);
			warnForPropertyAccess(result, "render", `[content] Invalid attempt to access "render()" method on "${collection}" entry.
To render an entry, use "render(entry)" from "astro:content".`);
			return result;
		}
	};
}
function warnForPropertyAccess(entry, prop, message) {
	if (!(prop in entry)) {
		let _value = void 0;
		Object.defineProperty(entry, prop, {
			get() {
				if (_value === void 0) console.error(message);
				return _value;
			},
			set(v) {
				_value = v;
			},
			enumerable: false
		});
	}
}
function createGetLiveCollection({ liveCollections }) {
	return async function getLiveCollection(collection, filter) {
		if (!(collection in liveCollections)) return { error: new LiveCollectionError(collection, `Collection "${collection}" is not a live collection. Use getCollection() instead of getLiveCollection() to load regular content collections.`) };
		try {
			const context = {
				filter,
				collection
			};
			const response = await liveCollections[collection].loader?.loadCollection?.(context);
			if (response && "error" in response) return { error: response.error };
			const { schema } = liveCollections[collection];
			let processedEntries = response.entries;
			if (schema) {
				const entryResults = await Promise.all(response.entries.map((entry) => parseLiveEntry(entry, schema, collection)));
				for (const result of entryResults) if (result.error) return { error: result.error };
				processedEntries = entryResults.map((result) => result.entry);
			}
			let cacheHint = response.cacheHint;
			if (cacheHint) {
				const cacheHintResult = cacheHintSchema.safeParse(cacheHint);
				if (!cacheHintResult.success) return { error: new LiveCollectionCacheHintError(collection, void 0, cacheHintResult.error) };
				cacheHint = cacheHintResult.data;
			}
			if (processedEntries.length > 0) {
				const entryTags = /* @__PURE__ */ new Set();
				let latestModified;
				for (const entry of processedEntries) if (entry.cacheHint) {
					if (entry.cacheHint.tags) entry.cacheHint.tags.forEach((tag) => entryTags.add(tag));
					if (entry.cacheHint.lastModified instanceof Date) {
						if (latestModified === void 0 || entry.cacheHint.lastModified > latestModified) latestModified = entry.cacheHint.lastModified;
					}
				}
				if (entryTags.size > 0 || latestModified || cacheHint) {
					const mergedCacheHint = {};
					if (cacheHint?.tags || entryTags.size > 0) mergedCacheHint.tags = [.../* @__PURE__ */ new Set([...cacheHint?.tags || [], ...entryTags])];
					if (cacheHint?.lastModified && latestModified) mergedCacheHint.lastModified = cacheHint.lastModified > latestModified ? cacheHint.lastModified : latestModified;
					else if (cacheHint?.lastModified || latestModified) mergedCacheHint.lastModified = cacheHint?.lastModified ?? latestModified;
					cacheHint = mergedCacheHint;
				}
			}
			return {
				entries: processedEntries,
				cacheHint
			};
		} catch (error) {
			return { error: new LiveCollectionError(collection, `Unexpected error loading collection ${collection}${error instanceof Error ? `: ${error.message}` : ""}`, error) };
		}
	};
}
function createGetLiveEntry({ liveCollections }) {
	return async function getLiveEntry(collection, lookup) {
		if (!(collection in liveCollections)) return { error: new LiveCollectionError(collection, `Collection "${collection}" is not a live collection. Use getCollection() instead of getLiveEntry() to load regular content collections.`) };
		try {
			const lookupObject = {
				filter: typeof lookup === "string" ? { id: lookup } : lookup,
				collection
			};
			let entry = await liveCollections[collection].loader?.loadEntry?.(lookupObject);
			if (entry && "error" in entry) return { error: entry.error };
			if (!entry) return { error: new LiveEntryNotFoundError(collection, lookup) };
			const { schema } = liveCollections[collection];
			if (schema) {
				const result = await parseLiveEntry(entry, schema, collection);
				if (result.error) return { error: result.error };
				entry = result.entry;
			}
			return {
				entry,
				cacheHint: entry.cacheHint
			};
		} catch (error) {
			return { error: new LiveCollectionError(collection, `Unexpected error loading entry ${collection} → ${typeof lookup === "string" ? lookup : JSON.stringify(lookup)}`, error) };
		}
	};
}
var CONTENT_LAYER_IMAGE_REGEX = /__ASTRO_IMAGE_="([^"]+)"/g;
async function updateImageReferencesInBody(html, fileName) {
	const { default: imageAssetMap } = await import("./content-assets_DXqEyLLP.mjs");
	const imageObjects = /* @__PURE__ */ new Map();
	const { getImage } = await import("./_virtual_astro_get-image_Jt2_fAn6.mjs");
	for (const [_full, imagePath] of html.matchAll(CONTENT_LAYER_IMAGE_REGEX)) try {
		const decodedImagePath = JSON.parse(imagePath.replace(/&(?:#x22|quot);/g, "\"").replace(/&(?:#x27|apos);/g, "'"));
		let image;
		if (URL.canParse(decodedImagePath.src)) image = await getImage(decodedImagePath);
		else {
			const id = imageSrcToImportId(decodedImagePath.src, fileName);
			const imported = imageAssetMap.get(id);
			if (!id || imageObjects.has(id) || !imported) continue;
			image = await getImage({
				...decodedImagePath,
				src: imported
			});
		}
		imageObjects.set(imagePath, image);
	} catch {
		throw new Error(`Failed to parse image reference: ${imagePath}`);
	}
	return html.replaceAll(CONTENT_LAYER_IMAGE_REGEX, (full, imagePath) => {
		const image = imageObjects.get(imagePath);
		if (!image) return full;
		const { index, ...attributes } = image.attributes;
		return Object.entries({
			...attributes,
			src: image.src,
			srcset: image.srcSet.attribute
		}).filter(([, value]) => value != null).map(([key, value]) => value === "" ? `${key}=""` : `${key}="${escape(String(value))}"`).join(" ");
	});
}
function updateImageReferencesInData(data, fileName, imageAssetMap) {
	const copy = structuredClone(data);
	new Traverse(copy).forEach(function(ctx, val) {
		if (typeof val === "string" && val.startsWith("__ASTRO_IMAGE_")) {
			const src = val.replace(IMAGE_IMPORT_PREFIX, "");
			const id = imageSrcToImportId(src, fileName);
			if (!id) {
				ctx.update(src);
				return;
			}
			const imported = imageAssetMap?.get(id);
			if (imported) if (imported.__svgData) {
				const { __svgData: svgData, ...meta } = imported;
				ctx.update(createSvgComponent({
					meta,
					...svgData
				}));
			} else ctx.update(imported);
			else ctx.update(src);
		}
	});
	return copy;
}
async function renderEntry(entry) {
	if (!entry) throw new AstroError(RenderUndefinedEntryError);
	if (entry.deferredRender) try {
		const { default: contentModules } = await import("./content-modules_I7QRxwaA.mjs");
		const renderEntryImport = contentModules.get(entry.filePath);
		return render({
			collection: "",
			id: entry.id,
			renderEntryImport
		});
	} catch (e) {
		console.error(e);
	}
	const html = entry?.rendered?.metadata?.imagePaths?.length && entry.filePath ? await updateImageReferencesInBody(entry.rendered.html, entry.filePath) : entry?.rendered?.html;
	return {
		Content: createComponent(() => renderTemplate`${unescapeHTML(html)}`),
		headings: entry?.rendered?.metadata?.headings ?? [],
		remarkPluginFrontmatter: entry?.rendered?.metadata?.frontmatter ?? {}
	};
}
async function render({ collection, id, renderEntryImport }) {
	const UnexpectedRenderError = new AstroError({
		...UnknownContentCollectionError,
		message: `Unexpected error while rendering ${String(collection)} → ${String(id)}.`
	});
	if (typeof renderEntryImport !== "function") throw UnexpectedRenderError;
	const baseMod = await renderEntryImport();
	if (baseMod == null || typeof baseMod !== "object") throw UnexpectedRenderError;
	const { default: defaultMod } = baseMod;
	if (isPropagatedAssetsModule(defaultMod)) {
		const { collectedStyles, collectedLinks, collectedScripts, getMod } = defaultMod;
		if (typeof getMod !== "function") throw UnexpectedRenderError;
		const propagationMod = await getMod();
		if (propagationMod == null || typeof propagationMod !== "object") throw UnexpectedRenderError;
		return {
			Content: createComponent({
				factory(result, baseProps, slots) {
					let styles = "", links = "", scripts = "";
					if (Array.isArray(collectedStyles)) styles = collectedStyles.map((style) => {
						return renderUniqueStylesheet(result, {
							type: "inline",
							content: style
						});
					}).join("");
					if (Array.isArray(collectedLinks)) links = collectedLinks.map((link) => {
						return renderUniqueStylesheet(result, {
							type: "external",
							src: isRemotePath(link) ? link : prependForwardSlash(link)
						});
					}).join("");
					if (Array.isArray(collectedScripts)) scripts = collectedScripts.map((script) => renderScriptElement(script)).join("");
					let props = baseProps;
					if (id.endsWith("mdx")) props = {
						components: propagationMod.components ?? {},
						...baseProps
					};
					return createHeadAndContent(unescapeHTML(styles + links + scripts), renderTemplate`${renderComponent(result, "Content", propagationMod.Content, props, slots)}`);
				},
				propagation: "self"
			}),
			headings: propagationMod.getHeadings?.() ?? [],
			remarkPluginFrontmatter: propagationMod.frontmatter ?? {}
		};
	} else if (baseMod.Content && typeof baseMod.Content === "function") return {
		Content: baseMod.Content,
		headings: baseMod.getHeadings?.() ?? [],
		remarkPluginFrontmatter: baseMod.frontmatter ?? {}
	};
	else throw UnexpectedRenderError;
}
function isPropagatedAssetsModule(module) {
	return typeof module === "object" && module != null && "__astroPropagation" in module;
}
//#endregion
//#region \0astro:content
var liveCollections = {};
var getCollection = createGetCollection({ liveCollections });
var getEntry = createGetEntry({ liveCollections });
createGetLiveCollection({ liveCollections });
createGetLiveEntry({ liveCollections });
//#endregion
//#region src/lib/content.ts
async function getPublishedPosts() {
	return (await getCollection("posts", ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
async function getPublishedAlbums() {
	return (await getCollection("album", ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
async function getPublishedPages() {
	return (await getCollection("pages", ({ data }) => !data.draft)).sort((a, b) => a.data.title.localeCompare(b.data.title, "zh-CN"));
}
async function getPageBySlug(slug) {
	return getEntry("pages", slug);
}
async function getPageByPermalink(permalink) {
	const pages = await getPublishedPages();
	const normalized = permalink.replace(/\/+$/, "") || "/";
	return pages.find((page) => (page.data.permalink.replace(/\/+$/, "") || "/") === normalized);
}
function getAllCategories(posts) {
	return [...new Set(posts.flatMap((post) => post.data.categories))].sort((a, b) => a.localeCompare(b));
}
function getAllTags(posts) {
	return [...new Set(posts.flatMap((post) => post.data.tags))].sort((a, b) => a.localeCompare(b));
}
function getAllAuthors(posts) {
	return [...new Set(posts.map((post) => post.data.author))].sort((a, b) => a.localeCompare(b));
}
function findBySlug(values, slug) {
	return values.find((value) => slugify(value) === slug);
}
function relatedPosts(posts, post, limit = 3) {
	const categories = new Set(post.data.categories);
	const tags = new Set(post.data.tags);
	return posts.filter((entry) => entry.id !== post.id).map((entry) => ({
		entry,
		score: entry.data.categories.filter((category) => categories.has(category)).length * 2 + entry.data.tags.filter((tag) => tags.has(tag)).length
	})).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score || b.entry.data.date.valueOf() - a.entry.data.date.valueOf()).slice(0, limit).map(({ entry }) => entry);
}
//#endregion
export { postRouteParam as A, VALID_SUPPORTED_FORMATS as B, layoutHasRightSidebar as C, paginationHref as D, paginatedPageNumbers as E, tagHref as F, imagePreview as I, asheConfig as L, slugify as M, stripHtml as N, postCover as O, stripMarkdown as P, DEFAULT_HASH_PROPS as R, layoutHasLeftSidebar as S, paginatePosts as T, __exportAll as V, commentPath as _, getPageByPermalink as a, extractMarkdownImages as b, getPublishedPages as c, renderEntry as d, albumCover as f, categoryHref as g, buildDynamicCss as h, getAllTags as i, postSummary as j, postHref as k, getPublishedPosts as l, authorHref as m, getAllAuthors as n, getPageBySlug as o, albumHref as p, getAllCategories as r, getPublishedAlbums as s, findBySlug as t, relatedPosts as u, entrySlug as v, layoutIsList as w, formatDate as x, excerpt as y, DEFAULT_OUTPUT_FORMAT as z };
