/* Succeed Lawani — main.js
   All interactivity for the portfolio: nav, theme, tabs, accordion,
   audio synth player, lookbook, filters, project modal, brief form. */
(function () {
  "use strict";

  /* ---------- Config ---------- */
  var CONFIG = {
    email: "hello@succeedlawani.com",
    phone: "+2348134781588",
    whatsapp: "https://wa.me/2348134781588",
    socials: {
      instagram: "https://www.instagram.com/",
      tiktok: "https://www.tiktok.com/",
      soundcloud: "https://soundcloud.com/",
      behance: "https://www.behance.net/"
    }
  };

  document.querySelectorAll("[data-config-email]").forEach(function (a) {
    a.textContent = CONFIG.email;
    a.href = "mailto:" + CONFIG.email;
  });
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var key = a.getAttribute("data-social");
    if (CONFIG.socials[key]) a.href = CONFIG.socials[key];
  });

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2600);
  }

  /* ---------- Footer year ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header scroll state + scroll progress + floating top ---------- */
  var header = $("#siteHeader");
  var progress = $("#scrollProgress");
  var floatingTop = $("#floatingTop");

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (floatingTop) floatingTop.classList.toggle("is-visible", y > 700);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (floatingTop) floatingTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  var menuToggle = $("#menuToggle"), mobileMenu = $("#mobileMenu");
  function setMenu(open) {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }
  }
  if (menuToggle) menuToggle.addEventListener("click", function () {
    setMenu(!mobileMenu.classList.contains("is-open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- Smooth anchor links ---------- */
  $$("a.smooth-link[href^='#']").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = $(id);
      if (!target) return;
      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Active nav link ---------- */
  var navLinks = $$("[data-nav-link]");
  var mobileNavLinks = $$(".mobile-nav a");
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var id = en.target.getAttribute("data-section");
      navLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("data-nav-link") === id); });
      mobileNavLinks.forEach(function (l) {
        l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("[data-section]").forEach(function (s) { sectionObserver.observe(s); });

  /* ---------- Theme toggle ---------- */
  var themeToggle = $("#themeToggle");
  function applyTheme(inverted) {
    document.documentElement.classList.toggle("invert", inverted);
    try {
      if (inverted) localStorage.setItem("sl-theme", "inverted");
      else localStorage.removeItem("sl-theme");
    } catch (e) {}
    if (themeToggle) themeToggle.setAttribute("aria-pressed", String(inverted));
  }
  if (themeToggle) themeToggle.addEventListener("click", function () {
    applyTheme(!document.documentElement.classList.contains("invert"));
  });

  /* ---------- Reveal on scroll ---------- */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObserver.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  $$("[data-reveal]").forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Magnetic buttons (desktop) ---------- */
  if (window.matchMedia("(hover: hover) and (min-width: 961px)").matches && !reduceMotion) {
    $$(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18;
        var y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.transform = "translate(" + x + "px," + y + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------- Story chapters ---------- */
  var CHAPTERS = [
    {
      tag: "LESSON ONE / DIGITAL MARKETING",
      title: "Before anything else,<br>earn the pause.",
      text: "Before anyone buys, streams, or wears what you make, they have to stop. Marketing taught me how to earn that pause—through clarity, timing, and a message sharp enough to cut through the noise.",
      link: "#marketing", linkLabel: "Explore the marketing chapter"
    },
    {
      tag: "LESSON TWO / MUSIC",
      title: "People forget facts.<br>They keep feelings.",
      text: "A melody can say in four bars what a paragraph cannot. Music taught me that emotion is the fastest language there is—and that the space between notes carries as much meaning as the notes themselves.",
      link: "#music", linkLabel: "Explore the music chapter"
    },
    {
      tag: "LESSON THREE / FASHION",
      title: "Identity is the message.<br>Style is the delivery.",
      text: "Fashion taught me that what people wear is a sentence they speak without opening their mouths. Silhouette, texture, and contrast are vocabulary—and consistency turns an outfit into a signature.",
      link: "#fashion", linkLabel: "Explore the fashion chapter"
    }
  ];
  var chapterTabs = $$(".chapter-tab");
  var chapterPanel = $("#chapterPanel");
  var chapterDots = $$(".chapter-progress span");
  chapterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () { selectChapter(+tab.getAttribute("data-chapter")); });
  });
  function selectChapter(i) {
    var d = CHAPTERS[i];
    if (!d) return;
    chapterTabs.forEach(function (t, j) {
      var on = j === i;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    chapterDots.forEach(function (dot, j) { dot.classList.toggle("is-active", j === i); });
    if (!chapterPanel) return;
    chapterPanel.classList.add("is-switching");
    setTimeout(function () {
      $("#chapterTag").textContent = d.tag;
      $("#chapterTitle").innerHTML = d.title;
      $("#chapterText").textContent = d.text;
      var link = $("#chapterLink");
      link.setAttribute("href", d.link);
      link.innerHTML = d.linkLabel + ' <span>&rarr;</span>';
      chapterPanel.classList.remove("is-switching");
    }, 180);
  }

  /* ---------- Marketing lab tabs ---------- */
  var MARKETING = [
    {
      code: "01 / CORE POSITION",
      title: "Find the sharpest truth.",
      text: "A strong brand shouldn't need to explain itself twice. I define who you're for, why you matter, and what makes your voice impossible to confuse with anyone else's.",
      tags: ["Brand narrative", "Audience insight", "Voice & tone"],
      readout: "CLARITY OVER CLUTTER",
      meters: [["DISTINCTION", 92], ["RELEVANCE", 86], ["MEMORY", 90]]
    },
    {
      code: "02 / CAMPAIGN ENERGY",
      title: "Build moments, not just ads.",
      text: "Campaigns work when they feel like events. Teasers, drops, countdowns, and story arcs that turn a launch into something people watch, share, and remember.",
      tags: ["Launch narrative", "Creative direction", "Rollout plan"],
      readout: "MOMENTUM BY DESIGN",
      meters: [["IMPACT", 94], ["REACH", 88], ["RECALL", 91]]
    },
    {
      code: "03 / SYSTEM THINKING",
      title: "Make consistency feel alive.",
      text: "Great content isn't a lucky post—it's a system. Pillars, formats, and rhythms that keep a brand recognisable across every platform without ever feeling repetitive.",
      tags: ["Content pillars", "Editorial calendar", "Format design"],
      readout: "SYSTEMS WITH SOUL",
      meters: [["CONSISTENCY", 93], ["FLEXIBILITY", 85], ["GROWTH", 89]]
    }
  ];
  var marketingTabs = $$("[data-marketing-tab]");
  var marketingPanel = $(".marketing-panel");
  marketingTabs.forEach(function (tab) {
    tab.addEventListener("click", function () { selectMarketing(+tab.getAttribute("data-marketing-tab")); });
  });
  function selectMarketing(i) {
    var d = MARKETING[i];
    if (!d) return;
    marketingTabs.forEach(function (t, j) {
      var on = j === i;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    if (!marketingPanel) return;
    marketingPanel.classList.add("is-switching");
    setTimeout(function () {
      $("#marketingCode").textContent = d.code;
      $("#marketingTitle").textContent = d.title;
      $("#marketingText").textContent = d.text;
      $("#marketingTags").innerHTML = d.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("");
      d.meters.forEach(function (m, j) {
        $("#meterLabel" + (j + 1)).textContent = m[0];
        $("#meter" + (j + 1)).style.width = m[1] + "%";
      });
      var readout = $("#signalReadout");
      if (readout) readout.textContent = d.readout;
      marketingPanel.classList.remove("is-switching");
    }, 180);
  }

  /* ---------- Services accordion ---------- */
  $$(".accordion-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".accordion-item");
      var isOpen = item.classList.contains("is-open");
      $$(".accordion-item").forEach(function (it) {
        it.classList.remove("is-open");
        $(".accordion-trigger", it).setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Audio engine (Web Audio synth) ---------- */
  var TRACKS = [
    { name: "Night Drive",  bpm: 96,  root: 41.20, /* E1 */ mode: "drive"  },
    { name: "Velvet Static",bpm: 76,  root: 55.00, /* A1 */ mode: "velvet" },
    { name: "Afterhours",   bpm: 112, root: 49.00, /* G1 */ mode: "hours"  }
  ];
  var audio = {
    ctx: null, master: null, analyser: null, filter: null,
    playing: false, track: 0, timer: null, step: 0, startedAt: 0, elapsed: 0,
    noiseBuf: null
  };

  function ensureCtx() {
    if (audio.ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    audio.ctx = new AC();
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = 0.55;
    audio.filter = audio.ctx.createBiquadFilter();
    audio.filter.type = "lowpass";
    audio.filter.frequency.value = 18000;
    audio.analyser = audio.ctx.createAnalyser();
    audio.analyser.fftSize = 128;
    audio.master.connect(audio.filter);
    audio.filter.connect(audio.analyser);
    audio.analyser.connect(audio.ctx.destination);
    // shared noise buffer for hats
    var len = audio.ctx.sampleRate * 0.12;
    audio.noiseBuf = audio.ctx.createBuffer(1, len, audio.ctx.sampleRate);
    var data = audio.noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }

  function tone(freq, t, dur, type, vol, dest) {
    var o = audio.ctx.createOscillator(), g = audio.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || audio.master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function hat(t, vol) {
    var src = audio.ctx.createBufferSource();
    src.buffer = audio.noiseBuf;
    var hp = audio.ctx.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = 7000;
    var g = audio.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(hp); hp.connect(g); g.connect(audio.master);
    src.start(t); src.stop(t + 0.08);
  }

  function kick(t) {
    var o = audio.ctx.createOscillator(), g = audio.ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(0.9, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g); g.connect(audio.master);
    o.start(t); o.stop(t + 0.25);
  }

  // scale intervals per track mood (semitone offsets)
  var SCALES = {
    drive:  [0, 3, 5, 7, 10, 12, 15],   // minor pent — late-night pulse
    velvet: [0, 2, 4, 7, 9, 12, 14],    // major pent — warm, weightless
    hours:  [0, 2, 3, 7, 8, 12, 14]    // bluesy — nocturnal motion
  };
  var BASS_PATTERNS = {
    drive:  [0, null, 0, null, 3, null, 0, null, 5, null, 0, null, 3, null, 7, null],
    velvet: [0, null, null, null, 4, null, null, null, 2, null, null, null, 5, null, null, null],
    hours:  [0, 0, null, 0, null, 0, 3, null, 0, 0, null, 5, null, 3, 2, null]
  };

  function scheduleStep(step, t) {
    var trk = TRACKS[audio.track];
    var scale = SCALES[trk.mode], bass = BASS_PATTERNS[trk.mode];
    var stepDur = 60 / trk.bpm / 4; // 16th notes
    var root = trk.root;
    // kick on quarters for drive/hours
    if (trk.mode !== "velvet" && step % 4 === 0) kick(t);
    if (trk.mode === "velvet" && step % 8 === 0) kick(t);
    // hats on offbeats
    if (trk.mode === "hours" ? step % 2 === 1 : step % 4 === 2) hat(t, trk.mode === "velvet" ? 0.05 : 0.1);
    // bass
    var b = bass[step % 16];
    if (b !== null) {
      var semi = scale[b % scale.length] + 12 * Math.floor(b / scale.length);
      var f = root * Math.pow(2, semi / 12);
      tone(f, t, stepDur * (trk.mode === "velvet" ? 3.4 : 1.7), trk.mode === "velvet" ? "sine" : "sawtooth",
           trk.mode === "velvet" ? 0.20 : 0.16);
    }
    // sparkle pad every 2 bars
    if (step % 32 === 0) {
      [0, 2, 4].forEach(function (idx) {
        var semi = scale[idx] + 24;
        tone(root * Math.pow(2, semi / 12), t, stepDur * 26, "triangle", 0.035);
      });
    }
  }

  function schedulerTick() {
    if (!audio.playing) return;
    var trk = TRACKS[audio.track];
    var stepDur = 60 / trk.bpm / 4;
    var now = audio.ctx.currentTime;
    while (audio.startedAt + (audio.step + 1) * stepDur < now + 0.14) {
      scheduleStep(audio.step % 16, audio.startedAt + audio.step * stepDur);
      audio.step++;
    }
  }

  /* ---------- Player UI ---------- */
  var deckPlay = $("#deckPlay"), deckNext = $("#deckNext"), studioPlay = $("#studioPlay");
  var deckPlayLabel = $("#deckPlayLabel"), deckPlaySymbol = $(".deck-play-symbol");
  var trackTitle = $("#trackTitle"), trackTime = $("#trackTime");
  var miniPlayer = $("#miniPlayer"), miniToggle = $("#miniToggle"), miniClose = $("#miniClose");
  var miniTrackTitle = $("#miniTrackTitle");
  var trackItems = $$(".track-item");
  var timeTimer = null;

  function fmt(s) {
    s = Math.max(0, Math.floor(s));
    return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
  }

  function updateTrackUI() {
    var name = TRACKS[audio.track].name;
    if (trackTitle) trackTitle.textContent = name;
    if (miniTrackTitle) miniTrackTitle.textContent = name;
    if (deckPlay) deckPlay.setAttribute("aria-label", (audio.playing ? "Pause " : "Play ") + name);
    if (deckPlayLabel) deckPlayLabel.textContent = audio.playing ? "Pause sketch" : "Play sketch";
    if (deckPlaySymbol) deckPlaySymbol.textContent = audio.playing ? "❚❚" : "▶";
    if (miniToggle) miniToggle.textContent = audio.playing ? "Pause" : "Play";
    trackItems.forEach(function (it, j) {
      var on = j === audio.track;
      it.classList.toggle("is-active", on);
      it.setAttribute("aria-pressed", String(on));
    });
    document.body.classList.toggle("audio-playing", audio.playing);
  }

  function updateMiniVisibility() {
    if (!miniPlayer) return;
    var show = audio.ctx !== null;
    miniPlayer.classList.toggle("is-visible", show);
    miniPlayer.setAttribute("aria-hidden", String(!show));
    document.body.classList.toggle("audio-dock-visible", show);
  }

  function startTimer() {
    stopTimer();
    timeTimer = setInterval(function () {
      if (audio.playing && trackTime) {
        audio.elapsed += 0.25;
        trackTime.textContent = fmt(audio.elapsed);
      }
    }, 250);
  }
  function stopTimer() { if (timeTimer) { clearInterval(timeTimer); timeTimer = null; } }

  function play() {
    ensureCtx();
    if (audio.ctx.state === "suspended") audio.ctx.resume();
    if (audio.playing) return;
    audio.playing = true;
    audio.startedAt = audio.ctx.currentTime + 0.06;
    audio.step = 0;
    audio.timer = setInterval(schedulerTick, 40);
    startTimer();
    updateTrackUI();
    updateMiniVisibility();
  }

  function pause() {
    audio.playing = false;
    if (audio.timer) { clearInterval(audio.timer); audio.timer = null; }
    stopTimer();
    updateTrackUI();
  }

  function stopAll() {
    pause();
    audio.elapsed = 0;
    if (trackTime) trackTime.textContent = "00:00";
    updateMiniVisibility();
  }

  function selectTrack(i, autoplay) {
    var wasPlaying = audio.playing;
    audio.track = i;
    audio.elapsed = 0;
    if (trackTime) trackTime.textContent = "00:00";
    if (wasPlaying || autoplay) {
      if (audio.playing) pause();
      play();
    } else {
      updateTrackUI();
    }
  }

  function nextTrack() { selectTrack((audio.track + 1) % TRACKS.length, audio.playing); }

  if (deckPlay) deckPlay.addEventListener("click", function () { audio.playing ? pause() : play(); });
  if (studioPlay) studioPlay.addEventListener("click", function () { audio.playing ? pause() : play(); });
  if (miniToggle) miniToggle.addEventListener("click", function () { audio.playing ? pause() : play(); });
  if (miniClose) miniClose.addEventListener("click", stopAll);
  if (deckNext) deckNext.addEventListener("click", nextTrack);
  trackItems.forEach(function (it) {
    it.addEventListener("click", function () { selectTrack(+it.getAttribute("data-track"), audio.playing); });
  });

  /* ---------- Waveform canvas ---------- */
  var canvas = $("#waveformCanvas");
  if (canvas) {
    var ctx2d = canvas.getContext("2d");
    var barData = new Uint8Array(64);
    (function drawWave() {
      requestAnimationFrame(drawWave);
      var w = canvas.width, h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);
      var fg = getComputedStyle(document.body).color;
      ctx2d.fillStyle = fg;
      if (audio.analyser && audio.playing) {
        audio.analyser.getByteFrequencyData(barData);
        var bars = 48, bw = w / bars;
        for (var i = 0; i < bars; i++) {
          var v = barData[Math.floor(i * barData.length / bars)] / 255;
          var bh = Math.max(2, v * (h - 12));
          ctx2d.fillRect(i * bw + bw * 0.22, (h - bh) / 2, bw * 0.56, bh);
        }
      } else {
        ctx2d.globalAlpha = 0.35;
        for (var j = 0; j < 48; j++) {
          var bh2 = 3 + Math.abs(Math.sin(j * 0.55)) * 7;
          ctx2d.fillRect(j * (w / 48) + 2, (h - bh2) / 2, (w / 48) * 0.5, bh2);
        }
        ctx2d.globalAlpha = 1;
      }
    })();
  }

  /* ---------- Fashion lookbook ---------- */
  var LOOKS = [
    {
      img: "images/fashion-editorial.webp", alt: "Avant-garde black and white fashion look concept",
      counter: "01 / 03", kicker: "LOOK 01 / STRUCTURE", title: "Monolith",
      story: "Sculptural layers, sharp proportions, and an absence of unnecessary colour. Monolith is about quiet presence—the kind that enters a room before its wearer says a word.",
      tags: ["Editorial direction", "Silhouette", "Monochrome"], project: "monolith"
    },
    {
      img: "images/fashion-runway.webp", alt: "Geometric black and white runway styling concept",
      counter: "02 / 03", kicker: "LOOK 02 / GEOMETRY", title: "Form / Motion",
      story: "Angles in dialogue with movement. Form / Motion studies how tailoring behaves when the body starts to move—structure bending, never breaking.",
      tags: ["Capsule concept", "Tailoring", "Movement study"], project: "form-motion"
    },
    {
      img: "images/fashion-motion.webp", alt: "Dramatic fashion silhouette in motion concept",
      counter: "03 / 03", kicker: "LOOK 03 / VELOCITY", title: "Velocity",
      story: "Blur as a design material. Velocity captures the split second where an outfit stops being clothing and becomes an image—speed frozen into silhouette.",
      tags: ["Motion capture", "Contrast", "Visual identity"], project: "form-motion"
    }
  ];
  var lookStage = $("#lookStage"), lookImage = $("#lookImage");
  var lookTabs = $$(".look-tab");
  var lookPrev = $("#lookPrev"), lookNextBtn = $("#lookNext"), lookNotesBtn = $("#lookNotesBtn");
  var currentLook = 0;

  function selectLook(i) {
    currentLook = (i + LOOKS.length) % LOOKS.length;
    var d = LOOKS[currentLook];
    lookTabs.forEach(function (t, j) {
      var on = j === currentLook;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    if (lookStage) lookStage.classList.add("is-changing");
    setTimeout(function () {
      if (lookImage) { lookImage.src = d.img; lookImage.alt = d.alt; }
      $("#lookCounter").textContent = d.counter;
      $("#lookKicker").textContent = d.kicker;
      $("#lookTitle").textContent = d.title;
      $("#lookStory").textContent = d.story;
      $("#lookTags").innerHTML = d.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("");
      if (lookNotesBtn) lookNotesBtn.setAttribute("data-project-open", d.project);
      if (lookStage) lookStage.classList.remove("is-changing");
    }, 220);
  }
  lookTabs.forEach(function (t) { t.addEventListener("click", function () { selectLook(+t.getAttribute("data-look")); }); });
  if (lookPrev) lookPrev.addEventListener("click", function () { selectLook(currentLook - 1); });
  if (lookNextBtn) lookNextBtn.addEventListener("click", function () { selectLook(currentLook + 1); });

  /* ---------- Project modal ---------- */
  var PROJECTS = {
    "signal-noise": {
      category: "MARKETING / CAMPAIGN SYSTEM",
      title: "Signal / Noise",
      subtitle: "A campaign framework for brands tired of being background static.",
      story: "Signal / Noise started as a question: what would marketing look like if every asset had to earn its place? The concept pairs stripped-back visuals with one unapologetic message per touchpoint—teasers that say less, posters that hit harder, and a rollout rhythm built around anticipation rather than volume.",
      deliverables: ["Campaign narrative", "Visual identity system", "Rollout calendar", "Copy framework"],
      image: "images/campaign-signal.webp", interest: "Digital Marketing"
    },
    "night-drive": {
      category: "MUSIC / SONIC IDENTITY",
      title: "Night Drive",
      subtitle: "A sonic world built for the hours when the city gets quiet.",
      story: "Night Drive is a self-initiated study in mood: low-slung bass, neon-lit pads, and artwork that treats the city at night as a character. The concept spans cover art, a visualiser language, and rollout teasers designed to make a single feel like a film.",
      deliverables: ["Sonic moodboard", "Cover art direction", "Visualiser concept", "Rollout teasers"],
      image: "images/campaign-night-drive.webp", interest: "Music"
    },
    "monolith": {
      category: "FASHION / EDITORIAL DIRECTION",
      title: "Monolith",
      subtitle: "An editorial study of quiet presence and sculptural form.",
      story: "Monolith explores what happens when fashion removes colour and noise entirely. Layered black-on-black textures, architectural proportions, and negative space turn each frame into a monument. The direction covers styling, casting mood, set design, and the rhythm of the final edit.",
      deliverables: ["Creative direction", "Styling concept", "Set & lighting mood", "Editorial sequencing"],
      image: "images/fashion-editorial.webp", interest: "Fashion"
    },
    "afterhours": {
      category: "MUSIC / RELEASE WORLD",
      title: "Afterhours",
      subtitle: "A release concept for the tracks that only make sense after midnight.",
      story: "Afterhours treats a release as an event with a before and after: cryptic voicemail teasers, a listening-session visual language, and artwork shot in one continuous night. Every asset is timestamped—because the concept only works if you feel the clock.",
      deliverables: ["Release narrative", "Artwork system", "Teaser scripts", "Event visual language"],
      image: "images/music-mic.webp", interest: "Music"
    },
    "form-motion": {
      category: "FASHION / CAPSULE NARRATIVE",
      title: "Form / Motion",
      subtitle: "A capsule concept where tailoring is designed to be seen moving.",
      story: "Form / Motion flips the editorial process: instead of shooting stillness and hoping for dynamism, every look was sketched mid-gesture first. The result is a capsule and lookbook built around drape, stride, and turn—clothing choreographed like a dance.",
      deliverables: ["Capsule concept", "Lookbook direction", "Casting mood", "Movement storyboard"],
      image: "images/fashion-runway.webp", interest: "Fashion"
    },
    "culture-motion": {
      category: "MARKETING / CONTENT WORLD",
      title: "Culture in Motion",
      subtitle: "A content system that keeps a brand fluent in culture without chasing it.",
      story: "Culture in Motion is a repeatable content engine: weekly formats that blend brand story with the moments people are already talking about. It pairs an editorial calendar with modular visual templates so the brand can react in hours—without ever sounding off-voice.",
      deliverables: ["Content pillars", "Format library", "Editorial calendar", "Voice guidelines"],
      image: "images/marketing-workspace.webp", interest: "Digital Marketing"
    }
  };

  var modal = $("#projectModal");
  var lastFocused = null;
  function openModal(key) {
    var d = PROJECTS[key];
    if (!d || !modal) return;
    $("#modalCategory").textContent = d.category;
    $("#modalTitle").textContent = d.title;
    $("#modalSubtitle").textContent = d.subtitle;
    $("#modalStory").textContent = d.story;
    $("#modalImage").src = d.image;
    $("#modalImage").alt = d.title + " concept visual";
    $("#modalDeliverables").innerHTML = d.deliverables.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    $("#modalContactBtn").setAttribute("data-interest", d.interest);
    lastFocused = document.activeElement;
    document.body.classList.add("modal-open");
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  }
  function closeModal() {
    if (!modal) return;
    document.body.classList.remove("modal-open");
    if (typeof modal.close === "function" && modal.open) modal.close();
    else modal.removeAttribute("open");
    if (lastFocused) lastFocused.focus();
  }
  $$("[data-project-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.getAttribute("data-project-open")); });
  });
  if (modal) {
    var modalClose = $("#modalClose");
    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.open) closeModal(); });
    var modalContact = $("#modalContactBtn");
    if (modalContact) modalContact.addEventListener("click", function () {
      var interest = modalContact.getAttribute("data-interest");
      closeModal();
      if (interest) preselectInterest(interest);
      var contact = $("#contact");
      if (contact) contact.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Work filters ---------- */
  var filterBtns = $$(".filter-btn");
  var filterStatus = $("#filterStatus");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      var shown = 0, total = 0;
      $$(".project-card").forEach(function (card) {
        total++;
        var match = f === "all" || card.getAttribute("data-category") === f;
        card.hidden = !match;
        if (match) shown++;
      });
      if (filterStatus) {
        filterStatus.textContent = f === "all"
          ? "Showing all " + total + " concept projects."
          : "Showing " + shown + " " + f + " concept project" + (shown === 1 ? "" : "s") + ".";
      }
    });
  });

  /* ---------- Brief form ---------- */
  function preselectInterest(value) {
    var input = document.querySelector('input[name="interest"][value="' + value + '"]');
    if (input) input.checked = true;
  }
  $$("[data-interest]").forEach(function (a) {
    a.addEventListener("click", function () {
      var v = a.getAttribute("data-interest");
      if (v) preselectInterest(v);
    });
  });

  var briefForm = $("#briefForm");
  if (briefForm) {
    var briefResult = $("#briefResult"), copyBtn = $("#copyBriefBtn");
    var lastBrief = "";

    function validate() {
      var ok = true;
      ["name", "email", "message"].forEach(function (n) {
        var field = briefForm.elements[n];
        if (!field) return;
        var valid = field.checkValidity();
        field.classList.toggle("is-invalid", !valid);
        if (!valid) ok = false;
      });
      return ok;
    }
    ["name", "email", "message"].forEach(function (n) {
      var field = briefForm.elements[n];
      if (field) field.addEventListener("input", function () { field.classList.remove("is-invalid"); });
    });

    briefForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) { toast("Please complete the highlighted fields."); return; }
      var interest = briefForm.elements["interest"].value;
      var name = briefForm.elements["name"].value.trim();
      var email = briefForm.elements["email"].value.trim();
      var message = briefForm.elements["message"].value.trim();

      lastBrief =
        "PROJECT BRIEF — Succeed Lawani\n" +
        "--------------------------------\n" +
        "Interest: " + interest + "\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Vision:\n" + message;

      var subject = encodeURIComponent("Project brief — " + interest + " (" + name + ")");
      var body = encodeURIComponent(lastBrief);
      window.location.href = "mailto:" + CONFIG.email + "?subject=" + subject + "&body=" + body;

      if (briefResult) briefResult.hidden = false;
      toast("Brief ready — your email app should open.");
    });

    if (copyBtn) copyBtn.addEventListener("click", function () {
      if (!lastBrief) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastBrief).then(function () { toast("Brief copied to clipboard."); },
          function () { toast("Copy failed — select and copy manually."); });
      } else {
        var ta = document.createElement("textarea");
        ta.value = lastBrief;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); toast("Brief copied to clipboard."); }
        catch (err) { toast("Copy failed — select and copy manually."); }
        document.body.removeChild(ta);
      }
    });
  }
})();
