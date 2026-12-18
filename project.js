const projectLink = p => "?project=" + encodeURIComponent(p.slug);

// Only files with generated WebP variants belong here. Other images keep their src.
const imageSets = new Map([[portraitSrc, portraitSrcset]]);
for (const [name, width, thumbnails] of [
  ["kiosk-order", 1448, true], ["workshop", 1448, true],
  ["reel", 1536, true], ["course-selection", 1448, true],
  ["harbor", 1600], ["mic", 1536], ["board", 1829],
  ["reel-label", 1440], ["laptop", 1600]
]) {
  const src = "assets/" + name + ".webp";
  imageSets.set(src, imageSrcset(src, width, thumbnails));
}

// Mirror the grid tracks and breakpoints in style.css, including the full-bleed mobile cover.
const imageSizes = {
  card: "(max-width: 730px) 88vw, (max-width: 1000px) 28vw, min(26.6vw, 376px)",
  studio: "(max-width: 730px) 88vw, (max-width: 1000px) 41.36vw, min(37.92vw, 537px)",
  cover: "(max-width: 730px) 100vw, (max-width: 1000px) 48.4vw, min(45.84vw, 649px)",
  chapter: "(max-width: 730px) 88vw, (max-width: 1000px) 41.8vw, min(40.84vw, 579px)",
  wide: "(max-width: 1000px) 88vw, min(83.33vw, 1180px)",
  next: "(max-width: 730px) clamp(52px, 16.4vw, 88px), 110px",
  viewer: "92vw"
};

function setImage(img, src, sizes) {
  const srcset = imageSets.get(src);
  if (srcset) {
    img.sizes = sizes;
    img.srcset = srcset;
  } else {
    img.removeAttribute("srcset");
    img.removeAttribute("sizes");
  }
  img.src = src;
}

// Keep the decoded preview behind an incoming image on slow connections.
function keepImagePreview(img, url) {
  const frame = img.parentElement;
  if (!url || (img.complete && img.naturalWidth)) return;
  frame.style.backgroundImage = `url("${url}")`;
  img.addEventListener("load", () => frame.style.backgroundImage = "", { once: true });
}

let gallery = [];
let slide = 0;
let slideRequest = 0;
let shareTimer;
let stopPan;
let previewMotion;

function textNode(tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  return node;
}

function picture(src, caption, isCover = false, size = {}) {
  const figure = document.createElement("figure");
  const button = document.createElement("button");
  const index = gallery.push({ src, caption, button }) - 1;
  button.className = "zoom";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-label", labels[lang].view + " · " + caption);
  // A reused thumbnail can resolve decode() before its larger candidate is ready.
  const img = new Image();
  img.alt = caption;
  // Reserve space so a lazy image doesn't move the contact anchor during a scroll.
  if (size.width && size.height) {
    img.width = size.width;
    img.height = size.height;
  }
  if (!isCover) img.loading = "lazy";
  const sizes = size.feature ? "100vw" : size.split ? imageSizes.chapter : imageSizes.wide;
  setImage(img, src, isCover ? imageSizes.cover : sizes);
  button.append(img);
  button.onclick = () => showSlide(index);
  figure.append(button);
  if (!isCover && caption) figure.append(textNode("figcaption", caption));
  return figure;
}

// Map the fitted photo to a centered crop or a panned viewport without stretching it.
function previewPose(frame, ratio, box, { cover = false, radius = 0 } = {}) {
  const width = Math.min(frame.width, frame.height * ratio);
  const height = width / ratio;
  const clip = cover ? box : frame;
  const fit = cover ? Math.max : Math.min;
  const scale = fit(box.width, box.height * ratio) / width;
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const dx = x - frame.left - frame.width / 2;
  const dy = y - frame.top - frame.height / 2;
  // Round the image itself, excluding any empty space left by object-fit: contain.
  const vertical = distance => frame.height / 2 - Math.min(height / 2, distance / scale);
  const horizontal = distance => frame.width / 2 - Math.min(width / 2, distance / scale);
  const inset = [
    vertical(y - clip.top), horizontal(clip.right - x),
    vertical(clip.bottom - y), horizontal(x - clip.left)
  ].map(value => value + "px").join(" ");
  return {
    transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
    clipPath: `inset(${inset} round ${radius / scale}px)`
  };
}

