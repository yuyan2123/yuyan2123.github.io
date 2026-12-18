const labels = {
  zh: {
    details: "作品詳情", back: "返回作品集", share: "複製連結", shared: "已複製連結",
    responsibility: "負責項目", tools: "使用工具", view: "放大查看", prevImg: "上一張", nextImg: "下一張",
    nav: "主選單", work: "作品", about: "關於我", contact: "聯絡我", switch: "EN",
    language: "Switch to English", browse: "查看作品", featured: "精選作品",
    all: "查看全部作品", collapse: "收合作品", top: "回到頂端", next: "下一件作品",
    close: "關閉", copy: "複製電子郵件地址", copied: "已複製信箱", manual: "請手動複製已選取的信箱"
  },
  en: {
    details: "View project", back: "Back to work", share: "Copy link", shared: "Link copied",
    responsibility: "My role", tools: "Tools", view: "Enlarge", prevImg: "Previous image", nextImg: "Next image",
    nav: "Main navigation", work: "Work", about: "About", contact: "Contact", switch: "繁中",
    language: "切換至繁體中文", browse: "View work", featured: "Selected work",
    all: "View all work", collapse: "Show less", top: "Back to top", next: "Next project",
    close: "Close", copy: "Copy email address", copied: "Email copied", manual: "Please copy the selected email address"
  }
};

const $ = selector => document.querySelector(selector);
// Accept links saved from the previous website.
const startSection = new URLSearchParams(location.search).get("section");
if (startSection === "work" || startSection === "about") {
  const url = new URL(location.href);
  url.searchParams.delete("section");
  const state = { ...history.state, expanded: startSection === "work" };
  // Some browsers restrict URL edits on local files.
  history.replaceState(state, "", location.protocol === "file:" ? null : url);
}
const dialog = $("dialog");
const expand = $("#expand");
const cardList = $("#projects");
const featuredLimit = 6;
let lang = document.documentElement.lang === "en" ? "en" : "zh";
let current;
const workLink = $('nav [data-text="work"]');
const aboutLink = $('nav [data-text="about"]');
setupProject();
$("#intro").textContent = profile.greeting;
$(".portrait").alt = profile.name;
const motionStyle = getComputedStyle(document.documentElement);
const settle = motionStyle.getPropertyValue("--settle").trim();
const changeTime = parseFloat(motionStyle.getPropertyValue("--change"));
const travel = parseFloat(motionStyle.getPropertyValue("--travel"));
const disclosureTime = parseFloat(motionStyle.getPropertyValue("--disclosure-time"));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mobileLayout = matchMedia("(max-width: 730px), (pointer: coarse)");
let feedbackTimer;

if (profile.signature) {
  $(".signature img").src = profile.signature;
  $(".signature img").alt = profile.name;
} else {
  $(".signature").textContent = profile.name;
}
$("#mail").href = "mailto:" + profile.email;
$("#mail").textContent = profile.email;
$("#copyright").textContent = "© " + new Date().getFullYear() + " " + profile.name;

function setExpanded(expanded) {
  expand.hidden = projects.length <= featuredLimit;
  expanded = expanded && !expand.hidden;
  expand.setAttribute("aria-expanded", expanded);
  $("#projectsTitle").textContent = expanded ? (lang === "zh" ? "全部作品" : "All work") : labels[lang].featured;
  $("#expand span").textContent = labels[lang][expanded ? "collapse" : "all"];
  [...cardList.children].forEach((card, i) => card.hidden = i >= featuredLimit && !expanded);
}

function outbound(title, url) {
  const a = textNode("a", title);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.insertAdjacentHTML("beforeend", '<svg aria-hidden="true"><use href="#out"/></svg>');
  return a;
}

$("#socials").replaceChildren(...profile.socials.map(([name, url]) => outbound(name, url)));
$("#music").replaceChildren(...profile.music.map(([title, artist, id]) => {
  const link = outbound(title, "https://open.spotify.com/track/" + id);
  link.append(textNode("span", artist));
  return link;
}));

