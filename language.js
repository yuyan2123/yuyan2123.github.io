// Run in the head so the first layout uses the selected language.
(() => {
  console.log(navigator.language);
  const locale = (navigator.language || "zh-TW").toLowerCase();
  let language = locale === "zh-tw" ? "zh" : "en";
  try {
    const saved = localStorage.getItem("language");
    if (saved === "zh" || saved === "en") language = saved;
  } catch {
    // Browser language still works when storage is blocked.
  }
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
})();
