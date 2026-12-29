(() => {
  "use strict";
  const key = document.documentElement.lang.startsWith("en") ? "en" : document.documentElement.lang.startsWith("es") ? "es" : "pt";
  const text = {
    pt:{ok:"Link copiado.",manual:"Link selecionado. Copie com Ctrl+C ou toque prolongado.",title:"ATHENA Toolkit 2.3",error:"Não foi possível abrir o compartilhamento. Você ainda pode copiar o link."},
    en:{ok:"Link copied.",manual:"Link selected. Copy it with Ctrl+C or a long press.",title:"ATHENA Toolkit 2.3",error:"Sharing could not be opened. You can still copy the link."},
    es:{ok:"Enlace copiado.",manual:"Enlace seleccionado. Cópialo con Ctrl+C o pulsación prolongada.",title:"ATHENA Toolkit 2.3",error:"No se pudo abrir el menú para compartir. Todavía puedes copiar el enlace."}
  }[key];
  const url = document.getElementById("share-url"), copy = document.getElementById("copy-link");
  const share = document.getElementById("native-share"), status = document.getElementById("share-status");
  if (!url || !copy || !share || !status) return;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(url.value);
      status.textContent = text.ok;
    } catch (_error) {
      url.focus(); url.select();
      status.textContent = text.manual;
    }
  });
  if (typeof navigator.share === "function") {
    share.hidden = false;
    share.addEventListener("click", async () => {
      try { await navigator.share({title:text.title,url:url.value}); }
      catch (error) { if (!error || error.name !== "AbortError") status.textContent = text.error; }
    });
  }
})();