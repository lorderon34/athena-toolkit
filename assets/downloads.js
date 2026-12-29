(() => {
  "use strict";
  const base = "https://api.github.com/repos/lorderon34/athena-toolkit/releases/tags/";
  const packages = [
    { tag: "v2.3.0-kit", name: "ATHENA-Toolkit-2.3-preparador.zip" },
    { tag: "v2.1.0-kit", name: "ATHENA-Toolkit-2.1-preparador.zip" },
    { tag: "v2.0.1-kit", name: "ATHENA-Toolkit-2.0-preparador.zip" },
    { tag: "v2.0.0-source", name: "ATHENA-Toolkit-2.0-fontes.zip" }
  ];
  const count = document.getElementById("download-count");
  const status = document.getElementById("download-status");
  const size = document.getElementById("release-size");
  const refresh = document.getElementById("download-refresh");
  const detail = document.getElementById("download-detail");
  if (!count || !status || !size || !refresh || !detail) return;
  const lang = (document.documentElement && document.documentElement.lang) || "pt-BR";
  const locale = lang.startsWith("en") ? "en-US" : lang.startsWith("es") ? "es-ES" : "pt-BR";
  const messages = {
    "pt-BR": { loading:"Consultando a estatística pública do GitHub Releases.", checked:"Consultado no GitHub às ", local:" (hora local).", detail:"Contagens individuais indisponíveis.", unavailable:"Contador temporariamente indisponível. Os arquivos continuam disponíveis nos links das versões." },
    "en-US": { loading:"Retrieving the public GitHub Releases statistics.", checked:"Checked on GitHub at ", local:" (local time).", detail:"Individual counts are unavailable.", unavailable:"Counter temporarily unavailable. The release links remain available." },
    "es-ES": { loading:"Consultando las estadísticas públicas de GitHub Releases.", checked:"Consultado en GitHub a las ", local:" (hora local).", detail:"Recuentos individuales no disponibles.", unavailable:"Contador temporalmente no disponible. Los enlaces de las versiones siguen disponibles." }
  }[locale];
  const format = new Intl.NumberFormat(locale);
  let pending = false, lastRequest = 0;
  async function fetchAsset(spec, signal) {
    const response = await fetch(base + spec.tag, { headers: { Accept: "application/vnd.github+json" }, cache: "no-store", credentials: "omit", signal });
    if (!response.ok) throw new Error("GitHub API indisponível");
    const release = await response.json();
    const asset = Array.isArray(release.assets) && release.assets.find(a => a.name === spec.name && a.state === "uploaded");
    if (!asset || !Number.isSafeInteger(asset.download_count) || asset.download_count < 0) throw new Error("Estatística indisponível");
    return asset;
  }
  async function loadDownloads() {
    if (pending || (lastRequest && Date.now() - lastRequest < 15000)) return;
    pending = true; lastRequest = Date.now(); refresh.disabled = true;
    status.textContent = messages.loading;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const [kit23, kit21, kit, source] = await Promise.all(packages.map(spec => fetchAsset(spec, controller.signal)));
      const total = kit23.download_count + kit21.download_count + kit.download_count + source.download_count;
      if (!Number.isSafeInteger(total)) throw new Error("Total inválido");
      count.textContent = format.format(total);
      detail.textContent = "2.3: " + format.format(kit23.download_count) + " | 2.1: " + format.format(kit21.download_count) + " | 2.0.1: " + format.format(kit.download_count) + " | 2.0: " + format.format(source.download_count);
      if (Number.isFinite(kit23.size) && kit23.size >= 0) {
        const unit = kit23.size >= 1024 ** 2 ? " MiB" : " KiB";
        size.textContent = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(kit23.size / (unit === " MiB" ? 1024 ** 2 : 1024)) + unit;
      }
      status.textContent = messages.checked + new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) + messages.local;
    } catch (_error) {
      count.textContent = "-";
      detail.textContent = messages.detail;
      status.textContent = messages.unavailable;
    } finally {
      clearTimeout(timeout); pending = false; refresh.disabled = false;
    }
  }
  refresh.addEventListener("click", loadDownloads);
  loadDownloads();
})();