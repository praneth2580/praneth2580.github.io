/* PRANETH.TV: page behaviour. Content lives in data.js and projects.json. */
(function () {
    "use strict";

    var D = window.PTV;
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var now = new Date();

    function esc(v) {
        return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function monthYear(iso) {
        var d = new Date(iso);
        return MONTHS[d.getMonth()] + " " + d.getFullYear();
    }

    function duration(fromIso, toIso) {
        var a = new Date(fromIso), b = toIso ? new Date(toIso) : now;
        var m = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
        var y = Math.floor(m / 12), mo = m % 12, out = [];
        if (y) out.push(y + (y === 1 ? " yr" : " yrs"));
        if (mo) out.push(mo + " mo");
        return out.join(" ") || "under a month";
    }

    /* ---------- Theme ---------- */
    var root = document.documentElement;
    var themeBtn = $("#theme-btn");

    // The "Day picture" switch on the control panel
    function applyTheme(t, persist) {
        root.setAttribute("data-theme", t);
        themeBtn.setAttribute("aria-checked", String(t === "day"));
        if (persist) { try { localStorage.setItem("ptv-theme", t); } catch (e) { } }
    }
    applyTheme(root.getAttribute("data-theme") || "night", false);
    themeBtn.addEventListener("click", function () {
        applyTheme(root.getAttribute("data-theme") === "night" ? "day" : "night", true);
    });

    /* ---------- Clock (Mumbai time) ---------- */
    var clock = $("#clock");
    var clockFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
    function tickClock() {
        var d = new Date();
        clock.textContent = clockFmt.format(d) + " IST";
        clock.setAttribute("datetime", d.toISOString());
    }
    tickClock();
    setInterval(tickClock, 15000);

    /* ---------- Small facts ---------- */
    $("#runtime").textContent = duration(D.profile.careerStart, null) + " and counting";
    $("#year").textContent = now.getFullYear();

    /* ---------- Company channels (TV-guide listing + info pane) ---------- */
    D.companies.forEach(function (co) {
        var host = $('[data-company="' + co.id + '"]');
        if (!host) return;
        var n = co.programmes.length;
        var from = monthYear(co.start);
        var to = co.end ? monthYear(co.end) : "now";

        host.innerHTML =
            '<header class="ch-head">' +
            '<h2 id="co-' + co.id + '-title"><span class="ch-num">' + co.channel + "</span> " + esc(co.short) + "</h2>" +
            '<p class="company-role">' + esc(co.role) + " at " + esc(co.name) + ", " + esc(co.place) +
            '<span class="company-dates"><time datetime="' + co.start.slice(0, 7) + '">' + from + "</time> to " +
            (co.end ? '<time datetime="' + co.end.slice(0, 7) + '">' + to + "</time>" : "now") +
            ", " + duration(co.start, co.end) + "</span></p>" +
            '<p class="ch-sub">' + esc(co.summary) + "</p>" +
            "</header>" +
            '<div class="guide">' +
            '<div class="guide-list" role="tablist" aria-label="' + esc(co.short) + ' projects" aria-orientation="vertical">' +
            co.programmes.map(function (p, i) {
                return '<button class="guide-tab" type="button" role="tab" id="' + co.id + "-tab-" + i + '"' +
                    ' aria-controls="' + co.id + '-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' +
                    '<span class="tab-slot">' + esc(p.slot) + "</span>" +
                    '<span class="tab-title">' + esc(p.title) + "</span>" +
                    '<span class="tab-genre">' + esc(p.genre) + "</span>" +
                    "</button>";
            }).join("") +
            "</div>" +
            '<div class="guide-panel" role="tabpanel" id="' + co.id + '-panel" tabindex="0"></div>' +
            "</div>";

        var tabs = $$(".guide-tab", host);
        var panel = $(".guide-panel", host);

        function show(i, focus) {
            var p = co.programmes[i];
            tabs.forEach(function (t, j) {
                t.setAttribute("aria-selected", String(i === j));
                t.tabIndex = i === j ? 0 : -1;
            });
            panel.setAttribute("aria-labelledby", tabs[i].id);
            panel.innerHTML =
                '<p class="panel-count">' + (i + 1) + " of " + n + "</p>" +
                '<h3 class="panel-title">' + esc(p.title) + "</h3>" +
                '<p class="panel-meta"><span class="slot">' + esc(p.slot) + "</span><span>" + esc(p.genre) + "</span></p>" +
                '<p class="panel-synopsis">' + esc(p.synopsis) + "</p>" +
                '<ul class="panel-highlights">' + p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
                '<ul class="stack-list" aria-label="Built with">' + p.stack.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
            if (!reduceMotion) {
                panel.classList.remove("is-switching");
                void panel.offsetWidth; // restart the animation
                panel.classList.add("is-switching");
            }
            if (focus) {
                tabs[i].focus();
                tabs[i].scrollIntoView({ block: "nearest", inline: "nearest" });
            }
        }

        tabs.forEach(function (t, i) {
            t.addEventListener("click", function () { show(i, false); });
            t.addEventListener("keydown", function (e) {
                var next = null;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
                else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
                else if (e.key === "Home") next = 0;
                else if (e.key === "End") next = n - 1;
                if (next !== null) { e.preventDefault(); show(next, true); }
            });
        });
        show(0, false);
    });

    /* ---------- Career schedule (EPG) ---------- */
    var RANGE_START = new Date("2021-01-01"), RANGE_END = new Date("2027-01-01");
    var CATEGORY_HUES = {
        Mobile: "#2fcf73", Web: "#4d8bff", "Developer tools": "#26c6da",
        "AI & data": "#b07cff", Games: "#ffa630", "Hardware & systems": "#ff6b6b"
    };

    function pos(d) {
        var p = (new Date(d) - RANGE_START) / (RANGE_END - RANGE_START);
        return Math.min(1, Math.max(0, p));
    }

    var epg = $("#epg");
    var years = "";
    for (var y = RANGE_START.getFullYear(); y < RANGE_END.getFullYear(); y++) {
        years += '<span class="epg-year" style="left:' + (pos(y + "-01-01") * 100) + '%">' + y + "</span>";
    }

    var careerBlocks = D.companies.slice().sort(function (a, b) { return new Date(a.start) - new Date(b.start); }).map(function (co) {
        var l = pos(co.start), r = pos(co.end || now);
        return '<a class="epg-block' + (co.live ? " is-live" : "") + '" href="#ch-' + co.channel + '" data-tune="' + co.channel + '"' +
            ' style="left:' + (l * 100) + "%;width:" + ((r - l) * 100) + '%">' +
            '<span class="epg-title">' + esc(co.short) + "</span>" +
            '<span class="epg-meta">' + monthYear(co.start) + " – " + (co.end ? monthYear(co.end) : "now") + "</span></a>";
    }).join("");

    epg.innerHTML =
        '<div class="epg-row epg-years" aria-hidden="true"><div class="epg-label"></div><div class="epg-lane">' + years + "</div></div>" +
        '<div class="epg-row"><div class="epg-label">Jobs<small>Full-time</small></div><div class="epg-lane">' + careerBlocks + "</div></div>" +
        '<div class="epg-row"><div class="epg-label">Side projects<small>Last updated</small></div><div class="epg-lane" id="epg-lab"></div></div>' +
        '<div class="epg-now" style="left:calc(var(--epg-label) + (100% - var(--epg-label)) * ' + pos(now) + ')"><span>Now</span></div>';

    var epgWrap = $(".epg-wrap");
    epgWrap.scrollLeft = epgWrap.scrollWidth;

    /* ---------- Skills ---------- */
    $("#lineup").innerHTML = D.stack.map(function (b) {
        return "<div><dt>" + esc(b.band) + "</dt><dd>" + b.items.map(esc).join(", ") + "</dd></div>";
    }).join("");

    /* ---------- Side projects (projects.json) ---------- */
    var listings = $("#listings");
    var filtersEl = $("#lab-filters");
    var CATEGORY_ORDER = ["Mobile", "Web", "Developer tools", "AI & data", "Games", "Hardware & systems"];

    function renderListings(items) {
        listings.innerHTML = items.map(function (p) {
            // The whole row opens the repo; the demo link sits above it
            return '<li class="listing" style="--hue:' + (CATEGORY_HUES[p.category] || "#888") + '">' +
                '<span class="l-when"><time datetime="' + esc(p.updated) + '">' + monthYear(p.updated) + "</time></span>" +
                '<span class="l-main"><span class="l-title">' +
                '<a class="l-link" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.name) +
                '<span class="visually-hidden"> (source on GitHub)</span></a>' +
                (p.featured ? '<span class="l-featured">Featured</span>' : "") + "</span>" +
                '<p class="l-desc">' + esc(p.description) + "</p>" +
                (p.demo ? '<a class="l-demo" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + esc(p.demoLabel || "Live demo") +
                    '<span class="visually-hidden"> for ' + esc(p.name) + "</span></a>" : "") +
                "</span>" +
                '<span class="l-lang">' + esc(p.language) + "</span>" +
                '<span class="l-cat">' + esc(p.category) + "</span>" +
                "</li>";
        }).join("");
    }

    fetch("projects.json")
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (data) {
            var all = data.projects.slice().sort(function (a, b) {
                return (b.featured - a.featured) || (new Date(b.updated) - new Date(a.updated));
            });

            // Filters
            var counts = {};
            all.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
            var cats = CATEGORY_ORDER.filter(function (c) { return counts[c]; })
                .concat(Object.keys(counts).filter(function (c) { return CATEGORY_ORDER.indexOf(c) < 0; }));
            filtersEl.innerHTML = ['<button class="filter" type="button" data-cat="all" aria-pressed="true">All<span class="count">' + all.length + "</span></button>"]
                .concat(cats.map(function (c) {
                    return '<button class="filter" type="button" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(c) + '<span class="count">' + counts[c] + "</span></button>";
                })).join("");
            filtersEl.addEventListener("click", function (e) {
                var btn = e.target.closest(".filter");
                if (!btn) return;
                var cat = btn.getAttribute("data-cat");
                $$(".filter", filtersEl).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
                renderListings(cat === "all" ? all : all.filter(function (p) { return p.category === cat; }));
            });
            renderListings(all);

            // Squares on the career schedule
            var lane = $("#epg-lab");
            lane.innerHTML = all.map(function (p, i) {
                return '<a class="epg-dot" href="' + esc(p.url) + '" target="_blank" rel="noopener"' +
                    ' title="' + esc(p.name + ", updated " + monthYear(p.updated)) + '" aria-label="' + esc(p.name) + '"' +
                    ' style="left:' + (pos(p.updated) * 100) + "%;top:" + (14 + (i % 4) * 16) + "px;--hue:" + (CATEGORY_HUES[p.category] || "#888") + '"></a>';
            }).join("");
        })
        .catch(function () {
            listings.innerHTML = '<li class="listings-status">The project list did not load. ' +
                'If you opened this file straight from disk, serve the folder instead (for example <code>python3 -m http.server</code>). ' +
                'You can also browse everything on <a href="' + D.profile.github + '?tab=repositories">GitHub</a>.</li>';
        });

    /* ---------- Channel tuning ---------- */
    var channels = $$(".channel");
    var byCh = {};
    channels.forEach(function (s) { byCh[s.getAttribute("data-ch")] = s; });
    var order = channels.map(function (s) { return s.getAttribute("data-ch"); });
    var current = "01";
    var nowCh = $("#now-ch");
    var keys = $$(".channel-keys a");
    var led = $("#led");
    var knob = $("#knob");
    var scroller = $("#main");
    var screen = $("#screen");
    var tv = $("#tv");

    function setCurrent(ch) {
        current = ch;
        keys.forEach(function (a) {
            if (a.getAttribute("data-tune") === ch) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
        });
        nowCh.innerHTML = '<span class="strip-pre">CH </span>' + ch + " " + esc(byCh[ch].getAttribute("data-name"));
        led.textContent = ch;
        // The knob sweeps from -150deg (first channel) to +150deg (last channel)
        var idx = order.indexOf(ch);
        knob.style.setProperty("--knob-angle", (order.length > 1 ? -150 + idx * (300 / (order.length - 1)) : 0) + "deg");
    }

    /* ---------- Power ---------- */
    var powerBtn = $("#power");
    var poweredOn = true;
    var bootTimer;

    function endBoot() { screen.classList.remove("is-booting"); }

    function boot() {
        endBoot();
        if (reduceMotion) return;
        void screen.offsetWidth; // restart the animation
        screen.classList.add("is-booting");
        clearTimeout(bootTimer);
        bootTimer = setTimeout(endBoot, 1050);
    }

    function setPower(on) {
        if (on === poweredOn) return;
        poweredOn = on;
        powerBtn.setAttribute("aria-pressed", String(on));
        tv.classList.toggle("is-standby", !on);
        scroller.inert = !on;
        if (on) {
            screen.classList.remove("is-off");
            boot();
        } else {
            screen.classList.remove("is-booting", "is-tuning");
            screen.classList.add("is-off");
        }
    }
    powerBtn.addEventListener("click", function () { setPower(!poweredOn); });
    bootTimer = setTimeout(endBoot, reduceMotion ? 0 : 1050);

    var osd = $("#osd"), osdNum = $("#osd-num"), osdName = $("#osd-name"), osdTimer;
    function showOsd(ch) {
        osdNum.textContent = ch;
        osdName.textContent = byCh[ch].getAttribute("data-name");
        osd.classList.add("show");
        clearTimeout(osdTimer);
        osdTimer = setTimeout(function () { osd.classList.remove("show"); }, 1500);
    }

    var canvas = $("#static"), ctx = canvas.getContext("2d");
    var noise = ctx.createImageData(canvas.width, canvas.height);
    function playStatic(ms) {
        var start = performance.now();
        canvas.classList.add("on");
        (function frame(t) {
            var px = noise.data;
            for (var i = 0; i < px.length; i += 4) {
                var v = Math.random() * 255 | 0;
                px[i] = px[i + 1] = px[i + 2] = v;
                px[i + 3] = 255;
            }
            ctx.putImageData(noise, 0, 0);
            if (t - start < ms) requestAnimationFrame(frame);
            else canvas.classList.remove("on");
        })(start);
    }

    var tuningTimer;
    function tune(ch) {
        var section = byCh[ch];
        if (!section) return;
        if (!poweredOn) setPower(true);
        showOsd(ch);
        // The picture loses vertical hold for a moment
        if (!reduceMotion && !screen.classList.contains("is-booting")) {
            screen.classList.remove("is-tuning");
            void screen.offsetWidth;
            screen.classList.add("is-tuning");
            clearTimeout(tuningTimer);
            tuningTimer = setTimeout(function () { screen.classList.remove("is-tuning"); }, 300);
        }
        var fromPanel = document.activeElement && document.activeElement.closest && document.activeElement.closest(".panel");
        var jump = function () {
            section.scrollIntoView({ behavior: "instant", block: "start" });
            setCurrent(ch);
            // Panel users keep focus on the button they pressed; everyone else lands on the channel
            if (!fromPanel) {
                section.setAttribute("tabindex", "-1");
                section.focus({ preventScroll: true });
            }
            if (history.replaceState) history.replaceState(null, "", "#ch-" + ch);
        };
        if (reduceMotion) { jump(); return; }
        playStatic(240);
        setTimeout(jump, 80); // jump while the screen is full of static
    }

    document.addEventListener("click", function (e) {
        var link = e.target.closest("[data-tune]");
        if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        tune(link.getAttribute("data-tune"));
    });

    document.addEventListener("keydown", function (e) {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        var t = e.target;
        if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        var idx = order.indexOf(current);
        if (/^[1-9]$/.test(e.key) && byCh["0" + e.key]) tune("0" + e.key);
        else if (e.key === "j" || e.key === "J") tune(order[Math.min(order.length - 1, idx + 1)]);
        else if (e.key === "k" || e.key === "K") tune(order[Math.max(0, idx - 1)]);
    });

    function step(delta) {
        var idx = order.indexOf(current);
        tune(order[(idx + delta + order.length) % order.length]);
    }
    knob.addEventListener("click", function () { step(1); });
    $("#ch-up").addEventListener("click", function () { step(1); });
    $("#ch-down").addEventListener("click", function () { step(-1); });

    // Follow normal scrolling quietly (no static, no OSD)
    var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            if (en.isIntersecting) setCurrent(en.target.getAttribute("data-ch"));
        });
    }, { root: scroller, rootMargin: "-35% 0px -60% 0px" });
    channels.forEach(function (s) { spy.observe(s); });
    setCurrent("01");

    // Old links (#work, #experience …) and deep links land on the right channel
    var legacy = { "#work": "06", "#services": "03", "#experience": "02", "#stack": "05", "#highlights": "01" };
    var hash = location.hash;
    var target = legacy[hash] || (/^#ch-0\d$/.test(hash) ? hash.slice(4) : null);
    if (target && byCh[target]) {
        requestAnimationFrame(function () {
            byCh[target].scrollIntoView({ behavior: "instant", block: "start" });
            setCurrent(target);
        });
    }
})();