function finishPreviewMotion() {
  if (!previewMotion) return;
  const { animations, closing, surface } = previewMotion;
  previewMotion = null;
  animations.forEach(animation => animation.cancel());
  surface?.remove();
  dialog.classList.remove("closing", "closing-zoom", "moving-photo");
  if (closing && dialog.open) dialog.close();
}

function trackPreviewMotion(animations, closing, surface) {
  previewMotion = { animations, closing, surface };
  animations[0].onfinish = () => {
    if (previewMotion?.animations === animations) finishPreviewMotion();
  };
}

function movePreview(closing) {
  const frame = $(".viewer-frame");
  if (reduceMotion.matches || !frame.animate) {
    if (closing) dialog.close();
    return;
  }
  const magnifier = $("#magnify");
  const { button } = gallery[slide];
  const thumb = button.getBoundingClientRect();
  const img = button.querySelector("img");
  const ratio = img.naturalWidth / img.naturalHeight || $("#photo").naturalWidth / $("#photo").naturalHeight;
  const view = frame.getBoundingClientRect();
  // Never send a photo to a different slide's thumbnail.
  const header = $("header");
  const visible = thumb.bottom > header.getBoundingClientRect().bottom && thumb.top < innerHeight;
  if (!visible || !thumb.width || !view.height || !ratio) {
    if (closing) {
      dialog.classList.add("closing");
      stopPan();
      const fade = dialog.animate({ opacity: [1, 0] }, { duration: changeTime, easing: "ease-out", fill: "both" });
      trackPreviewMotion([fade], true);
    }
    return;
  }

  const radius = parseFloat(getComputedStyle(button).borderTopLeftRadius);
  const small = previewPose(view, ratio, thumb, { cover: true, radius });
  const large = previewPose(view, ratio, magnifier.getBoundingClientRect());
  if (closing) {
    dialog.classList.add("closing");
    dialog.classList.toggle("closing-zoom", magnifier.getAttribute("aria-pressed") === "true");
    magnifier.getAnimations().forEach(animation => animation.cancel());
    magnifier.setAttribute("aria-pressed", "false");
    stopPan();
  }

  // A modal always paints above the header. Move the photo on the same page
  // layer as the home cover so the live navigation can blur it as it passes.
  const colors = ["transparent", getComputedStyle(dialog).backgroundColor];
  const surface = document.createElement("div");
  surface.className = "preview-surface";
  surface.setAttribute("aria-hidden", "true");
  const moving = document.createElement("span");
  moving.className = "slide-photo";
  Object.assign(moving.style, {
    left: view.left + "px", top: view.top + "px",
    width: view.width + "px", height: view.height + "px"
  });
  const copy = new Image();
  const photo = $("#photo");
  copy.src = closing && photo.naturalWidth ? photo.currentSrc : img.currentSrc;
  moving.append(copy);
  surface.append(moving);
  document.body.append(surface);
  dialog.classList.add("moving-photo");

  const timing = { duration: travel, easing: settle, fill: "both" };
  const motion = moving.animate(closing ? [large, small] : [small, large], timing);
  const fade = { ...timing, duration: changeTime, delay: closing ? 0 : 100 };
  const opacity = closing ? [1, 0] : [0, 1];
  const animations = [
    motion,
    surface.animate({ backgroundColor: closing ? colors.reverse() : colors }, timing),
    header.animate({ opacity: closing ? [0, 1] : [1, 0] }, timing),
    $("#close").animate({ opacity }, fade),
    $(".gallery-bar").animate({ opacity }, fade),
    button.animate({ opacity: [0, 0] }, timing)
  ];
  trackPreviewMotion(animations, closing, surface);
}

function closePreview() {
  if (!dialog.open || previewMotion?.closing) return;
  slideRequest++;
  stopSlideMotion();
  if (previewMotion) {
    // Reverse a quick dismissal from the current frame.
    previewMotion.closing = true;
    dialog.classList.add("closing");
    previewMotion.animations.forEach(animation => animation.reverse());
    return;
  }
  movePreview(true);
}

// Keep the photo and its neighbor on one track. Captions and controls stay fixed.
const slideGap = 12;
const slidePosition = x => `translate3d(${x}px, 0, 0)`;

function stopSlideMotion() {
  const track = $(".slide-track");
  track.getAnimations().forEach(animation => animation.cancel());
  track.style.transform = "";
  $(".slide-side").hidden = true;
}

