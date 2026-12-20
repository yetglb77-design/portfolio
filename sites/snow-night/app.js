(() => {
  "use strict";
  const film = window.SNOW_FILM;
  if (!film) return;
  const select = (query, element = document) => element.querySelector(query);
  const all = (query, element = document) => Array.from(element.querySelectorAll(query));
  const pad = (n) => String(n).padStart(2, "0");
  const noMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const plainClick = (e) => !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

  const heroPlay = select("#hero-play");
  const heroMeta = select("#hero-frame");
  const rail = all("[data-preview]");
  const heroImgs = [select("#opening-image"), select("#alternate-image")];
  let heroLayer = 0, heroRequest = 0, wanted = 0, displayed = 0;
  const sizes = "100vw";
  const coverPositions = [
    ["50% 51%", "42% 51%"], ["48% 52%", "36% 52%"], ["50% 47%", "20% 50%"],
    ["50% 50%", "34% 47%"], ["52% 56%", "63% 53%"]
  ];
  function artwork(image, index) {
    const { cover } = film.clips[index];
    image.style.setProperty("--art-x", coverPositions[index][0]);
    image.style.setProperty("--art-mobile", coverPositions[index][1]);
    image.sizes = sizes;
    image.srcset = "media/" + cover + "-sm.webp 960w, media/" + cover + ".webp 2560w";
    image.src = "media/" + cover + "-sm.webp";
  }
  function updateHero(index) {
    const clip = film.clips[index];
    rail.forEach((link, n) => link.setAttribute("aria-pressed", String(index === n)));
    select("#rail-index").textContent = pad(index + 1);
    select("b", heroMeta).textContent = clip.posterTime;
    select("strong", heroMeta).textContent = clip.posterTitle;
    heroPlay.dataset.play = String(index);
    heroPlay.href = "media/snow-night.mp4" + (index ? "#t=" + clip.start.toFixed(3) : "");
    heroPlay.setAttribute("aria-label", index ? "从" + clip.title + "开始播放精选" : "播放精选");
  }
  async function chooseCover(index, focus = false) {
    if (focus) rail[index].focus({ preventScroll: true });
    if (wanted === index) {
      if (focus) rail[index].scrollIntoView({ behavior: "instant", block: "nearest", inline: "nearest" });
      return;
    }
    wanted = index;
    const request = ++heroRequest;
    updateHero(index);
    rail[index].scrollIntoView({ behavior: noMotion.matches ? "instant" : "smooth", block: "nearest", inline: "nearest" });
    if (displayed === index) return;
    const idle = 1 - heroLayer, img = heroImgs[idle];
    artwork(img, index);
    try { await img.decode(); } catch { return; }
    if (request !== heroRequest) return;
    heroImgs[heroLayer].classList.remove("is-current");
    img.classList.add("is-current");
    heroLayer = idle;
    displayed = index;
  }
  updateHero(0);
  heroImgs[0].style.setProperty("--art-x", coverPositions[0][0]);
  heroImgs[0].style.setProperty("--art-mobile", coverPositions[0][1]);
  rail.forEach((link, i) => {
    link.setAttribute("role", "button");
    link.addEventListener("click", (e) => {
      if (plainClick(e)) { e.preventDefault(); chooseCover(i); }
    });
    link.addEventListener("keydown", (e) => {
      let n = i;
      if (e.key === "ArrowRight") n = (i + 1) % rail.length;
      else if (e.key === "ArrowLeft") n = (i + rail.length - 1) % rail.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = rail.length - 1;
      else if (e.key !== " ") return;
      e.preventDefault();
      chooseCover(n, true);
    });
  });

  const tabs = all(".stage-button");
  const tabBar = select("#process-tabs");
  const panels = tabs.map((tab) => select(".process-panel" + new URL(tab.href).hash));
  function setStage(index, focus = false) {
    tabs.forEach((tab, i) => {
      const isActive = index === i;
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      panels[i].hidden = !isActive;
    });
    if (focus) tabs[index].focus();
  }
  tabBar.setAttribute("role", "tablist");
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener("click", (e) => { if (plainClick(e)) { e.preventDefault(); setStage(i); } });
    tab.addEventListener("keydown", (e) => {
      let next;
      if (e.key === "ArrowLeft") next = (i + tabs.length - 1) % tabs.length;
      else if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else if (e.key === " ") next = i;
      else return;
      e.preventDefault();
      setStage(next, true);
    });
  });
  const restoreStage = () => {
    const index = panels.findIndex((panel) => "#" + panel.id === location.hash);
    if (index >= 0) setStage(index);
  };
  setStage(0);
  restoreStage();
  window.addEventListener("hashchange", restoreStage);

  const screen = select("#screen"), lightbox = select("#lightbox");
  const canDialog = typeof screen.showModal === "function";
  if (canDialog) {
    const reel = select("#reel"), note = select("#screen-note"), error = select("#film-error");
    const chapterButtons = all("[data-chapter]", screen);
    const ccButton = select("#cc-toggle");
    let activeClip = -1, pendingClip = null, firstPlay = true;
    let screenTrigger = null, stillTrigger = null;
    let subtitles = null;

    function setChapter(index) {
      if (index === activeClip) return;
      activeClip = index;
      const { from, to, notes } = film.clips[index];
      chapterButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      note.textContent = "原片 " + from + "–" + to + "　" + notes;
    }
    function syncChapter() {
      if (pendingClip !== null) return;
      const index = film.clips.findIndex((c, i) => i === film.clips.length - 1 || reel.currentTime < c.end - 0.012);
      if (index >= 0) setChapter(index);
    }
    function seek() {
      if (pendingClip === null) return;
      reel.currentTime = film.clips[pendingClip].start;
      pendingClip = null;
    }
    function playAt(index) {
      error.hidden = true;
      pendingClip = index;
      setChapter(index);
      if (firstPlay || reel.error) {
        firstPlay = false;
        reel.poster = "media/" + film.clips[index].cover + "-sm.webp";
        reel.src = "media/snow-night.mp4";
      }
      if (reel.readyState >= HTMLMediaElement.HAVE_METADATA) seek();
      const promise = reel.play();
      if (promise) promise.catch((e) => { if (screen.open && e.name === "NotSupportedError") error.hidden = false; });
    }
    reel.addEventListener("loadedmetadata", seek);
    reel.addEventListener("timeupdate", syncChapter);
    reel.addEventListener("seeked", syncChapter);
    reel.addEventListener("error", () => { if (screen.open) error.hidden = false; });
    chapterButtons.forEach((el, i) => el.addEventListener("click", () => playAt(i)));

    if (typeof reel.addTextTrack === "function" && typeof VTTCue === "function") {
      subtitles = reel.addTextTrack("captions", "中文", "zh-CN");
      subtitles.mode = "hidden";
      film.captions.forEach(([from, to, content]) => subtitles.addCue(new VTTCue(from, to, content)));
      ccButton.addEventListener("click", () => {
        subtitles.mode = subtitles.mode === "showing" ? "hidden" : "showing";
        ccButton.setAttribute("aria-pressed", String(subtitles.mode === "showing"));
      });
      subtitles.addEventListener?.("cuechange", () =>
        ccButton.setAttribute("aria-pressed", String(subtitles.mode === "showing"))
      );
    } else ccButton.hidden = true;

    all("[data-play]").forEach((link) => link.addEventListener("click", (e) => {
      if (!plainClick(e)) return;
      e.preventDefault();
      screenTrigger = link;
      screen.showModal();
      playAt(Number(link.dataset.play));
    }));
    screen.addEventListener("close", () => {
      reel.pause();
      pendingClip = null;
      screenTrigger?.focus({ preventScroll: true });
    });

    const stills = film.stills;
    const img = select("#light-image"), title = select("#still-title"), frame = select("#still-tc"),
      details = select("#still-note"), count = select("#still-count");
    let stillIndex = 0, stillRequest = 0;
    function showStill(index) {
      stillIndex = (index + stills.length) % stills.length;
      const shot = stills[stillIndex], request = ++stillRequest;
      title.textContent = shot.title;
      frame.textContent = "原片帧 " + shot.time;
      details.textContent = shot.note;
      count.textContent = pad(stillIndex + 1) + " / " + stills.length;
      img.alt = shot.alt;
      img.src = "media/" + shot.id + "-sm.webp";
      const full = new Image();
      full.src = "media/" + shot.id + ".webp";
      full.decode().then(() => { if (request === stillRequest && lightbox.open) img.src = full.src; }).catch(() => {});
    }
    all("[data-still]").forEach((link) => link.addEventListener("click", (e) => {
      if (!plainClick(e)) return;
      e.preventDefault();
      stillTrigger = link;
      lightbox.showModal();
      showStill(stills.findIndex((shot) => shot.id === link.dataset.still));
    }));
    const step = (n) => showStill(stillIndex + n);
    select("#light-prev").addEventListener("click", () => step(-1));
    select("#light-next").addEventListener("click", () => step(1));
    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        step(e.key === "ArrowRight" ? 1 : -1);
      }
    });
    lightbox.addEventListener("close", () => stillTrigger?.focus({ preventScroll: true }));
    const swipe = select(".light-image");
    let pointer = null;
    swipe.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch" || !event.isPrimary) return;
      pointer = [event.pointerId, event.clientX, event.clientY];
      swipe.setPointerCapture(event.pointerId);
    });
    swipe.addEventListener("pointercancel", () => { pointer = null; });
    swipe.addEventListener("pointerup", (event) => {
      if (!pointer || event.pointerId !== pointer[0]) return;
      const dx = event.clientX - pointer[1], dy = event.clientY - pointer[2];
      pointer = null;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)*1.4) step(dx < 0 ? 1 : -1);
    });
    [lightbox, screen].forEach((dialog) => {
      let onBackdrop = false;
      dialog.addEventListener("pointerdown", (e) => { onBackdrop = e.target === dialog; });
      dialog.addEventListener("click", (e) => { if (onBackdrop && e.target === dialog) dialog.close(); onBackdrop = false; });
    });
  }
  const contact = select("[data-copy]");
  const status = select("#copy-status");
  let statusTimer;
  async function copyValue(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {}
    const backup = document.createElement("textarea");
    backup.value = text;
    backup.readOnly = true;
    backup.className = "sr-only";
    document.body.appendChild(backup);
    backup.select();
    let result = false;
    try { result = document.execCommand("copy"); } catch {}
    backup.remove();
    contact.focus({preventScroll:true});
    return result;
  }
  contact.addEventListener("click", async () => {
    const copied = await copyValue(contact.dataset.copy);
    const feedback = copied ? "已复制微信号" : "请长按或选中微信号复制";
    status.textContent = feedback;
    contact.classList.toggle("is-copied", copied);
    contact.setAttribute("title", feedback);
    contact.setAttribute("aria-label", feedback);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      contact.classList.remove("is-copied");
      contact.setAttribute("title", "复制微信号");
      contact.setAttribute("aria-label", "复制微信号");
      status.textContent = "";
    }, 3400);
  });

  const nav = all(".nav a");
  const refreshNav = () => {
    const visible = nav.filter((link) => select(link.hash).getBoundingClientRect().top <= innerHeight*.37).at(-1);
    for (const link of nav) {
      if (link === visible) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };
  let scheduled = 0;
  function requestNav() {
    if (!scheduled) scheduled = requestAnimationFrame(() => { scheduled = 0; refreshNav(); });
  }
  window.addEventListener("scroll", requestNav, { passive: true });
  window.addEventListener("resize", requestNav);
  refreshNav();
})();

