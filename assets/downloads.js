(() => {
  "use strict";
  const endpoint = "https://api.github.com/repos/lorderon34/athena-toolkit/releases/tags/v2.0.0-source";
  const assetName = "ATHENA-Toolkit-2.0-fontes.zip";
  const count = document.getElementById("download-count");
  const status = document.getElementById("download-status");
  const size = document.getElementById("release-size");
  const refresh = document.getElementById("download-refresh");
  if (!count || !status || !size || !refresh) return;
  const format = new Intl.NumberFormat("pt-BR");
  let pending = false;
  let lastRequest = 0;
  async function loadDownloads() {
    if (pending || (lastRequest && Date.now() - lastRequest < 15000)) return;
    pending = true;
    lastRequest = Date.now();
    refresh.disabled = true;
    status.textContent = "Consultando a estatística pública do GitHub Releases…";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(endpoint, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store",
        credentials: "omit",
        signal: controller.signal
      });
      if (!response.ok) throw new Error("GitHub API indisponível");
      const release = await response.json();
      const asset = Array.isArray(release.assets) && release.assets.find(a => a.name === assetName && a.state === "uploaded");
      if (!asset || !Number.isSafeInteger(asset.download_count) || asset.download_count < 0) {
        throw new Error("Estatística indisponível");
      }
      count.textContent = format.format(asset.download_count);
      if (Number.isFinite(asset.size) && asset.size >= 0) {
        size.textContent = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(asset.size / 1024) + " KiB";
      }
      status.textContent = "Consultado no GitHub às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + " (hora local).";
    } catch (_error) {
      count.textContent = "—";
      status.textContent = "Contador temporariamente indisponível. O arquivo pode ser baixado pelo link da versão.";
    } finally {
      clearTimeout(timeout);
      pending = false;
      refresh.disabled = false;
    }
  }
  refresh.addEventListener("click", loadDownloads);
  loadDownloads();
})();