function positionNeighbor(index, x, crop) {
  const side = $(".slide-side");
  const panel = side.firstElementChild;
  const img = panel.firstElementChild;
  const { src, button } = gallery[(index + gallery.length) % gallery.length];
  const sizes = crop ? $("#photo").sizes : imageSizes.viewer;
  // Keep the outgoing zoom and pan inside its own clipped page.
  if (crop) {
    const frame = $(".viewer-frame").getBoundingClientRect();
    Object.assign(panel.style, {
      left: crop.left - frame.left + "px", top: crop.top - frame.top + "px",
      width: crop.width + "px", height: crop.height + "px"
    });
  } else {
    panel.style.inset = "";
    panel.style.width = panel.style.height = "";
  }
  if (img.getAttribute("src") !== src || img.sizes !== sizes) {
    setImage(img, src, sizes);
    keepImagePreview(img, button.querySelector("img").currentSrc);
  }
  side.style.transform = slidePosition(x);
  side.hidden = false;
}

function settleSlide(offset, distance) {
  const track = $(".slide-track");
  track.style.transform = "";
  if (Math.abs(offset) < 1 || reduceMotion.matches) return stopSlideMotion();
  const duration = 150 + 190 * Math.min(1, Math.abs(offset) / distance);
  const motion = track.animate({ transform: [slidePosition(offset), slidePosition(0)] }, { duration, easing: settle });
  motion.onfinish = () => {
    if (!track.getAnimations().length && !track.style.transform) $(".slide-side").hidden = true;
  };
}

// A chapter thumbnail and a 92vw gallery slide can select different WebP files.
function prepareSlide(item) {
  if (!item.viewerImage) {
    item.viewerImage = new Image();
    setImage(item.viewerImage, item.src, imageSizes.viewer);
    item.ready = item.viewerImage.decode().catch(() => {});
  }
  return item.ready;
}

async function showSlide(index, animate = true) {
  if (previewMotion?.closing) return;
  const request = ++slideRequest;
  const next = (index + gallery.length) % gallery.length;
  const item = gallery[next];
  if (dialog.open && next !== slide) {
    // Keep the current image and caption together until the incoming pixels are ready.
    await prepareSlide(item);
    if (request !== slideRequest || !dialog.open || gallery[next] !== item) return;
  }
  finishPreviewMotion();
  const magnifier = $("#magnify");
  const moving = dialog.open && next !== slide && animate && !reduceMotion.matches;
  // Use the requested direction before wrapping from the last photo to the first.
  const direction = Math.sign(index - slide);
  const track = $(".slide-track");
  const distance = track.clientWidth + slideGap;
  const offset = moving ? track.getBoundingClientRect().left - $(".viewer-frame").getBoundingClientRect().left : 0;
  const crop = moving && magnifier.getAttribute("aria-pressed") === "true" ? magnifier.getBoundingClientRect() : null;
  stopSlideMotion();
  if (moving) positionNeighbor(slide, -direction * distance, crop);
  stopPan();
  slide = next;
  const { src, caption, button } = gallery[slide];
  magnifier.getAnimations().forEach(animation => animation.cancel());
  magnifier.setAttribute("aria-pressed", "false");
  magnifier.setAttribute("aria-label", lang === "zh" ? "放大兩倍" : "Zoom 2×");
  setImage($("#photo"), src, imageSizes.viewer);
  keepImagePreview($("#photo"), button.querySelector("img").currentSrc);
  $("#photo").alt = caption;
  Array.from($("#legend").children).forEach((line, i) => {
    line.setAttribute("aria-hidden", i !== slide);
  });
  $("#count").textContent = (slide + 1) + " / " + gallery.length;
  Array.from($("#page-control").children).forEach((dot, i) => {
    dot.setAttribute("aria-current", i === slide ? "page" : "false");
  });
  if (!dialog.open) {
    // Reserve the page scrollbar's space without narrowing the full-screen dialog.
    const root = document.documentElement;
    root.style.setProperty("--gallery-gutter", innerWidth - root.clientWidth + "px");
    dialog.showModal();
    movePreview(false);
  } else if (moving) {
    settleSlide(direction * distance + (direction * offset < 0 ? offset : 0), distance);
  }
  for (const direction of [-1, 1]) {
    const neighbor = gallery[(slide + direction + gallery.length) % gallery.length];
    if (neighbor !== item) prepareSlide(neighbor);
  }
}

