/* Selector de ediciones: cualquier enlace a fastlight.html pregunta qué edición de la FastLight ver. */
(() => {
  const EDICIONES = [
    { href: "./fastlight-2.html", tag: "Próximamente", name: "Edición 2", text: "Reglas nuevas y 14 cupos libres. Inscripciones desde el 30 de diciembre.", main: true },
    { href: "./fastlight.html", tag: "Finalizada", name: "Primera edición", text: "Tabla final, resultados y planteles de los 14 equipos." }
  ];
  const css = document.createElement("style");
  css.textContent = `
    #edDlg{margin:auto;width:min(560px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:22px;color:#ece6f5;background:linear-gradient(180deg,#1c1030,#120a1f 40%);border:1px solid rgba(155,77,255,.45);border-radius:12px;box-shadow:0 30px 80px rgba(0,0,0,.7)}
    #edDlg::backdrop{background:rgba(7,4,13,.78);backdrop-filter:blur(4px)}
    #edDlg .ed-top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}
    #edDlg h2{margin:0;font:italic 900 22px/1.1 Archivo,sans-serif;text-transform:uppercase}
    #edDlg h2 span{color:#7fe8ff}
    #edDlg button{width:44px;height:44px;flex:none;font-size:22px;line-height:1;color:#a99cbf;background:none;border:1px solid rgba(155,77,255,.28);border-radius:8px;cursor:pointer}
    #edDlg .ed-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px}
    #edDlg a{display:block;padding:18px;color:inherit;text-decoration:none;background:rgba(7,4,13,.5);border:1px solid rgba(155,77,255,.35);border-radius:10px;transition:border-color .15s,transform .15s}
    #edDlg a.main{border-color:#e8b64c;background:linear-gradient(180deg,rgba(232,182,76,.16),rgba(7,4,13,.5))}
    #edDlg a:hover{border-color:#f6d98a;transform:translateY(-2px)}
    #edDlg a:focus-visible,#edDlg button:focus-visible{outline:2px solid #e8b64c;outline-offset:2px}
    #edDlg small{display:block;font-size:13px;font-weight:700;color:#7fe8ff}
    #edDlg b{display:block;margin:4px 0 6px;font:italic 900 22px/1.1 Archivo,sans-serif;color:#f6d98a}
    #edDlg p{margin:0;font-size:14px;line-height:1.45;color:#a99cbf}
    @media(prefers-reduced-motion:reduce){#edDlg a{transition:none}#edDlg a:hover{transform:none}}`;
  document.head.append(css);

  const dlg = document.createElement("dialog");
  dlg.id = "edDlg";
  dlg.setAttribute("aria-labelledby", "edDlgTitle");
  dlg.innerHTML = `<div class="ed-top"><h2 id="edDlgTitle">¿Qué <span>FastLight</span> querés ver?</h2><button type="button" aria-label="Cerrar">×</button></div>
    <div class="ed-list">${EDICIONES.map(e => `<a href="${e.href}"${e.main ? ' class="main"' : ""}><small>${e.tag}</small><b>${e.name}</b><p>${e.text}</p></a>`).join("")}</div>`;
  document.body.append(dlg);
  dlg.querySelector("button").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  // al volver con el botón "atrás" el cartel no queda abierto
  addEventListener("pagehide", () => dlg.close());

  document.addEventListener("click", e => {
    const a = e.target.closest?.("a[href]");
    if (!a || dlg.contains(a) || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (!/(^|\/)fastlight\.html$/.test(a.getAttribute("href"))) return;
    e.preventDefault();
    dlg.showModal();
  });
})();
