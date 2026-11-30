/* =========================================================================
   EXTRAS — detalhes de acabamento em todas as páginas
   1. Cortina de transição entre páginas (entrada e saída)
   2. Cursor personalizado (anel vermelho que segue o mouse)
   3. Botão "voltar ao topo" com anel de progresso da leitura
   Tudo respeita "reduzir movimento" e só liga o cursor com mouse.
   ========================================================================= */
(function () {
  "use strict";

  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const temMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- 1. cortina ---------------- */
  const cortina = document.createElement("div");
  cortina.className = "cortina";
  cortina.setAttribute("aria-hidden", "true");
  cortina.innerHTML = '<span class="cortina__marca">VICTOR<span>Morsoletto</span></span>';
  document.body.appendChild(cortina);

  // entrada: a cortina começa fechada e abre
  if (!reduzir) {
    cortina.classList.add("cortina--fechada");
    requestAnimationFrame(() => requestAnimationFrame(() => cortina.classList.remove("cortina--fechada")));
  }

  // ao voltar pelo botão "voltar" do navegador, a página vem do cache: reabre a cortina
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) cortina.classList.remove("cortina--fechada", "cortina--saindo");
  });

  // saída: fecha a cortina antes de trocar de página
  document.addEventListener("click", (e) => {
    if (reduzir || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest("a[href]");
    if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
    const url = new URL(link.href, location.href);
    if (url.protocol !== location.protocol) return; // mailto:, tel:, etc.
    if (url.origin !== location.origin && location.protocol !== "file:") return;
    const mesmaPagina = url.pathname === location.pathname && url.search === location.search;
    if (mesmaPagina) return; // âncoras na mesma página rolam normalmente
    if (!/\.html?$/.test(url.pathname) && !url.pathname.endsWith("/")) return; // PDFs, imagens...
    e.preventDefault();
    cortina.classList.add("cortina--saindo");
    setTimeout(() => { location.href = link.href; }, 520);
  });

  /* ---------------- 2. cursor ---------------- */
  if (temMouse && !reduzir) {
    const anel = document.createElement("div");
    anel.className = "cursor";
    anel.setAttribute("aria-hidden", "true");
    document.body.appendChild(anel);

    let x = -100, y = -100, ax = -100, ay = -100, seguindo = false;
    window.addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      anel.classList.add("cursor--visivel");
      if (!seguindo) { seguindo = true; requestAnimationFrame(seguir); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => anel.classList.remove("cursor--visivel"));

    document.addEventListener("pointerover", (e) => {
      const alvo = e.target.closest("a, button, [role='button'], canvas, .mural__peca");
      anel.classList.toggle("cursor--alvo", !!alvo);
    });
    document.addEventListener("pointerdown", () => anel.classList.add("cursor--clique"));
    document.addEventListener("pointerup", () => anel.classList.remove("cursor--clique"));

    // segue o mouse e para sozinho quando alcança (não fica rodando à toa)
    function seguir() {
      ax += (x - ax) * 0.2;
      ay += (y - ay) * 0.2;
      anel.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      if (Math.abs(x - ax) + Math.abs(y - ay) > 0.3) requestAnimationFrame(seguir);
      else seguindo = false;
    }
  }

  /* ---------------- 3. voltar ao topo ---------------- */
  const topo = document.createElement("button");
  topo.type = "button";
  topo.className = "topo";
  topo.setAttribute("aria-label", "Voltar ao topo");
  topo.innerHTML = '<span class="topo__seta" aria-hidden="true">↑</span>';
  document.body.appendChild(topo);

  topo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" }));

  let agendado = false;
  function atualizarTopo() {
    agendado = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    topo.style.setProperty("--p", (p * 360).toFixed(1) + "deg");
    topo.classList.toggle("topo--visivel", scrollY > 600);
  }
  window.addEventListener("scroll", () => {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizarTopo); }
  }, { passive: true });
  atualizarTopo();
})();