function renderAbout(strings) {
  $(".studio").alt = strings.harbor;
  $("#history").replaceChildren(...strings.history.map(([years, title, detail]) => {
    const entry = document.createElement("section");
    entry.append(textNode("span", years), textNode("h3", title), textNode("p", detail));
    return entry;
  }));
  $("#tools").replaceChildren(...strings.toolsList.flatMap(([name, list]) =>
    [textNode("dt", name), textNode("dd", list)]));
}

async function loadPortfolioImages() {
  const portrait = $(".portrait");
  const covers = [...cardList.querySelectorAll("img")];
  // Match the project grid even on wide touchscreens.
  const columns = matchMedia("(max-width: 730px)").matches ? 1 : 3;
  const firstRow = covers.slice(0, columns);
  setImage(portrait, portraitSrc, portraitSizes);
  firstRow.forEach((image, i) => setImage(image, projects[i].image, imageSizes.card));

  // Let the first screen paint before starting background work, even if an image failed.
  await Promise.allSettled([portrait, ...firstRow].map(image => image.decode()));
  await new Promise(resolve => {
    if (window.requestIdleCallback) requestIdleCallback(resolve, { timeout: 500 });
    else setTimeout(resolve, 0);
  });
  await Promise.allSettled(covers.slice(columns).map((image, i) => {
    if (!image.hasAttribute("src")) {
      image.fetchPriority = "low";
      image.decoding = "async";
      setImage(image, projects[i + columns].image, imageSizes.card);
    }
    return image.decode();
  }));
  setImage($(".studio"), profile.studio, imageSizes.studio);
}

function render() {
  const params = new URLSearchParams(location.search);
  current = projects.find(p => p.slug === params.get("project"));
  $("#portfolio").hidden = Boolean(current);
  $("#case").hidden = !current;
  $(".signature").href = current ? location.pathname : "#home";
  aboutLink.href = current ? location.pathname + "#about" : "#about";
  workLink.href = current ? location.pathname + (projects.indexOf(current) >= featuredLimit ? "?all" : "") + "#work" : "#work";
  document.querySelectorAll(".back").forEach(a => a.href = workLink.href);

  const strings = { ...labels[lang], ...profile[lang] };
  const locale = lang === "en" ? "en" : "zh-Hant";
  if (document.documentElement.lang !== locale) document.documentElement.lang = locale;
  document.title = profile.name + " — " + strings.role;
  $('meta[name="description"]').content = strings.intro + " " + strings.focus;
  document.querySelectorAll("[data-text]").forEach(el => {
    const text = strings[el.dataset.text];
    if (el.textContent !== text) el.textContent = text;
  });
  for (const [el, key] of [["nav","nav"],["#lang","language"],["#close","close"],["#copyMail","copy"]]) {
    const node = $(el);
    if (node.getAttribute("aria-label") !== strings[key]) node.setAttribute("aria-label", strings[key]);
  }

  if (current) {
    renderProject(current, strings);
    return;
  }
  renderAbout(strings);
  // Reuse covers so language changes and returns don't collapse the grid mid-scroll.
  projects.forEach((project, i) => {
    let card = cardList.children[i];
    if (!card) {
      card = $("#card").content.firstElementChild.cloneNode(true);
      card.href = projectLink(project);
      cardList.append(card);
    }
    card.querySelector("strong").textContent = project[lang].name;
    card.querySelector(".caption span").textContent = project[lang].type;
    card.querySelector(".excerpt").textContent = project[lang].story;
    card.querySelector(".see span").textContent = strings.details;
  });
  setExpanded(history.state?.expanded ?? params.has("all"));
  if (!$(".portrait").hasAttribute("src")) loadPortfolioImages();
}

$("#lang").onclick = () => {
  lang = lang === "zh" ? "en" : "zh";
  try { localStorage.setItem("language", lang); } catch {}
  const y = scrollY;
  render();
  window.scrollTo(0, y);
  observeContent();
};

