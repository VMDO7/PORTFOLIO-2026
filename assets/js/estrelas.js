/* =========================================================================
   PORTFÓLIO ESCOLAR — VICTOR MORSOLETTO DE OLIVEIRA
   Canvas de estrelas — céu de fundo com paralaxe duplo (scroll + mouse)
   e cintilação suave. Sem bibliotecas externas.
   ========================================================================= */

(function () {
  "use strict";

  const canvas = document.getElementById("estrelas");
  if (!canvas) return;

  const contexto = canvas.getContext("2d");
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // cor de destaque, lida do CSS para o halo das estrelas maiores
  const acentoRgb = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-rgb")
    .trim() || "110, 139, 255";

  // as três profundidades: fração da população, raio, opacidade e fator de paralaxe
  const PROFUNDIDADES = [
    { fracao: 0.55, raioMin: 0.4, raioMax: 0.8, opMin: 0.25, opMax: 0.45, paralaxe: 0.06 },
    { fracao: 0.32, raioMin: 0.7, raioMax: 1.3, opMin: 0.4, opMax: 0.7, paralaxe: 0.14 },
    { fracao: 0.13, raioMin: 1.1, raioMax: 2.0, opMin: 0.6, opMax: 1.0, paralaxe: 0.26 },
  ];

  const AMPLITUDE_MOUSE_MAX = 12; // px, na camada mais à frente
  const NUMERO_HALOS = 6;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let largura = 0;
  let altura = 0;
  let estrelas = [];

  // deslocamento atual/alvo de cada camada (suavizado por interpolação)
  const deslocamentos = PROFUNDIDADES.map(() => ({
    atualX: 0, atualY: 0, alvoX: 0, alvoY: 0,
  }));

  const mouse = { x: 0, y: 0, temPosicao: false };
  let visivel = !document.hidden;
  let quadroAnimacao = null;
  let redimensionarTimeout = null;

  function dimensionarCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    canvas.style.width = largura + "px";
    canvas.style.height = altura + "px";
    contexto.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function gerarEstrelas() {
    const densidadeBase = Math.min(260, Math.round((largura * altura) / 9000));
    const reduzirMobile = largura < 640;
    const densidade = reduzirMobile ? Math.round(densidadeBase * 0.6) : densidadeBase;

    const novaLista = [];
    let indiceGlobal = 0;

    PROFUNDIDADES.forEach((camada, indiceCamada) => {
      const quantidade = Math.round(densidade * camada.fracao);
      for (let i = 0; i < quantidade; i++) {
        novaLista.push({
          x: Math.random() * largura,
          y: Math.random() * altura,
          raio: camada.raioMin + Math.random() * (camada.raioMax - camada.raioMin),
          opacidadeBase: camada.opMin + Math.random() * (camada.opMax - camada.opMin),
          camada: indiceCamada,
          fase: Math.random() * Math.PI * 2,
          velocidadeFase: 0.4 + Math.random() * 0.5, // ciclo lento, nada de piscar rápido
          halo: false,
          indice: indiceGlobal++,
        });
      }
    });

    // marca algumas estrelas maiores (da camada da frente) para ganharem halo
    const candidatasHalo = novaLista.filter((e) => e.camada === 2);
    for (let i = 0; i < Math.min(NUMERO_HALOS, candidatasHalo.length); i++) {
      const alvo = candidatasHalo[Math.floor(Math.random() * candidatasHalo.length)];
      alvo.halo = true;
    }

    estrelas = novaLista;
  }

  function desenhar() {
    contexto.clearRect(0, 0, largura, altura);

    for (let i = 0; i < estrelas.length; i++) {
      const estrela = estrelas[i];
      const desloc = deslocamentos[estrela.camada];

      const x = estrela.x + desloc.atualX;
      const y = estrela.y + desloc.atualY;

      let opacidade = estrela.opacidadeBase;
      if (!movimentoReduzido) {
        const cintilacao = Math.sin(estrela.fase) * 0.35;
        opacidade = Math.max(0.05, Math.min(1, estrela.opacidadeBase + cintilacao * estrela.opacidadeBase));
      }

      if (estrela.halo) {
        const raioHalo = estrela.raio * 7;
        const gradiente = contexto.createRadialGradient(x, y, 0, x, y, raioHalo);
        gradiente.addColorStop(0, `rgba(${acentoRgb}, ${(opacidade * 0.35).toFixed(3)})`);
        gradiente.addColorStop(1, `rgba(${acentoRgb}, 0)`);
        contexto.fillStyle = gradiente;
        contexto.beginPath();
        contexto.arc(x, y, raioHalo, 0, Math.PI * 2);
        contexto.fill();
      }

      contexto.beginPath();
      contexto.fillStyle = `rgba(255, 255, 255, ${opacidade.toFixed(3)})`;
      contexto.arc(x, y, estrela.raio, 0, Math.PI * 2);
      contexto.fill();
    }
  }

  function passo() {
    if (!visivel) { quadroAnimacao = null; return; }

    // interpolação suave do deslocamento de cada camada em direção ao alvo
    deslocamentos.forEach((d) => {
      d.atualX += (d.alvoX - d.atualX) * 0.05;
      d.atualY += (d.alvoY - d.atualY) * 0.05;
    });

    estrelas.forEach((estrela) => { estrela.fase += 0.012 * estrela.velocidadeFase; });

    desenhar();
    quadroAnimacao = requestAnimationFrame(passo);
  }

  function atualizarAlvosDeslocamento() {
    const scrollY = window.scrollY || 0;
    const mouseNormX = mouse.temPosicao ? (mouse.x / largura) * 2 - 1 : 0;
    const mouseNormY = mouse.temPosicao ? (mouse.y / altura) * 2 - 1 : 0;

    PROFUNDIDADES.forEach((camada, indice) => {
      const escalaMouse = camada.paralaxe / 0.26; // camada da frente = amplitude cheia
      deslocamentos[indice].alvoX = mouseNormX * AMPLITUDE_MOUSE_MAX * escalaMouse;
      deslocamentos[indice].alvoY = -scrollY * camada.paralaxe + mouseNormY * AMPLITUDE_MOUSE_MAX * escalaMouse;
    });
  }

  function iniciar() {
    dimensionarCanvas();
    gerarEstrelas();

    if (movimentoReduzido) {
      desenhar(); // desenha uma vez, parado, sem paralaxe nem cintilação
      return;
    }

    atualizarAlvosDeslocamento();
    if (!quadroAnimacao) quadroAnimacao = requestAnimationFrame(passo);
  }

  if (!movimentoReduzido) {
    window.addEventListener("scroll", atualizarAlvosDeslocamento, { passive: true });

    window.addEventListener("mousemove", (evento) => {
      mouse.x = evento.clientX;
      mouse.y = evento.clientY;
      mouse.temPosicao = true;
      atualizarAlvosDeslocamento();
    });

    document.addEventListener("visibilitychange", () => {
      visivel = !document.hidden;
      if (visivel && !quadroAnimacao) quadroAnimacao = requestAnimationFrame(passo);
    });
  }

  window.addEventListener("resize", () => {
    clearTimeout(redimensionarTimeout);
    redimensionarTimeout = setTimeout(() => {
      dimensionarCanvas();
      gerarEstrelas();
      if (movimentoReduzido) desenhar();
    }, 150);
  });

  iniciar();
})();
