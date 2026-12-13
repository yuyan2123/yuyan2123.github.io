// 用示例資料解說流程，不連線至實際的專案系統。
const examples = {
  voice: {
    zh: ["中文", "英文", "日文", "韓文"],
    en: ["Mandarin", "English", "Japanese", "Korean"],
    captions: {
      zh: "波形為示意。切換語言時不會啟用麥克風。",
      en: "The waveforms are illustrative. The microphone stays off."
    },
    mount(panel) {
      const questions = [
        ["zh-Hant", "今天有什麼推薦的？"],
        ["en", "What would you recommend today?"],
        ["ja", "今日のおすすめは何ですか？"],
        ["ko", "오늘은 무엇을 추천하시나요?"]
      ];
      panel.innerHTML = `<svg aria-hidden="true" viewBox="0 0 570 140">
        <defs><linearGradient id="sound"><stop stop-color="#61e4dc"/><stop offset="1" stop-color="#488fff"/></linearGradient></defs>
        <path stroke="url(#sound)" stroke-width="3.2"/>
      </svg><p aria-live="polite" aria-atomic="true"></p>`;
      const setQuestion = stackText(panel.querySelector("p"), questions);
      const path = panel.querySelector("path");
      // Always morph the current heights around a fixed baseline, including mid-transition.
      const waves = questions.map(([locale], i) => Array.from({ length: 95 }, (_, j) => {
        const x = j / 94;
        if (locale === "ko") {
          // A separate, asymmetric phrase with a strong early accent and a softer ending.
          const peak = (at, width) => Math.exp(-(((x - at) / width) ** 2));
          const syllables = .24 * peak(.16, .045) + peak(.29, .07)
            + .43 * peak(.47, .045) + .7 * peak(.68, .073) + .17 * peak(.82, .04);
          return 1.6 + 62 * syllables * (.89 + .11 * Math.cos(j * 1.55));
        }
        const envelope = Math.sin(x * Math.PI) ** 1.9;
        const signal = Math.cos(x * 13 + i * 4.1) * Math.sin(x * 9 + i);
        return 1.6 + 62 * envelope * Math.abs(signal) * (.8 + .2 * Math.sin(j * 94));
      }));
      let heights;
      let frame;
      function paint(values) {
        heights = values;
        path.setAttribute("d", values.map((v, j) =>
          `M${j * 6 + 3} ${(70 - v).toFixed(2)}V${(70 + v).toFixed(2)}`
        ).join(""));
      }
      return (i, animate) => {
        setQuestion(i);
        cancelAnimationFrame(frame);
        const to = waves[i];
        if (!animate) return paint(to);
        const from = heights;
        const start = performance.now();
        function morph(now) {
          if (!path.isConnected) return;
          const t = Math.max(0, (now - start) / 620);
          if (t >= 1 || reduceMotion.matches) return paint(to);
          // Quintic ease-in-out comes to rest without a bounce.
          const mix = t * t * t * (t * (6 * t - 15) + 10);
          paint(from.map((v, j) => v + (to[j] - v) * mix));
          frame = requestAnimationFrame(morph);
        }
        frame = requestAnimationFrame(morph);
      };
    }
  },
  steps: {
    zh: ["正常", "漏做", "順序錯誤"],
    en: ["Correct", "Missed", "Out of order"],
    captions: {
      zh: ["流程示意。依序放入零件、鎖緊、檢查，三個步驟都完成了。", "流程示意。檢查前漏了鎖緊這一步，系統標示缺少的動作。", "流程示意。先檢查才鎖緊，所有動作都有做，但順序有誤。"],
      en: ["Sample sequence. The part was placed, secured and inspected in order.", "Sample sequence. Fastening was skipped before inspection.", "Sample sequence. All steps occurred, but inspection came before fastening."]
    },
    mount(panel, zh) {
      const names = zh ? ["放入零件", "鎖緊", "檢查"] : ["Place part", "Fasten", "Inspect"];
      const sequences = [[0, 1, 2], [0, -1, 2], [0, 2, 1]];
      const locale = zh ? "zh-Hant" : "en";
      const skipped = zh ? "未鎖緊" : "Skipped";
      const list = document.createElement("ol");
      // Each position owns a permanent circle and label. Only changed text fades.
      const slots = names.map((_, pos) => {
        const cell = document.createElement("li");
        const number = document.createElement("span");
        const label = document.createElement("span");
        number.className = "step-number";
        label.className = "step-name";
        const choices = [...new Set(sequences.map(order => order[pos]))];
        const showNumber = stackText(number, choices.map(step =>
          [locale, step === -1 ? "–" : String(step + 1)]));
        const showLabel = stackText(label, choices.map(step =>
          [locale, step === -1 ? skipped : names[step]]));
        cell.append(number, label);
        list.append(cell);
        let current;
        return step => {
          if (current === step) return;
          current = step;
          cell.classList.toggle("warn", step !== pos);
          const choice = choices.indexOf(step);
          showNumber(choice);
          showLabel(choice);
        };
      });
      panel.append(list);
      return i => slots.forEach((update, pos) => update(sequences[i][pos]));
    }
  },
  read: {
    zh: ["條碼", "純文字 OCR"],
    en: ["Barcode", "Text only · OCR"],
    captions: {
      zh: ["料卷標籤示意。解碼後回傳料號 YH-02418。", "料卷標籤示意。OCR 從 P/N 欄位擷取 YH-02418，略過批號和數量。"],
      en: ["Sample reel label. The barcode decodes to YH-02418.", "Sample reel label. OCR extracts YH-02418 from the P/N field and leaves out the lot and quantity."]
    },
    draw(i, zh) {
      // Code 128, YH-02418
      let x = 0;
      let bars = "";
      for (const c of "BaAbAdCaBaAcBcAaAcAbBaCbAbCaBbAaCaDaCaAbBbBbCbAaAcDaAaBcCaAaB") {
        const w = c.toLowerCase().charCodeAt(0) - 96;
        if (c === c.toUpperCase()) bars += '<rect x="' + x + '" width="' + w + '" height="28"/>';
        x += w;
      }
      const code = '<svg aria-hidden="true" viewBox="0 0 ' + x + ' 28">' + bars + '</svg>';
      const rows = '<div class="part"><span>P/N</span> <b>YH-02418</b></div><div><span>LOT</span> 2411</div><div><span>QTY</span> 4000</div>';
      return '<div class="sample-label ' + (i ? "ocr" : "") + '">' +
        (i ? rows : code + '<b>YH-02418</b>') + '</div>' +
        '<p>' + (zh ? "回傳料號" : "Part number") + ' <strong>YH-02418</strong></p>';
    }
  },
  course: {
    zh: ["等待", "釋出名額", "送出", "取得結果"],
    en: ["Waiting", "Seat opens", "Submitted", "Result"],
    captions: {
      zh: ["執行紀錄示意。這門課目前額滿。", "執行紀錄示意。有人退選，畫面出現一個名額。", "執行紀錄示意。已送出申請，等待學校回覆。", "執行紀錄示意。學校已確認加選成功。"],
      en: ["Sample log. The course is full.", "Sample log. Someone dropped the course and a seat opened.", "Sample log. The request was sent and is awaiting confirmation.", "Sample log. The school confirmed the course was added."]
    },
    mount(panel, zh) {
      const status = zh
        ? ["課程額滿，等待中", "偵測到 1 個名額", "已送出選課申請", "4372 加選成功"]
        : ["Full, waiting for a seat", "One seat available", "Request submitted", "4372 added successfully"];
      const times = ["09:00:00", "09:04:16", "09:04:17", "09:04:18"];
      const log = document.createElement("div");
      log.className = "log";
      log.append(textNode("strong", zh ? "資料科學導論" : "Introduction to Data Science"));
      const rows = status.map((item, j) => {
        const row = document.createElement("p");
        row.append(textNode("time", times[j]), textNode("span", item));
        log.append(row);
        return row;
      });
      panel.append(log);
      // Retain the title, timestamps and earlier entries even on rapid changes.
      return i => rows.forEach((row, j) => {
        row.classList.toggle("now", j === i);
        row.classList.toggle("later", j > i);
        row.setAttribute("aria-hidden", j > i);
      });
    }
  }
};