function chapterNode(section) {
  const block = document.createElement("section");
  const copy = document.createElement("div");
  const content = section[lang] || section.zh;
  block.className = section.feature ? "chapter feature" : "chapter wrap";
  if (section.split) block.classList.add("split");
  if (section.reverse) block.classList.add("reverse");
  copy.className = "copy";
  if (content.title) copy.append(textNode("h2", content.title));
  if (content.body) {
    for (const paragraph of content.body.split("\n\n")) copy.append(textNode("p", paragraph));
  }
  if (section.link) {
    const link = textNode("a", content.linkText || section.link);
    link.href = section.link;
    link.className = "link";
    copy.append(link);
  }
  if (copy.childElementCount) block.append(copy);
  if (section.image) {
    const figure = picture(section.image, content.caption || "", false, section);
    block.append(figure);
  }
  if (section.demo) block.append(example(section.demo, lang));
  if (section.video) {
    const video = document.createElement("video");
    video.src = section.video;
    video.playsInline = video.controls = true;
    video.preload = "metadata";
    if (section.poster) video.poster = section.poster;
    video.setAttribute("aria-label", content.caption || content.title || "");
    block.append(video);
  }
  return block;
}

function renderProject(project, strings) {
  const info = project[lang];
  document.title = info.name + " — " + profile.name;
  $('meta[name="description"]').content = info.story;
  $("#case-name").textContent = info.name;
  $("#case-type").textContent = info.type + " · " + project.year;
  $("#case-lead").textContent = info.story;
  $("#credits").replaceChildren();
  for (const [key, value] of [[strings.responsibility, info.role], [strings.tools, project.tools]]) {
    if (!value) continue;
    const item = document.createElement("div");
    item.append(textNode("dt", key), textNode("dd", value));
    $("#credits").append(item);
  }
  gallery = [];
  const cover = picture(project.image, info.alt, true);
  const note = info.coverNote || (lang === "zh" ? "情境照片" : "Illustrative photo");
  cover.append(textNode("figcaption", note));
  $("#case-cover").replaceChildren(cover);
  $("#chapters").replaceChildren(...(project.sections || []).map(chapterNode));
  $("#legend").replaceChildren(...gallery.map(item => textNode("span", item.caption)));
  $("#prev-img").setAttribute("aria-label", strings.prevImg);
  $("#next-img").setAttribute("aria-label", strings.nextImg);
  $("#prev-img").hidden = $("#next-img").hidden = gallery.length < 2;
  const pages = $("#page-control");
  pages.hidden = gallery.length < 2;
  pages.setAttribute("aria-label", lang === "zh" ? "切換圖片" : "Select image");
  pages.replaceChildren(...gallery.map((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", lang === "zh" ? `第 ${i + 1} 張，共 ${gallery.length} 張` : `Image ${i + 1} of ${gallery.length}`);
    return dot;
  }));

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  $("#next").hidden = projects.length < 2;
  $("#next").href = projectLink(next);
  const thumb = $("#next img");
  if (thumb.getAttribute("src") !== next.image) {
    setImage(thumb, next.image, imageSizes.next);
    if (mobileLayout.matches) thumb.decode?.().catch(() => {});
  }
  $("#next strong").textContent = next[lang].name;
}

function setupPageControl() {
  const pages = $("#page-control");
  let startX;
  let scrubbing = false;
  let touch = false;
  pages.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    touch = event.pointerType === "touch";
    startX = event.clientX;
    scrubbing = false;
    event.target.setPointerCapture(event.pointerId);
  };
  pages.onpointermove = event => {
    if (!event.isPrimary || !event.target.hasPointerCapture(event.pointerId)) return;
    if (!scrubbing && Math.abs(event.clientX - startX) < 5) return;
    scrubbing = true;
    const dots = Array.from(pages.children);
    const index = dots.findIndex(dot => event.clientX < dot.getBoundingClientRect().right);
    const next = index < 0 ? dots.length - 1 : index;
    if (next !== slide) showSlide(next, false);
  };
  // A quick tap after scrubbing may not generate a compatibility click.
  pages.onpointerup = event => {
    if (!touch || !event.isPrimary || scrubbing) return;
    const index = Array.from(pages.children).indexOf(event.target);
    if (index >= 0 && index !== slide) showSlide(slide + Math.sign(index - slide));
  };
  pages.onclick = event => {
    if ((touch || scrubbing) && event.detail) return;
    const index = Array.from(pages.children).indexOf(event.target);
    if (index >= 0 && index !== slide) showSlide(index);
  };
}