// Keep details open until the collapse finishes. WebKit can hide its contents
// immediately even when it reports support for ::details-content transitions.
if (Element.prototype.animate) {
  for (const summary of document.querySelectorAll(".background summary")) {
    const details = summary.parentElement;
    let motion;
    summary.addEventListener("click", event => {
      if (reduceMotion.matches || event.defaultPrevented) return;
      event.preventDefault();
      const opening = !details.open || details.dataset.motion === "closing";
      // Measure before cancelling so a second tap reverses from the visible height.
      const from = details.getBoundingClientRect().height;
      motion?.cancel();
      details.dataset.motion = opening ? "opening" : "closing";
      details.open = true;
      const box = details.getBoundingClientRect();
      const to = opening ? box.height : summary.getBoundingClientRect().bottom - box.top;
      const animation = details.animate(
        { height: [from + "px", to + "px"] },
        { duration: disclosureTime, easing: settle, fill: "both" }
      );
      motion = animation;
      animation.onfinish = () => {
        if (motion !== animation) return;
        details.open = opening;
        delete details.dataset.motion;
        animation.cancel();
        motion = null;
      };
    });
  }
}

expand.onclick = () => {
  if (expand.hidden) return;
  const opening = expand.getAttribute("aria-expanded") !== "true";
  setExpanded(opening);
  observeContent();
  history.replaceState({ ...history.state, expanded: opening }, "");
  if (!opening) return;
  const more = cardList.children[featuredLimit];
  if (more.getBoundingClientRect().bottom > innerHeight - 24) {
    scrollToSection(more, true);
  }
};
$("#copyMail").onclick = async () => {
  clearTimeout(feedbackTimer);
  const icon = $("#copyMail use");
  try {
    await navigator.clipboard.writeText(profile.email);
    $("#feedback").textContent = labels[lang].copied;
    icon.setAttribute("href", "#check");
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#mail"));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    $("#feedback").textContent = labels[lang].manual;
  }
  feedbackTimer = setTimeout(() => {
    icon.setAttribute("href", "#copy");
    $("#feedback").textContent = "";
  }, 2500);
};
render();
if (!current && (startSection === "work" || startSection === "about")) {
  document.getElementById(startSection).scrollIntoView();
}

// Only animate explicit navigation. Wheel, touch and browser history stay native.
let frame;
function stopScroll() {
  cancelAnimationFrame(frame);
}

function scrollToSection(target, center = false) {
  stopScroll();
  const root = document.documentElement;
  const header = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const rect = target.getBoundingClientRect();
  const start = window.scrollY;
  const offset = center ? (innerHeight + header - rect.height) / 2 : header;
  const end = Math.max(0, Math.min(start + rect.top - offset, root.scrollHeight - root.clientHeight));
  const distance = end - start;
  if (reduceMotion.matches || Math.abs(distance) < 2) {
    window.scrollTo(0, end);
    return;
  }

  // Critically damped spring, starting at rest. The time constant is in ms.
  const tau = Math.min(117, 34 + 1.5 * Math.sqrt(Math.abs(distance)));
  const started = performance.now();
  function step(now) {
    const t = Math.max(0, now - started) / tau;
    const remaining = distance * (1 + t) * Math.exp(-t);
    if (reduceMotion.matches || Math.abs(remaining) * devicePixelRatio < 0.4) {
      window.scrollTo(0, end);
      return;
    }
    window.scrollTo(0, end - remaining);
    frame = requestAnimationFrame(step);
  }
  frame = requestAnimationFrame(step);
}

function focusSection(target) {
  if (!target.matches("a, button")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

// Safari can match :focus-visible on the card we restore after a tap.
// Keep focus in place and restore the ring as soon as a keyboard is used.
document.addEventListener("pointerdown", event => {
  cardList.classList.toggle("touch-return", event.pointerType === "touch");
}, { passive: true });
document.addEventListener("keydown", () => cardList.classList.remove("touch-return"));

// Keep modified clicks and file previews as ordinary links.
document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
  if (link.getAttribute("href").startsWith("#")) {
    const target = document.getElementById(link.hash.slice(1));
    if (!target || !target.getClientRects().length) return;
    event.preventDefault();
    focusSection(target);
    scrollToSection(target);
    return;
  }
  if (location.protocol === "file:" || !link.matches(".project, #next, .back, header a")) return;
  event.preventDefault();
  // A second tap can land before the pending project replaces this link.
  if (link.id === "next" && link.href === location.href) return;
  stopScroll();
  history.replaceState({ ...history.state, y: scrollY }, "");
  if (link.matches(".back") && history.state.fromCard) {
    history.back();
    return;
  }
  const url = new URL(link.href);
  const destination = url.hash.slice(1);
  url.hash = "";
  const expanded = url.searchParams.has("all");
  if (expanded) url.searchParams.delete("all");
  history.pushState({fromCard: link.matches(".project"), destination, expanded}, "", url);
  changePage(link);
});

