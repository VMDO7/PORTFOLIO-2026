/* =========================================================================
   PORTFÓLIO ESCOLAR — VICTOR MORSOLETTO DE OLIVEIRA
   Interface: menu mobile, link ativo da navbar, abas/chips com indicador
   deslizante, acordeão de tarefas e o texto que se digita no hero.
   As animações de scroll e cursor vivem em assets/js/animacoes.js, e o
   céu de estrelas em assets/js/estrelas.js.
   ========================================================================= */

(function () {
  "use strict";

  // Preferência do usuário por menos movimento na tela.
  // Usada aqui só para a digitação do hero (as demais animações estão
  // em animacoes.js e já tratam essa preferência por conta própria).
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    iniciarMenuMobile();
    marcarLinkAtivo();
    iniciarAbasEChips();
    iniciarAcordeaoDeTarefas();
    iniciarTextoDigitado();
  });

  /* -----------------------------------------------------------------------
     1. MENU MOBILE
     ---------------------------------------------------------------------- */
  function iniciarMenuMobile() {
    const botao = document.querySelector(".nav__burguer");
    const lista = document.querySelector(".nav__lista");
    if (!botao || !lista) return;

    botao.addEventListener("click", () => {
      const aberto = lista.classList.toggle("is-aberto");
      botao.classList.toggle("is-aberto", aberto);
      botao.setAttribute("aria-expanded", String(aberto));
    });

    // fecha o menu ao clicar em um link (evita ficar aberto ao navegar)
    lista.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        lista.classList.remove("is-aberto");
        botao.classList.remove("is-aberto");
        botao.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* -----------------------------------------------------------------------
     2. LINK ATIVO DA NAVBAR (via data-page / data-nav)
     ---------------------------------------------------------------------- */
  function marcarLinkAtivo() {
    const paginaAtual = document.body.dataset.page;
    if (!paginaAtual) return;

    document.querySelectorAll(".nav__link[data-nav]").forEach((link) => {
      if (link.dataset.nav === paginaAtual) {
        link.classList.add("is-ativo");
      }
    });
  }

  /* -----------------------------------------------------------------------
     3. ABAS DE TRIMESTRE E CHIPS DE SUB-MATÉRIA (genérico)
     Botões usam data-grupo + data-alvo; painéis usam data-painel + id.
     Cada grupo de botões ganha um indicador deslizante — um único elemento
     absoluto, criado em JavaScript e reposicionado por transform, nunca
     um ::after por botão.
     ---------------------------------------------------------------------- */
  function iniciarAbasEChips() {
    const botoes = document.querySelectorAll("[data-grupo][data-alvo]");
    if (!botoes.length) return;

    // agrupa os botões por "data-grupo" para saber quais desativar juntos
    const grupos = {};
    botoes.forEach((botao) => {
      const grupo = botao.dataset.grupo;
      if (!grupos[grupo]) grupos[grupo] = [];
      grupos[grupo].push(botao);
    });

    // cria o indicador deslizante de cada grupo, como primeiro filho do
    // contêiner que os botões compartilham (.abas ou .chips)
    const indicadores = {};
    Object.keys(grupos).forEach((grupo) => {
      const container = grupos[grupo][0].parentElement;
      if (!container) return;

      const classeIndicador = container.classList.contains("chips") ? "chips__indicador" : "abas__indicador";
      const indicador = document.createElement("span");
      indicador.className = classeIndicador;
      indicador.setAttribute("aria-hidden", "true");
      container.insertBefore(indicador, container.firstChild);
      indicadores[grupo] = indicador;
    });

    function estaVisivel(elemento) {
      return elemento.offsetParent !== null;
    }

    function posicionarIndicador(botao) {
      const indicador = indicadores[botao.dataset.grupo];
      if (!indicador || !estaVisivel(botao)) return;
      indicador.style.width = `${botao.offsetWidth}px`;
      indicador.style.transform = `translateX(${botao.offsetLeft}px)`;
    }

    function reposicionarTodosOsVisiveis() {
      Object.keys(grupos).forEach((grupo) => {
        const ativo = grupos[grupo].find((b) => b.classList.contains("is-ativo"));
        if (ativo) posicionarIndicador(ativo);
      });
    }

    botoes.forEach((botao) => {
      botao.addEventListener("click", () => {
        const grupo = botao.dataset.grupo;
        const alvoId = botao.dataset.alvo;

        // desativa os botões e painéis do mesmo grupo
        grupos[grupo].forEach((outroBotao) => {
          outroBotao.classList.remove("is-ativo");
          const painel = document.getElementById(outroBotao.dataset.alvo);
          if (painel) painel.classList.remove("is-ativo");
        });

        // ativa o botão clicado e seu painel correspondente
        botao.classList.add("is-ativo");
        const painelAlvo = document.getElementById(alvoId);
        if (painelAlvo) painelAlvo.classList.add("is-ativo");

        // um clique pode revelar um sub-grupo antes escondido (ex.: trocar
        // de sub-matéria no Técnico) — reposiciona todos os indicadores que
        // acabaram de ficar visíveis, não só o do botão clicado
        reposicionarTodosOsVisiveis();
      });
    });

    reposicionarTodosOsVisiveis();
    window.addEventListener("resize", reposicionarTodosOsVisiveis);
  }

  /* -----------------------------------------------------------------------
     4. ACORDEÃO DE TAREFAS (.tarefa -> .is-aberta)
     ---------------------------------------------------------------------- */
  function iniciarAcordeaoDeTarefas() {
    const cabecalhos = document.querySelectorAll(".tarefa__cabecalho");
    if (!cabecalhos.length) return;

    cabecalhos.forEach((cabecalho) => {
      cabecalho.addEventListener("click", () => {
        const tarefa = cabecalho.closest(".tarefa");
        if (!tarefa) return;
        const aberta = tarefa.classList.toggle("is-aberta");
        cabecalho.setAttribute("aria-expanded", String(aberta));
      });
    });
  }

  /* -----------------------------------------------------------------------
     5. TEXTO DIGITADO NO HERO
     ---------------------------------------------------------------------- */
  function iniciarTextoDigitado() {
    const elemento = document.querySelector(".hero__funcao-texto");
    if (!elemento) return;

    const frases = [
      "Estudante do 3º ano",
      "Turma 3A",
      "Futuro engenheiro civil",
      "Desenvolvimento de Sistemas",
    ];

    if (movimentoReduzido) {
      elemento.textContent = frases[0];
      return;
    }

    const VELOCIDADE_DIGITANDO = 85;
    const VELOCIDADE_APAGANDO = 45;
    const PAUSA_PALAVRA_COMPLETA = 1700;

    let indiceFrase = 0;
    let indiceLetra = 0;
    let apagando = false;

    function passo() {
      const fraseAtual = frases[indiceFrase];

      if (!apagando) {
        indiceLetra++;
        elemento.textContent = fraseAtual.slice(0, indiceLetra);

        if (indiceLetra === fraseAtual.length) {
          apagando = true;
          setTimeout(passo, PAUSA_PALAVRA_COMPLETA);
          return;
        }
        setTimeout(passo, VELOCIDADE_DIGITANDO);
      } else {
        indiceLetra--;
        elemento.textContent = fraseAtual.slice(0, indiceLetra);

        if (indiceLetra === 0) {
          apagando = false;
          indiceFrase = (indiceFrase + 1) % frases.length;
        }
        setTimeout(passo, VELOCIDADE_APAGANDO);
      }
    }

    setTimeout(passo, VELOCIDADE_DIGITANDO);
  }
})();
