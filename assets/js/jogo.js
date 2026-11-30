/* =========================================================================
   LANCE LIVRE — minijogo de basquete da página inicial
   Arraste a partir da bola (como um estilingue), mire e solte para
   arremessar. A cesta se move; cesta limpa (sem tocar no aro) vale 3,
   com toque no aro vale 2. Rodada de 45 segundos; o recorde fica salvo
   no navegador (localStorage).
   ========================================================================= */
(function () {
  "use strict";

  const raiz = document.querySelector("[data-jogo]");
  if (!raiz) return;

  const canvas = raiz.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const elPontos = raiz.querySelector("[data-jogo-pontos]");
  const elTempo = raiz.querySelector("[data-jogo-tempo]");
  const elRecorde = raiz.querySelector("[data-jogo-recorde]");
  const elSequencia = raiz.querySelector("[data-jogo-sequencia]");
  const tela = raiz.querySelector("[data-jogo-tela]");
  const telaTitulo = raiz.querySelector("[data-jogo-tela-titulo]");
  const telaTexto = raiz.querySelector("[data-jogo-tela-texto]");
  const botao = raiz.querySelector("[data-jogo-iniciar]");

  // mundo lógico fixo; o canvas é escalado para o tamanho da tela
  const W = 960, H = 540;
  const GRAVIDADE = 0.42;
  const RAIO_BOLA = 17;
  const ARO_Y = 190, ARO_MEIO = 40, RAIO_ARO = 4;
  const INICIO = { x: W / 2, y: H - 70 };
  const DURACAO = 45;
  const CHAVE_RECORDE = "lanceLivreRecorde";

  const VERMELHO = "#861313";
  const VERMELHO_CLARO = "#C62828";
  const PAPEL = "#F1EDE6";

  let recorde = 0;
  try { recorde = parseInt(localStorage.getItem(CHAVE_RECORDE), 10) || 0; } catch (e) {}
  elRecorde.textContent = recorde;

  const estado = {
    rodando: false,
    pontos: 0,
    sequencia: 0,
    tempo: DURACAO,
    t: 0,
    cestaX: W / 2,
    bola: novaBola(),
    mirando: false,
    puxao: null,
    textos: [],   // textos flutuantes (+3, CESTA LIMPA...)
    rede: 0,      // balanço da rede após uma cesta
  };

  function novaBola() {
    return { x: INICIO.x, y: INICIO.y, vx: 0, vy: 0, voando: false, tocou: false, marcou: false, giro: 0, vida: 0 };
  }

  /* ---------------- tamanho / escala ---------------- */
  let escala = 1;
  function redimensionar() {
    const largura = canvas.clientWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    escala = largura / W;
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(largura * (H / W) * dpr);
    ctx.setTransform(escala * dpr, 0, 0, escala * dpr, 0, 0);
  }
  window.addEventListener("resize", redimensionar);
  redimensionar();

  /* ---------------- geometria da cesta ---------------- */
  function aros() {
    return [
      { x: estado.cestaX - ARO_MEIO, y: ARO_Y },
      { x: estado.cestaX + ARO_MEIO, y: ARO_Y },
    ];
  }
  function tabela() {
    const x = estado.cestaX + ARO_MEIO + 18;
    return { x, y1: ARO_Y - 95, y2: ARO_Y + 18 };
  }

  /* ---------------- entrada (arrastar e soltar) ---------------- */
  function pontoLogico(e) {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (!estado.rodando || estado.bola.voando) return;
    const p = pontoLogico(e);
    if (Math.hypot(p.x - estado.bola.x, p.y - estado.bola.y) > 90) return;
    estado.mirando = true;
    estado.puxao = { x: 0, y: 0 };
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!estado.mirando) return;
    const p = pontoLogico(e);
    let dx = estado.bola.x - p.x, dy = estado.bola.y - p.y;
    const max = 170, d = Math.hypot(dx, dy);
    if (d > max) { dx *= max / d; dy *= max / d; }
    estado.puxao = { x: dx, y: dy };
  });

  function soltar() {
    if (!estado.mirando) return;
    estado.mirando = false;
    const p = estado.puxao;
    estado.puxao = null;
    if (!p || Math.hypot(p.x, p.y) < 12) return;
    const b = estado.bola;
    b.vx = p.x * 0.135;
    b.vy = p.y * 0.135;
    b.voando = true;
  }
  canvas.addEventListener("pointerup", soltar);
  canvas.addEventListener("pointercancel", soltar);

  /* ---------------- física ---------------- */
  function colidirComPonto(b, px, py, raio) {
    const dx = b.x - px, dy = b.y - py;
    const d = Math.hypot(dx, dy);
    const min = RAIO_BOLA + raio;
    if (d === 0 || d >= min) return false;
    const nx = dx / d, ny = dy / d;
    b.x = px + nx * min;
    b.y = py + ny * min;
    const vn = b.vx * nx + b.vy * ny;
    if (vn < 0) {
      b.vx -= 1.55 * vn * nx;
      b.vy -= 1.55 * vn * ny;
    }
    return true;
  }

  function passoFisica() {
    const b = estado.bola;
    if (!b.voando) return;
    const yAntes = b.y;

    b.vy += GRAVIDADE;
    b.x += b.vx;
    b.y += b.vy;
    b.giro += b.vx * 0.03;
    b.vida++;

    // aro
    aros().forEach((a) => { if (colidirComPonto(b, a.x, a.y, RAIO_ARO)) b.tocou = true; });

    // tabela
    const tb = tabela();
    if (b.x + RAIO_BOLA > tb.x && b.x - RAIO_BOLA < tb.x + 8 && b.y > tb.y1 && b.y < tb.y2) {
      if (b.vx > 0) { b.x = tb.x - RAIO_BOLA; b.vx *= -0.55; b.tocou = true; }
    }

    // paredes laterais
    if (b.x < RAIO_BOLA) { b.x = RAIO_BOLA; b.vx *= -0.6; }
    if (b.x > W - RAIO_BOLA) { b.x = W - RAIO_BOLA; b.vx *= -0.6; }

    // cesta: atravessou a linha do aro descendo, entre os dois lados
    const [l, r] = aros();
    if (!b.marcou && b.vy > 0 && yAntes < ARO_Y && b.y >= ARO_Y && b.x > l.x + 4 && b.x < r.x - 4) {
      b.marcou = true;
      const valor = b.tocou ? 2 : 3;
      estado.pontos += valor;
      estado.sequencia++;
      estado.rede = 1;
      const bonus = estado.sequencia >= 3 ? " · EM CHAMAS" : "";
      flutuar(b.tocou ? `+2${bonus}` : `CESTA LIMPA +3${bonus}`, estado.cestaX, ARO_Y - 40);
      atualizarPlacar();
    }

    // saiu da tela ou demorou demais: volta para o início
    if (b.y > H + 60 || b.vida > 360) {
      if (!b.marcou) {
        estado.sequencia = 0;
        flutuar("ERROU", b.x < W / 2 ? 140 : W - 140, H - 120);
        atualizarPlacar();
      }
      estado.bola = novaBola();
    }
  }

  function flutuar(texto, x, y) {
    estado.textos.push({ texto, x, y, vida: 70 });
  }

  /* ---------------- desenho ---------------- */
  function desenharQuadra() {
    ctx.fillStyle = "#0B0B0B";
    ctx.fillRect(0, 0, W, H);

    // linhas da quadra em vermelho escuro
    ctx.strokeStyle = "rgba(134, 19, 19, 0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(W / 2, H + 40, 330, Math.PI, 0);
    ctx.stroke();
    ctx.strokeRect(W / 2 - 130, H - 210, 260, 260);
    ctx.beginPath();
    ctx.arc(W / 2, H - 210, 80, Math.PI, 0);
    ctx.stroke();

    // marca d'água
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "160px 'Archivo Black', 'Arial Black', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("VM", W / 2, H / 2 + 60);
    ctx.restore();
  }

  function desenharCesta() {
    const tb = tabela();
    const [l, r] = aros();

    // tabela
    ctx.fillStyle = "rgba(241, 237, 230, 0.08)";
    ctx.strokeStyle = PAPEL;
    ctx.lineWidth = 4;
    ctx.fillRect(tb.x, tb.y1, 8, tb.y2 - tb.y1);
    ctx.strokeRect(tb.x, tb.y1, 8, tb.y2 - tb.y1);
    // suporte
    ctx.beginPath();
    ctx.moveTo(tb.x + 8, (tb.y1 + tb.y2) / 2);
    ctx.lineTo(tb.x + 40, (tb.y1 + tb.y2) / 2 - 30);
    ctx.stroke();

    // rede (balança depois de uma cesta)
    const balanco = Math.sin(estado.t * 0.5) * 6 * estado.rede;
    ctx.strokeStyle = "rgba(241, 237, 230, 0.75)";
    ctx.lineWidth = 1.6;
    const fundoY = ARO_Y + 58;
    for (let i = 0; i <= 6; i++) {
      const xTopo = l.x + ((r.x - l.x) * i) / 6;
      const xFundo = estado.cestaX - 22 + (44 * i) / 6 + balanco;
      ctx.beginPath();
      ctx.moveTo(xTopo, ARO_Y);
      ctx.lineTo(xFundo, fundoY);
      ctx.stroke();
    }
    for (let k = 1; k <= 3; k++) {
      const y = ARO_Y + (58 * k) / 4;
      const meia = ARO_MEIO - (18 * k) / 4;
      ctx.beginPath();
      ctx.moveTo(estado.cestaX - meia + balanco * (k / 4), y);
      ctx.lineTo(estado.cestaX + meia + balanco * (k / 4), y);
      ctx.stroke();
    }

    // aro
    ctx.strokeStyle = VERMELHO_CLARO;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.lineTo(r.x, r.y);
    ctx.stroke();
  }

  function desenharBola(b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.giro);
    ctx.fillStyle = VERMELHO_CLARO;
    ctx.beginPath();
    ctx.arc(0, 0, RAIO_BOLA, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#080808";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, RAIO_BOLA, 0, Math.PI * 2);
    ctx.moveTo(-RAIO_BOLA, 0); ctx.lineTo(RAIO_BOLA, 0);
    ctx.moveTo(0, -RAIO_BOLA); ctx.lineTo(0, RAIO_BOLA);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-RAIO_BOLA * 1.25, 0, RAIO_BOLA * 0.9, -0.9, 0.9);
    ctx.arc(RAIO_BOLA * 1.25, 0, RAIO_BOLA * 0.9, Math.PI - 0.9, Math.PI + 0.9);
    ctx.stroke();
    ctx.restore();
  }

  function desenharMira() {
    if (!estado.mirando || !estado.puxao) return;
    const b = estado.bola;
    // elástico
    ctx.strokeStyle = "rgba(241, 237, 230, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - estado.puxao.x, b.y - estado.puxao.y);
    ctx.stroke();
    // trajetória prevista
    let x = b.x, y = b.y, vx = estado.puxao.x * 0.135, vy = estado.puxao.y * 0.135;
    ctx.fillStyle = PAPEL;
    for (let i = 0; i < 40; i++) {
      vy += GRAVIDADE; x += vx; y += vy;
      if (i % 3 === 0) {
        ctx.globalAlpha = 1 - i / 40;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function desenharTextos() {
    ctx.textAlign = "center";
    estado.textos.forEach((t) => {
      ctx.globalAlpha = Math.min(1, t.vida / 30);
      ctx.fillStyle = t.texto === "ERROU" ? "rgba(241, 237, 230, 0.6)" : PAPEL;
      ctx.font = "28px 'Archivo Black', 'Arial Black', sans-serif";
      ctx.fillText(t.texto, t.x, t.y);
      t.y -= 0.8;
      t.vida--;
    });
    ctx.globalAlpha = 1;
    estado.textos = estado.textos.filter((t) => t.vida > 0);
  }

  function desenharDica() {
    if (!estado.rodando || estado.bola.voando || estado.mirando) return;
    ctx.save();
    ctx.globalAlpha = 0.45 + Math.sin(estado.t * 0.08) * 0.25;
    ctx.strokeStyle = PAPEL;
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(estado.bola.x, estado.bola.y, 40, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  /* ---------------- laço principal ---------------- */
  let ultimo = 0, acumulado = 0;
  // só desenha quando a quadra está na tela (ou numa partida em andamento)
  let naTela = false, laco = false;
  function ligarLaco() {
    if (laco) return;
    laco = true;
    ultimo = 0;
    requestAnimationFrame(quadro);
  }
  new IntersectionObserver((entradas) => {
    naTela = entradas[0].isIntersecting;
    if (naTela) ligarLaco();
  }).observe(canvas);

  function quadro(agora) {
    const dt = Math.min(0.05, (agora - (ultimo || agora)) / 1000);
    ultimo = agora;

    if (estado.rodando) {
      estado.tempo -= dt;
      if (estado.tempo <= 0) { estado.tempo = 0; terminar(); }
      elTempo.textContent = Math.ceil(estado.tempo);
    }

    // física em passos fixos de 1/60 s
    acumulado += dt;
    while (acumulado >= 1 / 60) {
      estado.t++;
      // a cesta anda mais rápido e mais longe conforme os pontos sobem
      const amplitude = Math.min(320, 60 + estado.pontos * 9);
      const velocidade = 0.012 + Math.min(0.02, estado.pontos * 0.0006);
      estado.cestaX = W / 2 + Math.sin(estado.t * velocidade) * amplitude;
      estado.rede *= 0.97;
      passoFisica();
      acumulado -= 1 / 60;
    }

    desenharQuadra();
    desenharCesta();
    desenharMira();
    desenharBola(estado.bola);
    desenharDica();
    desenharTextos();

    if (naTela || estado.rodando) requestAnimationFrame(quadro);
    else laco = false;
  }

  function atualizarPlacar() {
    elPontos.textContent = estado.pontos;
    elSequencia.textContent = estado.sequencia;
    raiz.classList.toggle("jogo--em-chamas", estado.sequencia >= 3);
  }

  function iniciar() {
    estado.rodando = true;
    estado.pontos = 0;
    estado.sequencia = 0;
    estado.tempo = DURACAO;
    estado.bola = novaBola();
    estado.textos = [];
    atualizarPlacar();
    tela.hidden = true;
  }

  function terminar() {
    estado.rodando = false;
    estado.mirando = false;
    let novo = false;
    if (estado.pontos > recorde) {
      recorde = estado.pontos;
      novo = true;
      try { localStorage.setItem(CHAVE_RECORDE, String(recorde)); } catch (e) {}
      elRecorde.textContent = recorde;
    }
    telaTitulo.textContent = novo ? "Novo recorde!" : "Fim de jogo";
    telaTexto.textContent = `${estado.pontos} pontos · recorde ${recorde}`;
    botao.textContent = "Jogar de novo";
    tela.hidden = false;
    raiz.classList.remove("jogo--em-chamas");
  }

  botao.addEventListener("click", () => { iniciar(); ligarLaco(); });
})();
