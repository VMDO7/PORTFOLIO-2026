/* =========================================================================
   PORTFÓLIO ESCOLAR — VICTOR MORSOLETTO DE OLIVEIRA
   Animações de scroll e cursor: barra de progresso, navbar que encolhe,
   revelação em cascata, títulos palavra por palavra, linha do tempo,
   números que contam, paralaxe leve, botões magnéticos, spotlight do
   cursor, brilho de borda nos cartões e foto reativa ao scroll.
   Tudo com IntersectionObserver ou requestAnimationFrame — sem bibliotecas.
   ========================================================================= */

(function () {
  "use strict";

  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const temHoverDeVerdade = window.matchMedia("(hover: hover)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    iniciarRevelacaoEmCascata();
    iniciarTitulosPalavraPorPalavra();
    iniciarNumerosQueContam();
    iniciarBarrasDeHabilidade();

    if (!movimentoReduzido && temHoverDeVerdade) {
      iniciarBrilhoDeBordaNosCartoes();
    }

    const itensParallax = iniciarParallax();
    const refsFoto = prepararFotoHero();
    const refsLinhaTempo = prepararLinhaTempo();

    if (movimentoReduzido) {
      // estado final imediato para os efeitos ligados a scroll contínuo
      if (refsLinhaTempo) refsLinhaTempo.itens.forEach((item) => item.classList.add("is-acesa"));
    } else {
      if (temHoverDeVerdade) iniciarBotoesMagneticos();
      iniciarSpotlightHero();
      iniciarLoopPonteiro();
    }

    iniciarCicloDeScroll(itensParallax, refsFoto, refsLinhaTempo);
  });

  /* -----------------------------------------------------------------------
     1. CICLO ÚNICO DE SCROLL (passivo) -> UM requestAnimationFrame
     Alimenta: barra de progresso, navbar, paralaxe, foto do hero e linha
     do tempo. Nenhum destes registra o próprio listener de scroll.
     ---------------------------------------------------------------------- */
  function iniciarCicloDeScroll(itensParallax, refsFoto, refsLinhaTempo) {
    const barra = document.querySelector(".barra-progresso");
    const navbar = document.querySelector(".navbar");

    function atualizarBarraDeProgresso() {
      if (!barra) return;
      const alturaRolavel = document.documentElement.scrollHeight - window.innerHeight;
      const progresso = alturaRolavel > 0 ? window.scrollY / alturaRolavel : 0;
      barra.style.transform = `scaleX(${Math.min(1, Math.max(0, progresso)).toFixed(4)})`;
    }

    function atualizarNavbar() {
      if (!navbar) return;
      const deveEncolher = window.scrollY > 60;
      if (deveEncolher === navbar.classList.contains("esta-encolhida")) return;
      navbar.classList.toggle("esta-encolhida", deveEncolher);
      document.documentElement.style.setProperty(
        "--altura-navbar",
        deveEncolher ? "64px" : "80px"
      );
    }

    function atualizarParallax() {
      if (!itensParallax.length) return;
      const centroViewport = window.innerHeight / 2;
      itensParallax.forEach(({ elemento, fator }) => {
        const rect = elemento.getBoundingClientRect();
        const centroElemento = rect.top + rect.height / 2;
        const deslocamento = (centroElemento - centroViewport) * fator;
        elemento.style.transform = `translateY(${deslocamento.toFixed(2)}px)`;
      });
    }

    function tudo() {
      atualizarBarraDeProgresso();
      atualizarNavbar();
      if (!movimentoReduzido) {
        atualizarParallax();
        atualizarFotoHero(refsFoto);
        atualizarLinhaTempo(refsLinhaTempo);
      }
    }

    let quadroPendente = false;
    function aoRolar() {
      if (quadroPendente) return;
      quadroPendente = true;
      requestAnimationFrame(() => {
        tudo();
        quadroPendente = false;
      });
    }

    window.addEventListener("scroll", aoRolar, { passive: true });
    tudo(); // reflete a posição de carregamento (ex.: usuário recarrega já rolado)
  }

  /* -----------------------------------------------------------------------
     2. REVELAÇÃO EM CASCATA (.reveal -> .is-in)
     Contêineres com [data-stagger] escalonam automaticamente os filhos
     .reveal em 90ms (ou no passo definido em data-stagger). A mesma classe
     também dispara a linha que "se desenha" sob cada sobrancelha, via CSS
     (.sobrancelha.reveal.is-in::after), sem lógica extra aqui.
     ---------------------------------------------------------------------- */
  function calcularAtrasoDeRevelacao(elemento) {
    const pai = elemento.parentElement;
    if (pai && pai.hasAttribute("data-stagger")) {
      const irmaosRevelados = Array.from(pai.children).filter((el) => el.classList.contains("reveal"));
      const indice = irmaosRevelados.indexOf(elemento);
      const passoMs = Number(pai.dataset.stagger) || 90;
      return indice >= 0 ? indice * passoMs : 0;
    }
    return Number(elemento.dataset.delay || 0);
  }

  function iniciarRevelacaoEmCascata() {
    const elementos = document.querySelectorAll(".reveal");
    if (!elementos.length) return;

    if (movimentoReduzido) {
      elementos.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const elemento = entrada.target;
          elemento.style.transitionDelay = `${calcularAtrasoDeRevelacao(elemento)}ms`;
          elemento.classList.add("is-in");
          obs.unobserve(elemento);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    elementos.forEach((el) => observador.observe(el));
  }

  /* -----------------------------------------------------------------------
     3. TÍTULOS QUE MONTAM PALAVRA POR PALAVRA ([data-split])
     Quebra o texto em <span class="split-palavra"><span>palavra</span></span>
     imediatamente (para o layout já nascer estável) e só dispara a subida
     de cada palavra quando o elemento entra na tela.
     ---------------------------------------------------------------------- */
  function dividirEmPalavras(elemento) {
    const palavras = elemento.textContent.trim().split(/\s+/);
    elemento.textContent = "";

    palavras.forEach((palavra, indice) => {
      const fora = document.createElement("span");
      fora.className = "split-palavra";

      const dentro = document.createElement("span");
      dentro.textContent = palavra;
      dentro.style.transitionDelay = `${indice * 55}ms`;

      fora.appendChild(dentro);
      elemento.appendChild(fora);

      if (indice < palavras.length - 1) {
        elemento.appendChild(document.createTextNode(" "));
      }
    });
  }

  function iniciarTitulosPalavraPorPalavra() {
    const elementos = document.querySelectorAll("[data-split]");
    if (!elementos.length) return;

    elementos.forEach(dividirEmPalavras);

    if (movimentoReduzido) {
      elementos.forEach((el) => el.classList.add("is-montado"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("is-montado");
          obs.unobserve(entrada.target);
        });
      },
      { threshold: 0.4 }
    );

    elementos.forEach((el) => observador.observe(el));
  }

  /* -----------------------------------------------------------------------
     4. NÚMEROS QUE CONTAM ([data-contar], usado nas % do currículo)
     ---------------------------------------------------------------------- */
  function easeOutExpo(t) {
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function contarAte(elemento, valorFinal, duracaoMs) {
    const inicio = performance.now();

    function quadro(agora) {
      const progresso = Math.min(1, (agora - inicio) / duracaoMs);
      elemento.textContent = `${Math.round(easeOutExpo(progresso) * valorFinal)}%`;
      if (progresso < 1) requestAnimationFrame(quadro);
    }

    requestAnimationFrame(quadro);
  }

  function iniciarNumerosQueContam() {
    const elementos = document.querySelectorAll("[data-contar]");
    if (!elementos.length) return;

    if (movimentoReduzido) {
      elementos.forEach((el) => { el.textContent = `${el.dataset.contar}%`; });
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const elemento = entrada.target;
          contarAte(elemento, Number(elemento.dataset.contar) || 0, 1600);
          obs.unobserve(elemento);
        });
      },
      { threshold: 0.4 }
    );

    elementos.forEach((el) => observador.observe(el));
  }

  /* -----------------------------------------------------------------------
     5. BARRAS DE HABILIDADE (currículo) — preenchem ao entrar na tela
     ---------------------------------------------------------------------- */
  function iniciarBarrasDeHabilidade() {
    const barras = document.querySelectorAll(".habilidade__barra[data-nivel]");
    if (!barras.length) return;

    const preencher = (barra) => {
      const nivel = barra.dataset.nivel || "0";
      const progresso = barra.querySelector(".habilidade__progresso");
      if (progresso) progresso.style.width = `${nivel}%`;
    };

    if (movimentoReduzido) {
      barras.forEach(preencher);
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          preencher(entrada.target);
          obs.unobserve(entrada.target);
        });
      },
      { threshold: 0.4 }
    );

    barras.forEach((barra) => observador.observe(barra));
  }

  /* -----------------------------------------------------------------------
     6. PARALAXE LEVE DE SEÇÃO ([data-parallax="0.15"])
     A leitura do scroll acontece no ciclo único (seção 1); aqui só
     preparamos a lista de elementos e seus fatores.
     ---------------------------------------------------------------------- */
  function iniciarParallax() {
    if (movimentoReduzido) return [];
    const elementos = document.querySelectorAll("[data-parallax]");
    return Array.from(elementos).map((elemento) => ({
      elemento,
      fator: Number(elemento.dataset.parallax) || 0.1,
    }));
  }

  /* -----------------------------------------------------------------------
     7. FOTO DO HERO REAGE AO SCROLL (eleva + escala 1 -> 1.04)
     ---------------------------------------------------------------------- */
  function prepararFotoHero() {
    const moldura = document.querySelector(".hero__foto-moldura");
    const heroEl = document.querySelector(".hero");
    if (!moldura || !heroEl) return null;
    return { moldura, heroEl };
  }

  function atualizarFotoHero(refs) {
    if (!refs) return;
    const rect = refs.heroEl.getBoundingClientRect();
    const alturaHero = rect.height || 1;
    const progresso = Math.max(0, Math.min(1, -rect.top / alturaHero));
    const escala = 1 + progresso * 0.04;
    const elevacao = -progresso * 14;
    refs.moldura.style.transform = `translateY(${elevacao.toFixed(2)}px) scale(${escala.toFixed(4)})`;
  }

  /* -----------------------------------------------------------------------
     8. LINHA DO TEMPO DO CURRÍCULO — se desenha conforme o scroll avança
     pela seção; cada marcador acende quando a linha o alcança.
     ---------------------------------------------------------------------- */
  function prepararLinhaTempo() {
    const container = document.querySelector(".linha-tempo");
    if (!container) return null;
    const itens = Array.from(container.querySelectorAll(".linha-tempo__item"));
    return { container, itens };
  }

  function atualizarLinhaTempo(refs) {
    if (!refs) return;
    const rect = refs.container.getBoundingClientRect();
    const centroViewport = window.innerHeight * 0.5;
    const progresso = Math.max(0, Math.min(1, (centroViewport - rect.top) / rect.height));
    refs.container.style.setProperty("--progresso-linha", progresso.toFixed(4));

    const alturaTotal = rect.height || 1;
    refs.itens.forEach((item) => {
      const posicaoRelativa = (item.offsetTop + 5) / alturaTotal;
      item.classList.toggle("is-acesa", progresso >= posicaoRelativa);
    });
  }

  /* -----------------------------------------------------------------------
     9. BRILHO DE BORDA NOS CARTÕES (.vidro) — segue o cursor via --mx/--my
     ---------------------------------------------------------------------- */
  function iniciarBrilhoDeBordaNosCartoes() {
    const cartoes = document.querySelectorAll(".vidro");
    if (!cartoes.length) return;

    cartoes.forEach((cartao) => {
      cartao.addEventListener("mousemove", (evento) => {
        const rect = cartao.getBoundingClientRect();
        cartao.style.setProperty("--mx", `${evento.clientX - rect.left}px`);
        cartao.style.setProperty("--my", `${evento.clientY - rect.top}px`);
      });
    });
  }

  /* -----------------------------------------------------------------------
     10 e 11. LOOP DE PONTEIRO SUAVE — usado por botões magnéticos e pelo
     spotlight do cursor no hero. Um único requestAnimationFrame contínuo
     alimenta todas as interpolações registradas (nada de um rAF por efeito).
     ---------------------------------------------------------------------- */
  const callbacksDoLoopDePonteiro = [];

  function registrarNoLoopDePonteiro(callback) {
    callbacksDoLoopDePonteiro.push(callback);
  }

  // o loop roda enquanto o mouse se mexe e para ~1,5 s depois que ele para
  // (antes rodava para sempre, gastando processamento à toa)
  function iniciarLoopPonteiro() {
    if (!callbacksDoLoopDePonteiro.length) return;
    let ultimoMovimento = 0, rodando = false;
    function quadro(agora) {
      callbacksDoLoopDePonteiro.forEach((callback) => callback());
      if (agora - ultimoMovimento < 1500) requestAnimationFrame(quadro);
      else rodando = false;
    }
    window.addEventListener("mousemove", () => {
      ultimoMovimento = performance.now();
      if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
    }, { passive: true });
  }

  function iniciarBotoesMagneticos() {
    const RAIO_ACAO = 80;
    const DESLOCAMENTO_MAX = 6;

    const botoes = document.querySelectorAll(".magnetico");
    if (!botoes.length) return;

    const estados = Array.from(botoes).map((elemento) => ({
      elemento, atualX: 0, atualY: 0, alvoX: 0, alvoY: 0,
    }));

    window.addEventListener("mousemove", (evento) => {
      estados.forEach((estado) => {
        const rect = estado.elemento.getBoundingClientRect();
        const centroX = rect.left + rect.width / 2;
        const centroY = rect.top + rect.height / 2;
        const distanciaX = evento.clientX - centroX;
        const distanciaY = evento.clientY - centroY;
        const distancia = Math.hypot(distanciaX, distanciaY);

        if (distancia < RAIO_ACAO) {
          const forca = 1 - distancia / RAIO_ACAO;
          estado.alvoX = (distanciaX / RAIO_ACAO) * DESLOCAMENTO_MAX * forca;
          estado.alvoY = (distanciaY / RAIO_ACAO) * DESLOCAMENTO_MAX * forca;
        } else {
          estado.alvoX = 0;
          estado.alvoY = 0;
        }
      });
    });

    estados.forEach((estado) => {
      estado.elemento.addEventListener("mouseleave", () => {
        estado.alvoX = 0;
        estado.alvoY = 0;
      });
    });

    registrarNoLoopDePonteiro(() => {
      estados.forEach((estado) => {
        estado.atualX += (estado.alvoX - estado.atualX) * 0.15;
        estado.atualY += (estado.alvoY - estado.atualY) * 0.15;
        estado.elemento.style.transform = `translate(${estado.atualX.toFixed(2)}px, ${estado.atualY.toFixed(2)}px)`;
      });
    });
  }

  function iniciarSpotlightHero() {
    const hero = document.querySelector(".hero");
    const spot = document.querySelector(".hero__spotlight");
    if (!hero || !spot) return;

    const estado = { atualX: 50, atualY: 20, alvoX: 50, alvoY: 20 };

    hero.addEventListener("mousemove", (evento) => {
      const rect = hero.getBoundingClientRect();
      estado.alvoX = ((evento.clientX - rect.left) / rect.width) * 100;
      estado.alvoY = ((evento.clientY - rect.top) / rect.height) * 100;
    });

    registrarNoLoopDePonteiro(() => {
      estado.atualX += (estado.alvoX - estado.atualX) * 0.06;
      estado.atualY += (estado.alvoY - estado.atualY) * 0.06;
      spot.style.setProperty("--sx", `${estado.atualX.toFixed(2)}%`);
      spot.style.setProperty("--sy", `${estado.atualY.toFixed(2)}%`);
    });
  }
})();
