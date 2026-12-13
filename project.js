const projectLink = p => "?project=" + encodeURIComponent(p.slug);
let gallery = [];
let slide = 0;
let shareTimer;

function textNode(tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  return node;
}

function picture(src, caption, isCover = false, size = {}) {
  const figure = document.createElement("figure");
  const index = gallery.push({ src, caption }) - 1;
  const button = document.createElement("button");
  button.className = "zoom";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-label", labels[lang].view + " · " + caption);
  const img = new Image();
  img.alt = caption;
  // Reserve space so a lazy image doesn't move the contact anchor during a scroll.
  if (size.width && size.height) {
    img.width = size.width;
    img.height = size.height;
  }
  if (!isCover) img.loading = "lazy";
  img.src = src;
  button.append(img);
  button.onclick = () => showSlide(index);
  figure.append(button);
  if (!isCover && caption) figure.append(textNode("figcaption", caption));
  return figure;
}

function showSlide(index) {
  slide = (index + gallery.length) % gallery.length;
  const { src, caption } = gallery[slide];
  const magnifier = $("#magnify");
  magnifier.getAnimations().forEach(animation => animation.cancel());
  magnifier.setAttribute("aria-pressed", "false");
  magnifier.setAttribute("aria-label", lang === "zh" ? "放大兩倍" : "Zoom 2×");
  $("#photo").src = src;
  $("#photo").alt = caption;
  $("#legend").textContent = caption;
  $("#count").textContent = (slide + 1) + " / " + gallery.length;
  if (!dialog.open) {
    dialog.showModal();
  } else if (!reduceMotion.matches) {
    magnifier.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 220, easing: settle });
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
  $("#prev-img").setAttribute("aria-label", strings.prevImg);
  $("#next-img").setAttribute("aria-label", strings.nextImg);
  $("#prev-img").hidden = $("#next-img").hidden = gallery.length < 2;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  $("#next").hidden = projects.length < 2;
  $("#next").href = projectLink(next);
  $("#next img").src = next.image;
  $("#next strong").textContent = next[lang].name;
}

function setupProject() {
  $("#prev-img").onclick = () => showSlide(slide - 1);
  $("#next-img").onclick = () => showSlide(slide + 1);
  $("#close").onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onkeydown = event => {
    if (event.key === "ArrowLeft") showSlide(slide - 1);
    if (event.key === "ArrowRight") showSlide(slide + 1);
  };
  const viewer = $(".viewer");
  const magnifier = $("#magnify");
  magnifier.onclick = event => {
    const before = magnifier.getBoundingClientRect();
    magnifier.getAnimations().forEach(animation => animation.cancel());
    const zoom = magnifier.getAttribute("aria-pressed") !== "true";
    magnifier.setAttribute("aria-pressed", zoom);
    if (zoom) {
      const bounds = viewer.getBoundingClientRect();
      const x = event.detail ? event.clientX - bounds.left : bounds.width / 2;
      const y = event.detail ? event.clientY - bounds.top : bounds.height / 2;
      viewer.scrollTo(x * 2 - bounds.width / 2, y * 2 - bounds.height / 2);
    }
    // Interpolate between the two rendered rectangles without resizing every frame.
    if (!reduceMotion.matches) {
      const after = magnifier.getBoundingClientRect();
      const dx = before.left - after.left;
      const dy = before.top - after.top;
      magnifier.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${before.width / after.width})` },
        { transform: "none" }
      ], { duration: 420, easing: settle });
    }
  };
  let start;
  dialog.ontouchstart = event => {
    start = event.touches.length === 1 && magnifier.getAttribute("aria-pressed") !== "true" ? event.touches[0] : null;
  };
  dialog.ontouchend = event => {
    if (!start || window.visualViewport?.scale > 1) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(55, Math.abs(dy))) showSlide(slide + (dx > 0 ? -1 : 1));
    start = null;
  };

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
