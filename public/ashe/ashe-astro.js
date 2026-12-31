(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function initNewTabLinks() {
    var root = document.getElementById("page-wrap");
    if (!root) return;
    var siteHost = root.dataset.siteHost;

    function updateLink(link) {
      if (link.matches("[download], [data-lightbox], [data-same-tab]")) return;
      var href = link.getAttribute("href").trim();
      if (!href) return;

      var url;
      try { url = new URL(href, document.baseURI); } catch (_) { return; }
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      if (href.startsWith("#") || url.origin === location.origin || url.hostname === siteHost) {
        link.removeAttribute("target");
        return;
      }

      link.target = "_blank";
      link.relList.remove("opener");
      link.relList.add("noopener");
    }

    function updateLinks(node) {
      if (node.nodeType !== 1) return;
      if (node.matches("a[href]")) updateLink(node);
      node.querySelectorAll("a[href]").forEach(updateLink);
    }

    updateLinks(root);
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === "attributes") {
          if (record.target.matches("a[href]")) updateLink(record.target);
        } else {
          record.addedNodes.forEach(updateLinks);
        }
      });
    }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  }

  function setDisplay(element, value) {
    if (element) {
      element.style.display = value;
    }
  }

  var DEFAULT_LANGUAGE = "zh-CN";
  var TRANSLATIONS = {
    "zh-CN": {
      "nav.home": "首页",
      "nav.features": "专题",
      "nav.lifestyle": "生活方式",
      "nav.travel": "旅行",
      "nav.food": "美食",
      "nav.categories": "分类",
      "nav.links": "链接",
      "nav.friendLinks": "好友",
      "nav.friends": "友邻动态",
      "nav.friendsFeed": "友邻",
      "nav.gallery": "相册",
      "nav.archives": "旧文",
      "nav.memos": "片刻",
      "nav.about": "关于",
      "nav.tech": "技术",
      "rss.label": "RSS 订阅",
      "language.label": "切换语言",
      "ui.openSidebar": "打开侧边栏",
      "ui.closeSidebar": "关闭侧边栏",
      "ui.toggleDarkMode": "切换明暗模式",
      "ui.search": "搜索",
      "ui.searchPlaceholder": "搜索...",
      "ui.mainMenu": "主菜单",
      "ui.mobileMenu": "移动端菜单",
      "ui.mobileMenuButton": "菜单",
      "ui.footerMenu": "页脚菜单",
      "sidebar.follow": "关注我",
      "sidebar.recentPosts": "最新文章",
      "sidebar.categories": "分类",
      "sidebar.tags": "标签",
      "post.comments": "评论",
      "post.readMore": "阅读更多",
      "post.authorLabel": "作者：",
      "post.related": "你可能也喜欢",
      "blog.noResultsTitle": "没有找到内容",
      "blog.noResultsText": "没有文章匹配当前搜索条件。",
      "search.inputPlaceholder": "搜索文章...",
      "contact.name": "姓名",
      "contact.email": "邮箱",
      "contact.message": "留言",
      "contact.send": "发送",
      "comments.loading": "评论加载中...",
      "error.notFoundText": "你访问的页面不存在。",
      "gallery.noAlbumsTitle": "没有找到相册",
      "gallery.noAlbumsText": "在 src/content/album 中添加 Markdown 相册后，会显示在这里。",
      "gallery.noPhotosTitle": "这个相簿还没有图片",
      "gallery.noPhotosText": "请在相册 Markdown 文件中使用图片语法添加照片。",
      "footer.privacy": "隐私政策",
      "footer.terms": "使用条款",
      "footer.siteIndex": "站内索引",
      "footer.siteInfo": "站点信息",
      "footer.creditBefore": "Ashe 主题由",
      "footer.creditAfter": "提供。Astro 移植版。"
    },
    en: {
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.lifestyle": "Lifestyle",
      "nav.travel": "Travel",
      "nav.food": "Food",
      "nav.categories": "Categories",
      "nav.links": "Links",
      "nav.friendLinks": "Friends",
      "nav.friends": "Friends Feed",
      "nav.friendsFeed": "Friends Feed",
      "nav.gallery": "Gallery",
      "nav.archives": "Archives",
      "nav.memos": "Memos",
      "nav.about": "About",
      "nav.tech": "Tech",
      "rss.label": "RSS Feed",
      "language.label": "Switch language",
      "ui.openSidebar": "Open sidebar",
      "ui.closeSidebar": "Close sidebar",
      "ui.toggleDarkMode": "Toggle dark mode",
      "ui.search": "Search",
      "ui.searchPlaceholder": "Search...",
      "ui.mainMenu": "Main menu",
      "ui.mobileMenu": "Mobile menu",
      "ui.mobileMenuButton": "Menu",
      "ui.footerMenu": "Footer menu",
      "sidebar.follow": "Follow Me",
      "sidebar.recentPosts": "Recent Posts",
      "sidebar.categories": "Categories",
      "sidebar.tags": "Tags",
      "post.comments": "Comments",
      "post.readMore": "Read More",
      "post.authorLabel": "By ",
      "post.related": "You May Also Like",
      "blog.noResultsTitle": "Nothing Found",
      "blog.noResultsText": "No posts match the current search.",
      "search.inputPlaceholder": "Search posts...",
      "contact.name": "Name",
      "contact.email": "Email",
      "contact.message": "Message",
      "contact.send": "Send",
      "comments.loading": "Loading comments...",
      "error.notFoundText": "The page you requested does not exist.",
      "gallery.noAlbumsTitle": "No Albums Found",
      "gallery.noAlbumsText": "Add Markdown albums in src/content/album to show them here.",
      "gallery.noPhotosTitle": "This Album Has No Photos Yet",
      "gallery.noPhotosText": "Add photos with Markdown image syntax in the album file.",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Use",
      "footer.siteIndex": "Site Index",
      "footer.siteInfo": "Site Info",
      "footer.creditBefore": "Ashe theme by",
      "footer.creditAfter": "Astro port."
    }
  };

  function normalizeLanguage(language) {
    if (!language) return "";

    var normalized = String(language).toLowerCase();
    if (normalized === "en" || normalized.indexOf("en-") === 0) {
      return "en";
    }

    if (normalized === "zh" || normalized === "zh-cn" || normalized === "cn") {
      return "zh-CN";
    }

    return TRANSLATIONS[language] ? language : "";
  }

  function getStoredLanguage() {
    try {
      return normalizeLanguage(window.localStorage.getItem("asheLanguage"));
    } catch (error) {
      return "";
    }
  }

  function getRequestedLanguage(defaultLanguage) {
    var queryLanguage = "";

    try {
      queryLanguage = normalizeLanguage(new URLSearchParams(window.location.search).get("lang"));
    } catch (error) {
      queryLanguage = "";
    }

    return queryLanguage || getStoredLanguage() || normalizeLanguage(defaultLanguage) || DEFAULT_LANGUAGE;
  }

  function storeLanguage(language) {
    try {
      window.localStorage.setItem("asheLanguage", language);
    } catch (error) {
      // localStorage can be unavailable in strict privacy contexts.
    }
  }

  function translate(key, language) {
    return (
      (TRANSLATIONS[language] && TRANSLATIONS[language][key]) ||
      (TRANSLATIONS[DEFAULT_LANGUAGE] && TRANSLATIONS[DEFAULT_LANGUAGE][key]) ||
      ""
    );
  }

  function localizedAttribute(element, prefix, language) {
    return element.getAttribute(prefix + language.toLowerCase());
  }

  function originalAttributeName(name) {
    return "data-i18n-original-" + name;
  }

  function rememberOriginal(element, name, value) {
    var attributeName = originalAttributeName(name);
    if (!element.hasAttribute(attributeName)) {
      element.setAttribute(attributeName, value || "");
    }

    return element.getAttribute(attributeName) || "";
  }

  function applyContentTranslations(language) {
    document
      .querySelectorAll("[data-i18n], [data-i18n-en], [data-i18n-zh-cn]")
      .forEach(function (element) {
        if (element.hasAttribute("data-i18n-html") || element.hasAttribute("data-i18n-html-en")) {
          return;
        }

        var key = element.getAttribute("data-i18n");
        var original = rememberOriginal(element, "text", element.textContent);
        var localized = localizedAttribute(element, "data-i18n-", language);
        var value = localized || (key ? translate(key, language) : "");

        if (!value && language === DEFAULT_LANGUAGE) {
          value = original;
        }

        if (value) {
          element.textContent = value;
        }
      });

    document
      .querySelectorAll("[data-i18n-html], [data-i18n-html-en], [data-i18n-html-zh-cn]")
      .forEach(function (element) {
        var key = element.getAttribute("data-i18n-html");
        var original = rememberOriginal(element, "html", element.innerHTML);
        var localized = localizedAttribute(element, "data-i18n-html-", language);
        var value = localized || (key ? translate(key, language) : "");

        if (!value && language === DEFAULT_LANGUAGE) {
          value = original;
        }

        if (value) {
          element.innerHTML = value;
        }
      });
  }

  function applyAttributeTranslations(language, attributeName, dataAttributeName) {
    var selector =
      "[" +
      dataAttributeName +
      "], [" +
      dataAttributeName +
      "-en], [" +
      dataAttributeName +
      "-zh-cn]";

    document.querySelectorAll(selector).forEach(function (element) {
      var key = element.getAttribute(dataAttributeName);
      var original = rememberOriginal(element, attributeName, element.getAttribute(attributeName) || "");
      var localized = localizedAttribute(element, dataAttributeName + "-", language);
      var value = localized || (key ? translate(key, language) : "");

      if (!value && language === DEFAULT_LANGUAGE) {
        value = original;
      }

      if (value) {
        element.setAttribute(attributeName, value);
      }
    });
  }

  function applyDateTranslations(language) {
    var formatter = new Intl.DateTimeFormat(language, {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    document.querySelectorAll("[data-i18n-date][datetime]").forEach(function (element) {
      var date = new Date(element.getAttribute("datetime"));
      if (Number.isNaN(date.getTime())) return;

      element.textContent = formatter.format(date);
    });
  }

  function languageUrl(language) {
    var url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    return url.pathname + url.search + url.hash;
  }

  function updateLanguageSwitcher(language) {
    document.querySelectorAll("[data-language-switcher]").forEach(function (switcher) {
      switcher.querySelectorAll("[data-language-option]").forEach(function (option) {
        var optionLanguage = normalizeLanguage(option.getAttribute("data-language-option"));
        var isCurrent = optionLanguage === language;

        option.setAttribute("href", languageUrl(optionLanguage || DEFAULT_LANGUAGE));
        option.setAttribute("aria-current", isCurrent ? "true" : "false");
      });
    });
  }

  function applyTranslations(language) {
    var normalized = normalizeLanguage(language) || DEFAULT_LANGUAGE;

    document.documentElement.setAttribute("lang", normalized);
    if (document.body) {
      document.body.setAttribute("data-language", normalized);
    }

    storeLanguage(normalized);
    applyContentTranslations(normalized);
    applyAttributeTranslations(normalized, "placeholder", "data-i18n-placeholder");
    applyAttributeTranslations(normalized, "aria-label", "data-i18n-aria-label");
    applyAttributeTranslations(normalized, "title", "data-i18n-title");
    applyAttributeTranslations(normalized, "alt", "data-i18n-alt");
    applyAttributeTranslations(normalized, "content", "data-i18n-content");
    applyDateTranslations(normalized);
    updateLanguageSwitcher(normalized);

    window.AsheI18n = {
      language: normalized,
      t: function (key) {
        return translate(key, normalized);
      },
      apply: applyTranslations
    };
  }

  function initI18n() {
    var switcher = document.querySelector("[data-language-switcher]");
    var defaultLanguage = switcher ? switcher.getAttribute("data-default-language") : DEFAULT_LANGUAGE;
    applyTranslations(getRequestedLanguage(defaultLanguage));
  }

  function initDesktopMenus() {
    document.querySelectorAll("#main-menu li").forEach(function (item) {
      var submenu = item.querySelector(":scope > .sub-menu");
      if (!submenu) return;

      item.addEventListener("mouseenter", function () {
        setDisplay(submenu, "block");
      });

      item.addEventListener("mouseleave", function () {
        setDisplay(submenu, "none");
      });
    });
  }

  function initMobileMenus() {
    document.querySelectorAll(".mobile-menu-btn").forEach(function (button) {
      button.addEventListener("click", function () {
        var root = button.closest("#main-nav") || document;
        root.querySelectorAll(".mobile-menu-container").forEach(function (menu) {
          setDisplay(menu, menu.style.display === "block" ? "none" : "block");
        });
      });
    });

    document.querySelectorAll("#mobile-menu .sub-menu-btn").forEach(function (button) {
      button.addEventListener("click", function () {
        var item = button.closest("li");
        if (!item) return;

        var submenu = item.querySelector(":scope > .sub-menu");
        var icon = item.querySelector(":scope > .sub-menu-btn-icon i");
        if (!submenu) return;

        setDisplay(submenu, submenu.style.display === "block" ? "none" : "block");
        if (icon) {
          icon.classList.toggle("fa-rotate-270");
        }
      });
    });
  }

  function initLanguageSwitcher() {
    var switcher = document.querySelector("[data-language-switcher]");
    if (!switcher) return;

    var button = switcher.querySelector(".language-switcher-button");
    var menu = switcher.querySelector(".language-switcher-menu");
    if (!button || !menu) return;

    function close() {
      switcher.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");
    }

    function toggle() {
      var isOpen = switcher.classList.toggle("is-open");
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    button.addEventListener("click", function (event) {
      event.stopPropagation();
      toggle();
    });

    menu.addEventListener("click", function (event) {
      var option = event.target.closest("[data-language-option]");
      if (option) {
        var language = normalizeLanguage(option.getAttribute("data-language-option"));
        if (language) {
          storeLanguage(language);
        }

        close();
      }
    });

    document.addEventListener("click", function (event) {
      if (!switcher.contains(event.target)) {
        close();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        close();
      }
    });
  }

  function initSearch() {
    var trigger = document.querySelector(".main-nav-search");
    var form = document.querySelector("#main-nav #searchform");
    var input = form ? form.querySelector("#s") : null;
    var openIcon = trigger ? trigger.querySelector("i:first-of-type") : null;
    var closeIcon = trigger ? trigger.querySelector("i:last-of-type") : null;
    if (!trigger || !form || !input) return;

    input.setAttribute("placeholder", input.getAttribute("data-placeholder") || "Search");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var query = input.value.trim();
      if (!query) {
        input.focus();
        return;
      }

      var resultsForm = document.querySelector("[data-search-page-form]");
      var resultsInput = resultsForm ? resultsForm.querySelector("input[name='q']") : null;
      if (resultsInput && resultsForm.dataset.searchReady === "true") {
        resultsInput.value = query;
        resultsForm.requestSubmit();
        setSearchOpen(false);
        resultsForm.scrollIntoView({ block: "center" });
        resultsInput.focus({ preventScroll: true });
        return;
      }

      var url = new URL(form.action, window.location.href);
      url.searchParams.set("q", query);
      var language = new URL(window.location.href).searchParams.get("lang");
      if (language) url.searchParams.set("lang", language);
      url.hash = "search-results";
      window.location.assign(url.href);
    });

    function setSearchOpen(open) {
      form.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
      setDisplay(closeIcon, open ? "inline-block" : "none");
      setDisplay(openIcon, open ? "none" : "inline-block");
      if (open) input.focus();
    }

    trigger.addEventListener("click", function () {
      setSearchOpen(!form.classList.contains("is-open"));
    });
    trigger.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger.click();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && form.classList.contains("is-open")) {
        setSearchOpen(false);
        trigger.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (!form.contains(event.target) && !trigger.contains(event.target)) setSearchOpen(false);
    });
  }

  function initSlider() {
    var slider = document.querySelector("#featured-slider.ashe-astro-slider");
    if (!slider) return;

    var slides = Array.from(slider.querySelectorAll(".slider-item"));
    var dots = Array.from(slider.querySelectorAll(".slider-dots li"));
    var previous = slider.querySelector(".prev-arrow");
    var next = slider.querySelector(".next-arrow");
    var autoplay = slider.getAttribute("data-autoplay") === "true";
    var interval = Number(slider.getAttribute("data-interval") || 5200);
    var current = Math.max(
      0,
      slides.findIndex(function (slide) {
        return slide.classList.contains("slick-current");
      })
    );
    var timer = null;

    function loadSlide(index) {
      var image = slides[index] && slides[index].querySelector("[data-slide-src]");
      if (!image) return;
      var srcset = image.getAttribute("data-slide-srcset");
      if (srcset) {
        image.srcset = srcset;
        image.removeAttribute("data-slide-srcset");
      }
      image.src = image.getAttribute("data-slide-src");
      image.removeAttribute("data-slide-src");
    }

    function activate(index) {
      current = (index + slides.length) % slides.length;
      loadSlide(current);
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle("slick-current", slideIndex === current);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("slick-active", dotIndex === current);
      });
    }

    function restart() {
      if (!autoplay || slides.length < 2) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        activate(current + 1);
      }, interval);
    }

    if (previous) {
      previous.addEventListener("click", function () {
        activate(current - 1);
        restart();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        activate(current + 1);
        restart();
      });
    }

    dots.forEach(function (dot, index) {
      dot.addEventListener("click", function () {
        activate(index);
        restart();
      });
    });

    activate(current);
    restart();
  }

  function initAltSidebar() {
    var sidebar = document.querySelector(".sidebar-alt");
    var overlay = document.querySelector(".sidebar-alt-close");
    var openButton = document.querySelector(".main-nav-sidebar");
    var closeButton = document.querySelector(".sidebar-alt-close-btn");

    if (!sidebar || !overlay || !openButton) return;

    function close() {
      sidebar.style.left = "-" + (sidebar.offsetWidth + 30) + "px";
      overlay.style.display = "none";
    }

    function open() {
      sidebar.style.left = "0";
      overlay.style.display = "block";
    }

    openButton.addEventListener("click", open);
    overlay.addEventListener("click", close);
    if (closeButton) {
      closeButton.addEventListener("click", close);
    }
    window.addEventListener("resize", close);
    close();
  }

  function initScrollTop() {
    var button = document.querySelector(".scrolltop");
    if (!button) return;

    button.addEventListener("click", function () {
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    });

    function updateVisibility() {
      setDisplay(button, window.scrollY >= 800 ? "grid" : "none");
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
  }

  function initDarkMode() {
    var switcher = document.querySelector(".dark-mode-switcher");
    if (!switcher) return;

    var icon = switcher.querySelector("i");
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var preference;
    try { preference = window.localStorage.getItem("asheDarkMode"); } catch {}

    function apply(enabled) {
      document.documentElement.dataset.theme = enabled ? "dark" : "light";
      document.body.classList.toggle("ashe-dark-mode", enabled);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = enabled ? "#171512" : "#f6f3ec";
      switcher.setAttribute("aria-pressed", String(enabled));
      if (icon) icon.className = enabled ? "fa-regular fa-sun" : "fa-regular fa-moon";
    }

    function sync() {
      apply(preference === "on" || (preference !== "off" && media.matches));
    }

    function toggle() {
      preference = document.body.classList.contains("ashe-dark-mode") ? "off" : "on";
      try { window.localStorage.setItem("asheDarkMode", preference); } catch {}
      sync();
    }

    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", function (event) {
      if (event.key !== null && event.key !== "asheDarkMode") return;
      preference = event.newValue;
      sync();
    });
    switcher.addEventListener("click", toggle);
    switcher.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) toggle();
    });
  }

  function initLazyImages() {
    document.querySelectorAll(".js-lazy-image").forEach(function (image) {
      var shell = image.closest(".lazy-image-shell");
      if (!shell) return;

      function markLoaded() {
        shell.classList.remove("is-error");
        shell.classList.add("is-loaded");
      }

      function markError() {
        shell.classList.add("is-error");
      }

      if (image.complete) {
        if (image.naturalWidth > 0) {
          markLoaded();
        } else {
          markError();
        }
        return;
      }

      image.addEventListener("load", markLoaded, { once: true });
      image.addEventListener("error", markError, { once: true });
    });
  }

  function initSearchPage() {
    var form = document.querySelector("[data-search-page-form]");
    var input = form ? form.querySelector("input[name='q']") : null;
    var items = Array.from(document.querySelectorAll("[data-search-item]"));
    var empty = document.querySelector("[data-search-empty]");
    if (!form || !input) return;

    function queryTerms(value) {
      return value
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
    }

    function updateUrl(query) {
      var url = new URL(window.location.href);

      if (query) {
        url.searchParams.set("q", query);
      } else {
        url.searchParams.delete("q");
      }

      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }

    function filter() {
      var query = input.value.trim();
      var terms = queryTerms(query);
      var visibleCount = 0;

      items.forEach(function (item) {
        var haystack = (item.getAttribute("data-search-item") || "").toLowerCase();
        var matches = !terms.length || terms.every(function (term) {
          return haystack.includes(term);
        });

        item.hidden = !matches;
        if (matches) {
          visibleCount += 1;
        }
      });

      if (empty) {
        empty.hidden = !terms.length || visibleCount > 0;
      }
    }

    input.value = new URLSearchParams(window.location.search).get("q") || "";
    input.addEventListener("input", filter);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      updateUrl(input.value.trim());
      filter();
    });
    filter();
    form.dataset.searchReady = "true";
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise(function (resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand("copy");
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        textarea.remove();
      }
    });
  }

  function initCodeCopyButtons() {
    document.querySelectorAll(".single-post .post-content pre").forEach(function (pre) {
      if (pre.closest(".ashe-code-block")) return;

      var code = pre.querySelector("code");
      var text = code ? code.innerText : pre.innerText;
      if (!text.trim()) return;

      var wrapper = document.createElement("div");
      wrapper.className = "ashe-code-block";
      var button = document.createElement("button");
      button.className = "ashe-code-copy";
      button.type = "button";
      button.textContent = "复制";
      button.setAttribute("aria-label", "复制代码");

      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);
      wrapper.appendChild(button);

      button.addEventListener("click", function () {
        copyText(text).then(function () {
          button.classList.add("is-copied");
          button.textContent = "已复制";
          window.setTimeout(function () {
            button.classList.remove("is-copied");
            button.textContent = "复制";
          }, 1600);
        }).catch(function () {
          button.textContent = "失败";
          window.setTimeout(function () {
            button.textContent = "复制";
          }, 1600);
        });
      });
    });
  }

  function normalizeImageBlockText(value) {
    return String(value || "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\u00a0/g, " ").trim();
  }

  function imageItemFromNode(node) {
    // Linked images keep their authored layout and click destination.
    if (!node || node.nodeType !== Node.ELEMENT_NODE || node.tagName !== "IMG") return null;
    return { img: node, href: node.getAttribute("data-original-src") || node.getAttribute("src") || node.src };
  }

  function isIgnorableImageSeparator(node) {
    return (
      (node.nodeType === Node.TEXT_NODE && !normalizeImageBlockText(node.textContent)) ||
      (node.nodeType === Node.ELEMENT_NODE && node.tagName === "BR")
    );
  }

  function standaloneImagesFromBlock(block) {
    if (!block || !/^(P|FIGURE)$/i.test(block.tagName || "")) return [];
    var images = [];

    for (var index = 0; index < block.childNodes.length; index += 1) {
      var child = block.childNodes[index];

      if (isIgnorableImageSeparator(child)) {
        continue;
      }

      var imageItem = imageItemFromNode(child);
      if (imageItem) {
        images.push(imageItem);
        continue;
      }

      return [];
    }

    return images;
  }

  function trailingImagesFromParagraph(block) {
    if (!block || block.tagName !== "P") return [];
    var images = [];

    for (var index = block.childNodes.length - 1; index >= 0; index -= 1) {
      var child = block.childNodes[index];

      if (isIgnorableImageSeparator(child)) {
        continue;
      }

      var imageItem = imageItemFromNode(child);
      if (imageItem) {
        images.unshift(imageItem);
        continue;
      }

      break;
    }

    return images;
  }

  function paragraphHasTextBeforeTrailingImages(block, imageCount) {
    if (!block || !imageCount) return false;
    var seenImages = 0;

    for (var index = block.childNodes.length - 1; index >= 0; index -= 1) {
      var child = block.childNodes[index];

      if (isIgnorableImageSeparator(child)) {
        continue;
      }

      if (seenImages < imageCount && imageItemFromNode(child)) {
        seenImages += 1;
        continue;
      }

      return true;
    }

    return false;
  }

  function splitTrailingImagesFromParagraph(block, imageCount) {
    var textBlock = block.cloneNode(false);
    var remainingImages = imageCount;
    var splitIndex = block.childNodes.length;

    for (var index = block.childNodes.length - 1; index >= 0; index -= 1) {
      var child = block.childNodes[index];

      if (isIgnorableImageSeparator(child)) {
        splitIndex = index;
        continue;
      }

      if (remainingImages > 0 && imageItemFromNode(child)) {
        remainingImages -= 1;
        splitIndex = index;
        continue;
      }

      break;
    }

    Array.prototype.slice.call(block.childNodes, 0, splitIndex).forEach(function (child) {
      textBlock.appendChild(child.cloneNode(true));
    });

    return normalizeImageBlockText(textBlock.textContent) || textBlock.querySelector("*") ? textBlock : null;
  }

  function createPostImageLightbox() {
    var overlay = document.querySelector(".ashe-post-lightbox");
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.className = "ashe-post-lightbox";
    overlay.setAttribute("hidden", "");
    overlay.innerHTML =
      '<button class="ashe-post-lightbox-close" type="button" aria-label="关闭图片预览">&times;</button>' +
      '<button class="ashe-post-lightbox-nav ashe-post-lightbox-prev" type="button" aria-label="上一张图片"></button>' +
      '<figure class="ashe-post-lightbox-figure">' +
      '<img alt="" />' +
      '<figcaption></figcaption>' +
      "</figure>" +
      '<button class="ashe-post-lightbox-nav ashe-post-lightbox-next" type="button" aria-label="下一张图片"></button>';
    document.body.appendChild(overlay);

    return overlay;
  }

  function initPostImageLightbox() {
    var overlay = createPostImageLightbox();
    var image = overlay.querySelector("img");
    var caption = overlay.querySelector("figcaption");
    var closeButton = overlay.querySelector(".ashe-post-lightbox-close");
    var previousButton = overlay.querySelector(".ashe-post-lightbox-prev");
    var nextButton = overlay.querySelector(".ashe-post-lightbox-next");
    var items = [];
    var currentIndex = 0;

    function show(index) {
      if (!items.length) return;
      currentIndex = (index + items.length) % items.length;
      var item = items[currentIndex];

      image.src = item.src;
      image.alt = item.alt || "";
      caption.textContent = item.title || item.alt || "";
      caption.hidden = !caption.textContent;
      previousButton.hidden = items.length < 2;
      nextButton.hidden = items.length < 2;
      overlay.removeAttribute("hidden");
      document.body.classList.add("ashe-post-lightbox-open");
      closeButton.focus({ preventScroll: true });
    }

    function close() {
      overlay.setAttribute("hidden", "");
      document.body.classList.remove("ashe-post-lightbox-open");
      image.removeAttribute("src");
      if (memoTrigger) memoTrigger.focus({ preventScroll: true });
      memoTrigger = null;
    }

    var memoTrigger = null;
    var stream = document.querySelector(".moments-stream");
    if (stream) {
      // Memos, including older entries, arrive after page initialization.
      stream.addEventListener("click", function (event) {
        var photo = event.target.closest(".bber-content img[src]");
        if (!photo || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        memoTrigger = photo.closest("a, button") || photo;
        var photos = Array.from(photo.closest(".bber-content").querySelectorAll("img[src]"));
        items = photos.map(function (img) {
          return { src: img.dataset.fullSrc || img.src, alt: img.alt, title: img.title };
        });
        show(photos.indexOf(photo));
      });
      stream.addEventListener("keydown", function (event) {
        if (!event.target.matches('.bber-content img[role="button"]')) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        event.target.click();
      });
    }

    document.querySelectorAll(".ashe-post-image-grid-button").forEach(function (button) {
      button.addEventListener("click", function () {
        var group = button.closest(".ashe-post-image-grid");
        var buttons = group ? group.querySelectorAll(".ashe-post-image-grid-button") : [button];
        items = Array.prototype.map.call(buttons, function (item) {
          return {
            src: item.getAttribute("data-full-src") || "",
            alt: item.getAttribute("data-alt") || "",
            title: item.getAttribute("data-title") || ""
          };
        }).filter(function (item) {
          return item.src;
        });
        show(Array.prototype.indexOf.call(buttons, button));
      });
    });

    closeButton.addEventListener("click", close);
    previousButton.addEventListener("click", function () {
      show(currentIndex - 1);
    });
    nextButton.addEventListener("click", function () {
      show(currentIndex + 1);
    });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", function (event) {
      if (overlay.hasAttribute("hidden")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(currentIndex - 1);
      if (event.key === "ArrowRight") show(currentIndex + 1);
    });
  }

  function initPostImageGrids() {
    document.querySelectorAll(".single-post .post-content").forEach(function (content) {
      var run = [];

      function insertImageGrid(imageItems, beforeNode) {
        if (!imageItems.length || !beforeNode || !beforeNode.parentNode) {
          return false;
        }

        var grid = document.createElement("div");
        grid.className = "ashe-post-image-grid ashe-post-image-grid--count-" + Math.min(imageItems.length, 3);

        imageItems.forEach(function (item) {
          var img = item.img;
          var button = document.createElement("button");
          var fullSrc = item.href || img.getAttribute("src") || img.src;
          var title = img.getAttribute("title") || "";
          var alt = img.getAttribute("alt") || "";

          button.className = "ashe-post-image-grid-button";
          button.type = "button";
          button.setAttribute("data-full-src", fullSrc);
          button.setAttribute("data-alt", alt);
          button.setAttribute("data-title", title);
          button.setAttribute("aria-label", alt || title || "打开图片预览");
          // Reuse the existing responsive image so moving it cannot start a second thumbnail request.
          img.removeAttribute("style");
          if (img.hasAttribute("data-original-src")) {
            if (imageItems.length > 1) img.sizes = "(max-width: 680px) 48vw, 330px";
            function useOriginal() {
              img.removeEventListener("error", useOriginal);
              img.removeAttribute("srcset");
              img.src = fullSrc;
            }
            img.addEventListener("error", useOriginal);
            if (img.complete && !img.naturalWidth) useOriginal();
          }
          button.appendChild(img);
          grid.appendChild(button);
        });

        beforeNode.parentNode.insertBefore(grid, beforeNode);
        return true;
      }

      function flushRun() {
        var imageItems = [];

        run.forEach(function (block) {
          imageItems = imageItems.concat(standaloneImagesFromBlock(block));
        });

        if (!insertImageGrid(imageItems, run[0])) {
          run = [];
          return;
        }

        run.forEach(function (block) {
          block.remove();
        });
        run = [];
      }

      Array.prototype.slice.call(content.children).forEach(function (block) {
        if (standaloneImagesFromBlock(block).length) {
          run.push(block);
          return;
        }

        flushRun();

        var trailingImages = trailingImagesFromParagraph(block);
        if (trailingImages.length && paragraphHasTextBeforeTrailingImages(block, trailingImages.length)) {
          var textBlock = splitTrailingImagesFromParagraph(block, trailingImages.length);

          if (textBlock) {
            block.parentNode.insertBefore(textBlock, block);
          }

          if (insertImageGrid(trailingImages, block)) {
            block.remove();
          }
        }
      });

      flushRun();
    });

    if (!document.querySelector(".ashe-post-image-grid-button, .moments-stream")) return;
    initPostImageLightbox();
  }

  ready(function () {
    initSearchPage();
    initSearch();
    initDesktopMenus();
    initMobileMenus();
    initLanguageSwitcher();
    initI18n();
    initSlider();
    initAltSidebar();
    initScrollTop();
    initDarkMode();
    initLazyImages();
    initPostImageGrids();
    initCodeCopyButtons();
  });

  ready(initNewTabLinks);
})();