// Stack translations in the same grid cell. The longest one reserves its height.
function stackText(container, entries) {
  container.classList.add("stacked");
  const layers = entries.map(([locale, text]) => {
    const layer = textNode("span", text);
    layer.lang = locale;
    container.append(layer);
    return layer;
  });
  return i => layers.forEach((layer, j) => layer.setAttribute("aria-hidden", i !== j));
}

function example(id, language) {
  const demo = examples[id];
  const zh = language === "zh";
  const figure = document.createElement("figure");
  figure.className = "example";
  const panel = document.createElement("div");
  panel.className = "panel " + id;
  const caption = document.createElement("figcaption");
  caption.setAttribute("aria-live", "polite");
  const picker = document.createElement("div");
  picker.className = "details";
  picker.setAttribute("role", "group");
  picker.setAttribute("aria-label", zh ? "切換示意情境" : "Choose a sample");
  const hint = demo.captions[language];
  const updateHint = Array.isArray(hint)
    ? stackText(caption, hint.map(text => [zh ? "zh-Hant" : "en", text]))
    : null;
  if (!updateHint) caption.textContent = hint;

  const updatePanel = demo.mount ? demo.mount(panel, zh) : (i, animate) => {
    panel.innerHTML = demo.draw(i, zh);
    if (animate) {
      for (const child of panel.children) {
        child.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 360, easing: settle });
      }
    }
  };
  let selected = -1;
  function choose(i) {
    if (i === selected) return;
    const animate = selected !== -1 && !reduceMotion.matches;
    selected = i;
    Array.from(picker.children).forEach((button, k) => button.setAttribute("aria-pressed", k === i));
    updateHint?.(i);
    updatePanel(i, animate);
  }
  demo[language].forEach((label, i) => {
    const button = textNode("button", label);
    button.onclick = () => choose(i);
    picker.append(button);
  });
  choose(0);
  figure.append(panel, picker, caption);
  return figure;
}
