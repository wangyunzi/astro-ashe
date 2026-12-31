(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback, { once: true });
    } else {
      callback();
    }
  }

  var dateFormat = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
  });
  var timeFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  var weekdayFormat = new Intl.DateTimeFormat("en", { timeZone: "Asia/Shanghai", weekday: "short" });

  function parseDate(value) {
    if (!value) return "";
    var normalizedValue = value;
    if (typeof value === "number" || (typeof value === "string" && /^\d+$/.test(value))) {
      var timestamp = Number(value);
      normalizedValue = timestamp < 1000000000000 ? timestamp * 1000 : timestamp;
    }
    var date = new Date(normalizedValue);
    return Number.isNaN(date.valueOf()) ? null : date;
  }

  function getMemoContent(memo) {
    return memo.content || memo.text || memo.memo || "";
  }

  function getMemoDate(memo) {
    return memo.displayTime || memo.createTime || memo.updateTime || memo.createdTs || memo.createdAt || memo.updatedAt || memo.created_at;
  }

  function normalizeMemos(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload.data)) return payload.data;
    if (Array.isArray(payload.resources)) return payload.resources;
    if (Array.isArray(payload.memos)) return payload.memos;
    if (payload.data && Array.isArray(payload.data.memos)) return payload.data.memos;
    if (payload.data && Array.isArray(payload.data.resources)) return payload.data.resources;
    return [];
  }

  function endpoints(config) {
    var base = (config.memos || "").replace(/\/+$/, "");
    var limit = encodeURIComponent(config.limit || 20);
    var authorId = String(config.creatorId || "").trim();
    var creatorId = encodeURIComponent(authorId);
    var oldApi = base + "/api/v1/memo?creatorId=" + creatorId + "&rowStatus=NORMAL&limit=" + limit;
    var previousApi = base + "/api/v1/memos?filter=" + encodeURIComponent("creator_id==" + authorId + "&&row_status==NORMAL") + "&pageSize=" + limit;
    if (!/^\d+$/.test(authorId)) return [previousApi, oldApi];
    var filter = 'creator_id == ' + authorId + ' && visibility == "PUBLIC"';
    var currentApi = base + "/api/memos?filter=" + encodeURIComponent(filter) + "&pageSize=" + limit + "&orderBy=" + encodeURIComponent("create_time desc");

    return [currentApi, previousApi, oldApi];
  }

  function fetchJson(urls) {
    var lastError;

    return urls.reduce(function (promise, url) {
      return promise.catch(function () {
        return fetch(url).then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status + " " + url);
          return response.json();
        }).catch(function (error) {
          lastError = error;
          throw error;
        });
      });
    }, Promise.reject()).catch(function () {
      throw lastError || new Error("Unable to load memos");
    });
  }

  function stampMoment(element, date, prefix) {
    var clock = timeFormat.format(date);
    var hour = Number(clock.slice(0, 2));
    element.dataset.sky = hour >= 6 && hour < 18 ? "sun" : "moon";
    element.textContent = prefix + clock;
  }

  function dateKey(date) {
    return date ? dateFormat.formatToParts(date).filter(function (part) {
      return part.type !== "literal";
    }).map(function (part) { return part.value; }).join("-") : "";
  }

  function isPublicMemo(memo) {
    return memo && memo.visibility === "PUBLIC" && (!memo.state || memo.state === "NORMAL");
  }

  function bindHistory(config) {
    var archive = document.getElementById("moments-on-this-day");
    if (!archive) return;
    var list = archive.querySelector("[data-moments-history]");
    var inFlight = false;
    var loaded = false;
    async function load() {
      if (!archive.open || inFlight || loaded) return;
      inFlight = true;
      list.textContent = "正在翻阅往年片刻…";
      try {
        var current = dateKey(new Date());
        var url = new URL(endpoints(config)[0]);
        if (!url.pathname.endsWith("/api/memos")) throw new Error("Memos archive requires the current API");
        url.searchParams.set("pageSize", "100");
        var matches = [];
        var seenTokens = new Set();
        do {
          var response = await fetch(url, { credentials: "omit", signal: AbortSignal.timeout(8000) });
          if (!response.ok) throw new Error("HTTP " + response.status);
          var payload = await response.json();
          normalizeMemos(payload).filter(isPublicMemo).forEach(function (memo) {
            var date = parseDate(getMemoDate(memo));
            var key = dateKey(date);
            if (key && key < current && key.slice(0, 4) < current.slice(0, 4) && key.slice(5) === current.slice(5)) {
              matches.push({ memo: memo, date: date, key: key });
            }
          });
          var token = payload.nextPageToken;
          if (!token) break;
          if (seenTokens.has(token) || seenTokens.size >= 20) throw new Error("Memos archive pagination limit");
          seenTokens.add(token);
          url.searchParams.set("pageToken", token);
        } while (true);
        matches.sort(function (a, b) { return b.date - a.date; });
        list.textContent = matches.length ? "" : "往年的今天没有公开片刻。";
        matches.forEach(function (entry) {
          var item = renderMemo(entry.memo, null);
          var date = document.createElement("time");
          date.className = "bber-history-date";
          date.dateTime = entry.key;
          date.textContent = entry.key;
          item.prepend(date);
          list.appendChild(item);
        });
        loaded = true;
      } catch (error) {
        list.textContent = "往年片刻暂时无法读取，收起后可重试。";
        console.error("[memos history]", error);
      } finally {
        inFlight = false;
      }
    }
    archive.addEventListener("toggle", load);
    load();
  }

  function renderDay(date, key) {
    var group = document.createElement("section");
    group.className = "bber-day";
    if (date) {
      var heading = document.createElement("h3");
      heading.className = "bber-day-heading";
      var day = document.createElement("time");
      day.dateTime = key;
      day.setAttribute("aria-label", key);
      day.textContent = key.slice(-2);
      var weekday = document.createElement("span");
      weekday.className = "bber-weekday";
      weekday.textContent = weekdayFormat.format(date).toUpperCase();
      heading.append(day, weekday);
      group.appendChild(heading);
    }
    var stream = document.createElement("div");
    stream.className = "bber-day-stream";
    group.appendChild(stream);
    return { group: group, stream: stream };
  }

  function renderMemo(memo, date) {
    var article = document.createElement("article");
    article.className = "bber-item";

    var body = document.createElement("div");
    body.className = "bber-content";
    var content = getMemoContent(memo);
    if (window.marked && typeof window.marked.parse === "function") {
      var template = document.createElement("template");
      template.innerHTML = window.marked.parse(content);
      template.content.querySelectorAll("img").forEach(function (img) {
        if (!img.closest("a, button")) {
          img.tabIndex = 0;
          img.setAttribute("role", "button");
          img.setAttribute("aria-label", img.alt || "查看大图");
        }
        if (!img.hasAttribute("loading")) img.loading = "lazy";
        if (!img.hasAttribute("decoding")) img.decoding = "async";
      });
      body.appendChild(template.content);
    } else {
      body.textContent = content;
    }

    article.appendChild(body);
    if (content.length > 340) {
      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "bber-expand";
      toggle.textContent = "展开全文";
      toggle.setAttribute("aria-expanded", "false");
      body.classList.add("is-clamped");
      toggle.addEventListener("click", function () {
        var collapsed = body.classList.toggle("is-clamped");
        toggle.textContent = collapsed ? "展开全文" : "收起全文";
        toggle.setAttribute("aria-expanded", String(!collapsed));
      });
      article.appendChild(toggle);
    }
    if (date) {
      var time = document.createElement("time");
      time.className = "bber-date";
      time.dateTime = date.toISOString();
      stampMoment(time, date, "");
      article.appendChild(time);
    }
    return article;
  }

  function bindHomeMoments(root) {
    var loading = root.querySelector("[data-moment-loading]");
    var viewport = root.querySelector("[data-moment-window]");
    var list = root.querySelector("[data-moment-list]");
    var template = root.querySelector("[data-moment-row]");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var entries = [];
    var hovering = false;
    var keyboardFocus = false;
    var inView = !("IntersectionObserver" in window);
    var canAnimate = typeof list.animate === "function";
    var visible = 3;
    var rowMs = 5600;
    var animation;

    function renderRows() {
      var rotating = canAnimate && entries.length > visible;
      var rows = document.createDocumentFragment();
      // A duplicate tail fills the viewport while the first sequence loops.
      for (var offset = 0; offset < (rotating ? entries.length * 2 : Math.min(visible, entries.length)); offset++) {
        var entry = entries[offset % entries.length];
        var row = template.content.firstElementChild.cloneNode(true);
        row.querySelector("[data-moment-copy]").textContent = entry.text;
        row.querySelector("[data-moment-photo]").hidden = Boolean(entry.text);
        var date = row.querySelector("[data-moment-date]");
        date.hidden = !entry.date;
        date.dateTime = entry.date ? entry.date.toISOString() : "";
        if (entry.date) stampMoment(date, entry.date, dateKey(entry.date).slice(5).replace("-", ".") + "  ·  ");
        if (offset >= entries.length) row.setAttribute("aria-hidden", "true");
        rows.appendChild(row);
      }
      list.replaceChildren(rows);
    }

    function schedule() {
      if (!animation) return;
      if (inView && !hovering && !keyboardFocus && !document.hidden && !reducedMotion.matches) animation.play();
      else animation.pause();
    }

    loading.hidden = false;
    var url = endpoints({ memos: root.dataset.memos, creatorId: root.dataset.creatorId, limit: 16 })[0];
    fetch(url, { credentials: "omit", signal: AbortSignal.timeout(8000) })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (payload) {
        entries = normalizeMemos(payload).filter(isPublicMemo).map(function (memo) {
          var raw = getMemoContent(memo);
          var hasPhoto = /!\[|<img\b/i.test(raw) || (Array.isArray(memo.attachments) && memo.attachments.some(function (attachment) {
            return attachment && /^image\//i.test(attachment.type || attachment.mimeType || "");
          }));
          var text = raw.replace(/!\[[^\]]*\]\([^\n]*?\)/g, " ")
            .replace(/\[([^\]]+)\]\([^\n]*?\)/g, "$1")
            .replace(/<[^>]*>/g, " ")
            .replace(/^\s*(?:#{1,6}\s+|>\s*|[-*+]\s+)/gm, "")
            .replace(/\s+/g, " ").trim();
          var characters = Array.from(text);
          return { text: characters.length > 120 ? characters.slice(0, 120).join("") + "…" : text, date: parseDate(getMemoDate(memo)), hasPhoto: hasPhoto };
        }).filter(function (entry) { return entry.text || entry.hasPhoto; })
          .sort(function (a, b) { return (b.date ? +b.date : -Infinity) - (a.date ? +a.date : -Infinity); })
          .slice(0, 12);
        if (!entries.length) {
          root.querySelector("[data-moment-empty]").hidden = false;
          return;
        }
        renderRows();
        viewport.hidden = false;
        if (entries.length <= visible || !canAnimate) return;
        viewport.classList.add("is-flowing");
        // Two identical sequences keep the loop seamless across viewport and font changes.
        animation = list.animate([{ transform: "translateY(0)" }, { transform: "translateY(-50%)" }], {
          duration: entries.length * rowMs, iterations: Infinity, easing: "linear"
        });
        animation.pause();
        root.addEventListener("pointerenter", function (event) {
          if (event.pointerType !== "mouse") return;
          hovering = true;
          schedule();
        });
        root.addEventListener("pointerleave", function () { hovering = false; schedule(); });
        root.addEventListener("focusin", function (event) {
          keyboardFocus = event.target.matches(":focus-visible");
          schedule();
        });
        root.addEventListener("focusout", function (event) {
          if (!root.contains(event.relatedTarget)) { keyboardFocus = false; schedule(); }
        });
        document.addEventListener("visibilitychange", schedule);
        reducedMotion.addEventListener("change", function () {
          if (reducedMotion.matches && animation) {
            animation.pause();
            animation.currentTime = 0;
          }
          schedule();
        });
        if ("IntersectionObserver" in window) {
          new IntersectionObserver(function (changes) {
            inView = changes[0].isIntersecting;
            schedule();
          }).observe(root);
        }
        schedule();
      })
      .catch(function () { root.querySelector("[data-moment-error]").hidden = false; })
      .finally(function () { loading.hidden = true; });
  }

  ready(function () {
    var homeMoments = document.querySelector("[data-home-moments]");
    if (homeMoments) bindHomeMoments(homeMoments);
    var config = window.bbMemo || {};
    var root = document.querySelector(config.domId || "#bber");
    if (!root || !config.memos) return;

    bindHistory(config);
    root.innerHTML = '<p class="bber-loading">瞬间加载中...</p>';

    var groups = new Map();
    var month = "";
    var seen = new Set();
    var older = document.querySelector("[data-older-moments]");
    var status = document.querySelector("[data-older-status]");
    var nextToken;
    var tokens = new Set();

    function appendPage(payload) {
      var memos = normalizeMemos(payload).filter(isPublicMemo).filter(function (memo) {
        var id = memo.name || memo.id || getMemoDate(memo) + ":" + getMemoContent(memo);
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });
      memos.map(function (memo) {
        return { memo: memo, date: parseDate(getMemoDate(memo)) };
      }).sort(function (a, b) {
        return (b.date ? b.date.valueOf() : -Infinity) - (a.date ? a.date.valueOf() : -Infinity);
      }).forEach(function (entry) {
        var date = entry.date;
        var key = dateKey(date);
        if (!groups.has(key)) {
          var nextMonth = key.slice(0, 7);
          if (nextMonth && nextMonth !== month) {
            var monthHeading = document.createElement("h2");
            monthHeading.className = "bber-month";
            monthHeading.textContent = nextMonth.replace("-", " / ");
            root.appendChild(monthHeading);
            month = nextMonth;
          }
          var day = renderDay(date, key);
          groups.set(key, day);
          root.appendChild(day.group);
        }
        groups.get(key).stream.appendChild(renderMemo(entry.memo, date));
      });
      nextToken = payload.nextPageToken;
      if (older) older.hidden = !nextToken || tokens.has(nextToken);
    }

    if (older) older.addEventListener("click", async function () {
      if (!nextToken || older.disabled) return;
      var token = nextToken;
      var url = new URL(endpoints(config)[0]);
      url.searchParams.set("pageToken", token);
      older.disabled = true;
      var english = document.documentElement.lang.startsWith("en");
      status.textContent = english ? "Loading…" : "正在翻页…";
      try {
        var response = await fetch(url, { credentials: "omit", signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error("HTTP " + response.status);
        var payload = await response.json();
        tokens.add(token);
        var before = seen.size;
        appendPage(payload);
        var added = seen.size - before;
        status.textContent = english ? added + " earlier moments loaded" : "已翻出 " + added + " 条片刻";
      } catch (error) {
        status.textContent = english ? "Please try again." : "暂时没翻到，请重试。";
      } finally {
        older.disabled = false;
      }
    });

    fetchJson(endpoints(config))
      .then(function (payload) {
        root.textContent = "";
        appendPage(payload);
        if (!seen.size) root.innerHTML = '<p class="bber-empty">暂无瞬间。</p>';
      })
      .catch(function (error) {
        root.innerHTML = '<p class="bber-error">瞬间加载失败，请稍后再试。</p>';
        console.error("[memos]", error);
      });
  });
})();