// Keep fractional positions and velocities (px/ms) independent of browser scroll rounding.
function panAxis(position, viewport, extent) {
  const limit = extent - viewport;
  return {
    position, speed: 0,
    get bounded() { return Math.min(limit, Math.max(0, this.position)); },
    get stretch() {
      if (!limit || reduceMotion.matches) return 0;
      const excess = this.position - this.bounded;
      return excess / (2 + Math.abs(excess) / Math.min(96, viewport * .2));
    },
    move(distance, dt) {
      this.position += distance;
      this.speed += (distance / dt - this.speed) * (1 - Math.exp(-dt / 36));
    },
    step(dt, decay, rebound) {
      if (!limit) return false;
      const excess = this.position - this.bounded;
      if (excess) {
        // Critically damped return to the edge, without oscillation.
        const rate = 1 / rebound;
        const falloff = Math.exp(-dt * rate);
        const impulse = (this.speed + rate * excess) * dt;
        this.position = this.bounded + (excess + impulse) * falloff;
        this.speed = (this.speed - rate * impulse) * falloff;
      } else {
        const falloff = Math.exp(-dt / decay);
        this.position += this.speed * decay * (1 - falloff);
        this.speed *= falloff;
      }
      return Math.abs(this.speed) > .01 || Math.abs(this.position - this.bounded) > .4;
    }
  };
}