history.scrollRestoration = "manual";
window.addEventListener("popstate", () => changePage());

for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "popstate", "pagehide"]) {
  window.addEventListener(type, stopScroll, { passive: true });
}

// Keep the outgoing content at its viewport position while the other page
// restores its scroll offset. The header stays live above both layers.
let clearExit;
function fadePage(page, source) {
  page.style.top = page.getBoundingClientRect().top + "px";
  page.inert = true;
  page.classList.add("leaving");
  source?.classList.add("leaving-cover");
  const fade = page.animate({ opacity: [1, 0] }, {
    id: "page-out", duration: changeTime, easing: "linear", fill: "both"
  });
  clearExit = fade.onfinish = () => {
    fade.onfinish = null;
    fade.cancel();
    page.inert = false;
    page.classList.remove("leaving");
    page.style.removeProperty("top");
    source?.classList.remove("leaving-cover");
    clearExit = null;
  };
}

// A scroll jump can leave WebKit's new page unpainted for a frame or two.
// Paint one fixed copy before the jump and keep it until the destination paints.
const painted = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
let movingCover;

function stopCover() {
  if (!movingCover) return;
  clearExit?.();
  movingCover.motion?.cancel();
  movingCover.target?.classList.remove("receiving-cover");
  movingCover.layer.remove();
  movingCover = null;
}

async function moveCover(source, from, radius, swap, reuse) {
  const layer = reuse || document.createElement("span");
  const move = { layer };
  movingCover = move;
  if (!reuse) {
    layer.className = "cover moving-cover";
    layer.setAttribute("aria-hidden", "true");
    const original = source.querySelector("img") || source;
    const img = new Image();
    if (original.currentSrc) img.src = original.currentSrc;
    layer.append(img);
    await coverReady(img);
    if (move !== movingCover) return;
    if (!img.naturalWidth) {
      stopCover();
      const cover = swap();
      if (cover) coverReady(cover.querySelector("img"));
      return;
    }
  }
  layer.style.width = from.width + "px";
  const position = rect => `translate3d(${rect.left}px, ${rect.top}px, 0) scale(${rect.width / from.width})`;
  const start = { transform: position(from), borderRadius: radius + "px" };
  Object.assign(layer.style, start);
  document.body.append(layer);
  if (!reuse) await painted();
  if (move !== movingCover) return;
  const target = swap();
  if (!target) return stopCover();
  move.target = target;
  move.scrollY = scrollY;
  const copy = layer.firstElementChild;
  const incoming = target.querySelector("img");
  keepImagePreview(incoming, copy.currentSrc);
  // Upgrade the moving copy once the destination has decoded, without delaying the motion.
  incoming.decode().then(() => {
    if (move === movingCover && incoming.currentSrc) copy.src = incoming.currentSrc;
  }).catch(() => {});
  target.classList.add("receiving-cover");

  // WebKit can count layout and scroll restoration against the first animation
  // frame. Hold only the page fades until the new layout has had time to paint.
  const fades = $("#main-content").getAnimations({ subtree: true }).filter(({ animationName, id }) =>
    animationName === "page-in" || animationName === "page-out" || id === "page-out"
  );
  for (const fade of fades) {
    fade.pause();
    fade.currentTime = 0;
  }
  await painted();
  if (move !== movingCover) return;

  const to = target.getBoundingClientRect();
  if (!to.width) return stopCover(); // A language change can replace the target.
  const endRadius = parseFloat(getComputedStyle(target).borderTopLeftRadius);
  for (const fade of fades) fade.play();
  move.motion = layer.animate([
    start, { transform: position(to), borderRadius: endRadius * from.width / to.width + "px" }
  ], { duration: travel, easing: settle, fill: "both" });
  await move.motion.finished.catch(() => {});
  if (move !== movingCover) return;
  target.classList.remove("receiving-cover");
  await painted();
  if (move === movingCover) stopCover();
}

window.addEventListener("scroll", () => {
  if (movingCover?.target && movingCover.scrollY !== scrollY) stopCover();
}, { passive: true });

// Keep the old view visible during decode, but don't stall navigation on a slow connection.
async function coverReady(img) {
  let timer;
  const timeout = new Promise(resolve => { timer = setTimeout(resolve, 600); });
  await Promise.race([img.decode?.().catch(() => {}), timeout]);
  clearTimeout(timer);
  if (!img.complete && !img.parentElement?.style.backgroundImage) {
    img.addEventListener("load", () => {
      if (img.isConnected && !reduceMotion.matches) {
        img.animate?.({ opacity: [0, 1] }, { duration: changeTime, easing: "ease-out" });
      }
    }, { once: true });
  }
}

let pageTransition, mobileMotion;

function changePage(link) {
  stopScroll();
  if (dialog.open) dialog.close();
  document.querySelectorAll("#case video").forEach(video => video.pause());
  pageTransition?.skipTransition();
  clearExit?.();
  const previous = current;
  const slug = new URLSearchParams(location.search).get("project");
  const index = projects.findIndex(p => p.slug === (slug || previous?.slug));
  const card = () => cardList.children[index];
  const state = history.state || {};
  const isWork = !slug && state.destination === "work" && index >= 0;

  function update() {
    render();
    // A direct project visit can return to a cover before the background queue starts.
    if (previous && !current && (isWork || state.y != null)) {
      const image = card()?.querySelector("img");
      if (image && !image.hasAttribute("src")) setImage(image, previous.image, imageSizes.card);
    }
    const destination = current ? $("#case-name") : isWork ? card() :
      document.getElementById(state.destination) || $("#home");
    focusSection(destination);
    if (state.y != null) {
      window.scrollTo(0, state.y);
      if (!current && card() && !card().hidden) focusSection(card());
    } else if (isWork) {
      card().scrollIntoView({ block: "center" });
    } else if (state.destination === "about") {
      destination.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    observeContent();
    updateBar();
  }

  const source = previous
    ? (link?.id === "next" ? $("#next img") : $("#case-cover .zoom"))
    : card()?.querySelector(".cover");
  // Reverse from the current frame if Back interrupts the opening animation.
  const reuse = source && movingCover?.target === source ? movingCover.layer : null;
  const visibleSource = reuse || source;
  const bounds = visibleSource?.getBoundingClientRect();
  const radius = bounds?.width && parseFloat(getComputedStyle(visibleSource).borderTopLeftRadius)
    * bounds.width / visibleSource.offsetWidth;
  stopCover();
  mobileMotion?.cancel();
  mobileMotion = null;
  if (reduceMotion.matches) return update();
  const share = bounds && bounds.bottom > 0 && bounds.top < innerHeight &&
    bounds.width && (!previous || !slug || link?.id === "next") &&
    !link?.classList.contains("signature") && (!state.destination || isWork);

  const targetCover = () => current ? $("#case-cover .zoom") : card()?.querySelector(".cover");
  // Use the same shared cover and page timings on phones and desktops.
  if (!document.startViewTransition) {
    if (!mobileLayout.matches || !Element.prototype.animate) return update();
    const listChange = index >= 0 && (slug ? !previous : previous && (isWork || state.y != null));
    function swap() {
      if (listChange) fadePage(previous ? $("#case") : $("#portfolio"), share ? source : null);
      update();
      return targetCover();
    }
    if (share) return moveCover(source, bounds, radius, swap, reuse);
    const cover = swap();
    if ((current && !state.y) || (listChange && cover)) {
      mobileMotion = (current ? $(".case-hero") : cover).animate(
        { opacity: [.5, 1], transform: ["translateY(14px)", "none"] },
        { duration: 360, easing: settle });
    }
    return;
  }
  let sharedTarget;
  const rootStyle = document.documentElement.style;
  // Stacked cards can still be appearing when the user taps a project.
  // Capture them in place so only the chosen cover moves during the page change.
  const revealsInFlight = [];
  if (mobileLayout.matches && !previous && slug && reveals) {
    reveals.disconnect();
    for (const animation of $("#portfolio").getAnimations({ subtree: true })) {
      if (animation.id !== "reveal") continue;
      animation.pause();
      revealsInFlight.push(animation);
    }
  }
  const preview = share && (source.querySelector("img") || source).currentSrc;
  if (share) source.style.viewTransitionName = "cover";
  const transition = document.startViewTransition(async () => {
    update();
    for (const animation of revealsInFlight) animation.cancel();
    if (!share) return;
    source.style.viewTransitionName = "";
    const target = targetCover();
    if (!target) return;
    sharedTarget = target;
    target.style.viewTransitionName = "cover";
    const img = target.querySelector("img");
    img.loading = "eager";
    keepImagePreview(img, preview);
    await coverReady(img);
    // Use the already selected candidate underneath WebKit's moving snapshots.
    if (mobileLayout.matches && pageTransition === transition) {
      const backing = img.naturalWidth ? img.currentSrc : preview;
      if (backing) rootStyle.setProperty("--cover-image", `url("${backing}")`);
      rootStyle.setProperty("--cover-from", radius + "px");
      rootStyle.setProperty("--cover-to", getComputedStyle(target).borderTopLeftRadius);
    }
  });
  pageTransition = transition;
  transition.finished.finally(() => {
    if (transition !== pageTransition) return;
    pageTransition = null;
    if (source) source.style.viewTransitionName = "";
    if (sharedTarget) sharedTarget.style.viewTransitionName = "";
    for (const property of ["--cover-image", "--cover-from", "--cover-to"]) rootStyle.removeProperty(property);
  });
}

// Reveal content once, leaving initial and restored viewports fully visible.
const seen = new WeakSet();
// Safari can show content behind its bottom toolbar before reporting an intersection.
const revealLead = mobileLayout.matches ? 80 : 0;
const reveals = "IntersectionObserver" in window && Element.prototype.animate && new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting || !target.classList.contains("reveal-pending")) continue;
    reveals.unobserve(target);
    target.classList.remove("reveal-pending");
    seen.add(target);
    if (reduceMotion.matches || pageTransition || target.matches(":focus-within")) continue;
    target.animate([
      { opacity: 0, transform: "translateY(14px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { id: "reveal", duration: travel, easing: settle });
  }
}, { rootMargin: `0px 0px ${revealLead}px` });

function observeContent() {
  if (!reveals) return;
  reveals.disconnect();
  document.querySelectorAll(".reveal-pending").forEach(el => el.classList.remove("reveal-pending"));
  if (reduceMotion.matches) return;
  const selector = ".project, .bio > *, .chapter .copy, .chapter figure, .chapter video, .case-end, #contact > h2, .email";
  document.querySelectorAll(selector).forEach(el => {
    if (seen.has(el) || !el.getClientRects().length) return;
    if (el.getBoundingClientRect().top < innerHeight + revealLead) {
      seen.add(el);
      return;
    }
    // Set the starting opacity offscreen, before the browser can paint a visible frame.
    el.classList.add("reveal-pending");
    reveals.observe(el);
  });
}
reduceMotion.addEventListener("change", observeContent);
observeContent();

const bar = $("header");
let previousDepth;
function updateBar() {
  const fraction = Math.max(0, Math.min(1, scrollY / 96));
  if (fraction === previousDepth) return;
  previousDepth = fraction;
  const depth = fraction * fraction * (3 - 2 * fraction);
  bar.style.setProperty("--depth", depth.toFixed(3));
}
window.addEventListener("scroll", updateBar, { passive: true });
window.addEventListener("pageshow", updateBar);
updateBar();