function setupGallery() {
  setupPageControl();
  const viewer = $(".viewer");
  const magnifier = $("#magnify");
  const photo = $("#photo");
  const indicators = $(".scroll-indicators");
  // iPadOS can identify itself as Macintosh in desktop browsing mode.
  const nativeScroll = /\b(iPhone|iPad|iPod|Macintosh)\b/.test(navigator.userAgent);
  viewer.classList.toggle("native-scroll", nativeScroll);
  indicators.hidden = nativeScroll;
  const isZoomed = () => magnifier.getAttribute("aria-pressed") === "true";
  photo.onload = () => magnifier.style.setProperty("--ratio", photo.naturalWidth / photo.naturalHeight);

  // A tap immediately after a swipe can lack a compatibility click.
  for (const [button, direction] of [[$("#prev-img"), -1], [$("#next-img"), 1]]) {
    let touch = false;
    button.onpointerdown = event => { touch = event.pointerType === "touch"; };
    button.onpointerup = event => {
      if (touch && event.isPrimary && button.contains(document.elementFromPoint(event.clientX, event.clientY))) {
        showSlide(slide + direction);
      }
    };
    button.onclick = event => {
      if (!touch || !event.detail) showSlide(slide + direction);
    };
  }
  $("#close").onclick = closePreview;
  dialog.onclick = event => { if (event.target === dialog) closePreview(); };
  dialog.oncancel = event => {
    event.preventDefault();
    closePreview();
  };
  dialog.onkeydown = event => {
    if (previewMotion?.closing) return;
    if (event.key.startsWith("Arrow") || ["Home", "End", "PageUp", "PageDown"].includes(event.key)) stopPan();
    if (isZoomed()) {
      // WebKit can leave focus outside the scroll area after a tap or drag.
      if (!viewer.contains(event.target) && event.key.startsWith("Arrow")) {
        event.preventDefault();
        const dx = event.key === "ArrowLeft" ? -40 : event.key === "ArrowRight" ? 40 : 0;
        const dy = event.key === "ArrowUp" ? -40 : event.key === "ArrowDown" ? 40 : 0;
        viewer.scrollBy(dx, dy);
      }
      return;
    }
    if (event.key === "ArrowLeft") showSlide(slide - 1);
    if (event.key === "ArrowRight") showSlide(slide + 1);
  };

  // Time constants in ms. A wheel step has a fixed distance, a flick has a release velocity.
  const wheelDecay = 125;
  const flickDecay = 310;
  // Only the return from overscroll changes with the input device.
  const mouseRebound = 46;
  const touchRebound = 78;
  let fadeTimer, frame, drag, xAxis, yAxis, decay;
  function updateThumb(size, offset, viewport, extent, position, stretch = 0) {
    if (extent <= viewport) {
      indicators.style.setProperty(size, "0%");
      return;
    }
    // Pin the rounded end to the edge as the indicator compresses.
    const compression = Math.min(viewport * .75, 2 * Math.abs(stretch));
    const length = viewport - compression;
    const start = position + (stretch > 0 ? compression : 0);
    indicators.style.setProperty(size, 100 * length / extent + "%");
    indicators.style.setProperty(offset, 100 * start / length + "%");
  }
  function updateIndicators() {
    if (nativeScroll || !isZoomed() || !indicators.offsetWidth) return;
    const { clientWidth, clientHeight, scrollWidth, scrollHeight, scrollLeft, scrollTop } = viewer;
    if (!clientWidth || !clientHeight) return;
    indicators.classList.toggle("both-axes", scrollWidth > clientWidth && scrollHeight > clientHeight);
    updateThumb("--width", "--x", clientWidth, scrollWidth, scrollLeft, xAxis?.stretch);
    updateThumb("--height", "--y", clientHeight, scrollHeight, scrollTop, yAxis?.stretch);
    indicators.classList.add("visible");
    clearTimeout(fadeTimer);
    if (!drag && !frame) fadeTimer = setTimeout(() => indicators.classList.remove("visible"), 400);
  }
  if (!nativeScroll) viewer.onscroll = () => { if (!xAxis) updateIndicators(); };

  stopPan = () => {
    cancelAnimationFrame(frame);
    frame = drag = xAxis = yAxis = null;
    viewer.style.translate = "";
    clearTimeout(fadeTimer);
    indicators.classList.remove("visible");
  };
  dialog.onclose = () => {
    if (dialog.open) return;
    stopSlideMotion();
    document.documentElement.style.removeProperty("--gallery-gutter");
    finishPreviewMotion();
    stopPan();
  };
  window.addEventListener("resize", finishPreviewMotion);
  window.addEventListener("resize", stopSlideMotion);
  new ResizeObserver(() => { if (xAxis) stopPan(); }).observe(viewer);

  function beginPan() {
    xAxis = panAxis(viewer.scrollLeft, viewer.clientWidth, viewer.scrollWidth);
    yAxis = panAxis(viewer.scrollTop, viewer.clientHeight, viewer.scrollHeight);
  }
  function drawPan() {
    viewer.scrollTo(xAxis.bounded, yAxis.bounded);
    viewer.style.translate = `${-xAxis.stretch}px ${-yAxis.stretch}px`;
    updateIndicators();
  }
  function glide(duration, rebound) {
    decay = duration;
    let last = performance.now();
    function tick(now) {
      if (!dialog.open || !isZoomed() || reduceMotion.matches) return stopPan();
      const dt = Math.max(0, Math.min(50, now - last));
      last = now;
      const movingX = xAxis.step(dt, decay, rebound);
      const movingY = yAxis.step(dt, decay, rebound);
      if (movingX || movingY) {
        drawPan();
        frame = requestAnimationFrame(tick);
      } else {
        viewer.scrollTo(xAxis.bounded, yAxis.bounded);
        viewer.style.translate = "";
        frame = xAxis = yAxis = null;
        updateIndicators();
      }
    }
    frame = requestAnimationFrame(tick);
  }

  // Smooth discrete wheel steps, preserving the requested travel and browser zoom.
  function smoothWheel(event) {
    if (!isZoomed() || event.ctrlKey || reduceMotion.matches || !event.cancelable) return;
    event.preventDefault();
    if (drag) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewer.clientHeight : 1;
    const horizontal = event.shiftKey && !event.deltaX;
    if (!frame || decay !== wheelDecay) {
      cancelAnimationFrame(frame);
      beginPan();
      glide(wheelDecay, mouseRebound);
    }
    xAxis.speed += (horizontal ? event.deltaY : event.deltaX) * unit / wheelDecay;
    yAxis.speed += (horizontal ? 0 : event.deltaY) * unit / wheelDecay;
  }
  if (!nativeScroll) viewer.addEventListener("wheel", smoothWheel, { passive: false });

  let suppressClick = false;
  magnifier.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || window.visualViewport?.scale > 1) return;
    finishPreviewMotion();
    stopSlideMotion();
    suppressClick = !!frame;
    stopPan();
    magnifier.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, dx: 0, dy: 0 };
  };
  magnifier.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = drag.x - event.clientX;
    const dy = drag.y - event.clientY;
    if (!suppressClick && Math.hypot(dx, dy) < 5) return;
    suppressClick = true;
    if (!isZoomed()) {
      if (gallery.length < 2 || reduceMotion.matches) return;
      const direction = Math.sign(dx);
      if (!drag.direction && Math.abs(dx) <= Math.abs(dy)) return;
      const distance = viewer.clientWidth + slideGap;
      if (direction && direction !== drag.direction) {
        positionNeighbor(slide + direction, direction * distance);
        drag.direction = direction;
      }
      $(".slide-track").style.transform = slidePosition(Math.max(-distance, Math.min(distance, -dx)));
      return;
    }
    // Keep touch taps on pointerup, but let the browser pan the zoomed image.
    if (nativeScroll && event.pointerType === "touch") return;
    if (!xAxis) beginPan();
    const dt = Math.max(4, event.timeStamp - drag.time);
    xAxis.move(dx - drag.dx, dt);
    yAxis.move(dy - drag.dy, dt);
    drag.dx = dx;
    drag.dy = dy;
    drag.time = event.timeStamp;
    drawPan();
  };
  magnifier.onpointerup = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const age = event.timeStamp - drag.time;
    drag = null;
    if (xAxis) {
      if (reduceMotion.matches) return stopPan();
      for (const axis of [xAxis, yAxis]) {
        axis.speed = Math.max(-3, Math.min(3, axis.speed)) * Math.max(0, 1 - age / 90);
      }
      glide(flickDecay, event.pointerType === "mouse" ? mouseRebound : touchRebound);
    } else if (!isZoomed() && gallery.length > 1 && Math.abs(dx) > Math.max(55, Math.abs(dy))) {
      suppressClick = true;
      showSlide(slide + (dx > 0 ? -1 : 1));
    } else if (!$(".slide-side").hidden) {
      settleSlide(dx, viewer.clientWidth + slideGap);
    } else if (event.pointerType === "touch" && !suppressClick) {
      // A completed touch pan can suppress the browser's next compatibility click.
      suppressClick = true;
      toggleZoom(event);
    }
  };
  magnifier.onlostpointercapture = event => {
    if (drag?.id !== event.pointerId) return;
    stopPan();
    stopSlideMotion();
  };
  magnifier.onclick = event => {
    if (suppressClick && event.detail) return;
    toggleZoom(event.detail ? event : null);
  };
  function toggleZoom(point) {
    if (previewMotion?.closing) return;
    stopSlideMotion();
    finishPreviewMotion();
    stopPan();
    const before = magnifier.getBoundingClientRect();
    magnifier.getAnimations().forEach(animation => animation.cancel());
    const zoom = !isZoomed();
    magnifier.setAttribute("aria-pressed", zoom);
    if (zoom) {
      photo.sizes = "184vw";
      const bounds = viewer.getBoundingClientRect();
      const x = point ? point.clientX - bounds.left - bounds.width / 2 : 0;
      const y = point ? point.clientY - bounds.top - bounds.height / 2 : 0;
      viewer.scrollTo((viewer.scrollWidth - viewer.clientWidth) / 2 + x * 2,
                      (viewer.scrollHeight - viewer.clientHeight) / 2 + y * 2);
    }
    // Interpolate between the two rendered rectangles without resizing every frame.
    if (!reduceMotion.matches) {
      const after = magnifier.getBoundingClientRect();
      const dx = before.left - after.left + (before.width - after.width) / 2;
      const dy = before.top - after.top + (before.height - after.height) / 2;
      magnifier.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${zoom ? .5 : 2})` },
        { transform: "none" }
      ], { duration: 420, easing: settle });
    }
  }
}

function setupProject() {
  setupGallery();
  $("#share").onclick = async () => {
    const url = new URL(projectLink(current), location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      clearTimeout(shareTimer);
      $("#share span").textContent = labels[lang].shared;
      $("#share use").setAttribute("href", "#check");
      shareTimer = setTimeout(() => {
        $("#share span").textContent = labels[lang].share;
        $("#share use").setAttribute("href", "#copy");
      }, 2200);
    } catch {
      window.prompt(labels[lang].share, url);
    }
  };
}
