/* =========================================================================
   PORTFÓLIO ESCOLAR — 3º TRIMESTRE
   As atividades do 3º trimestre ficam todas aqui, como dados. O script
   monta o painel de cada matéria (cartões de resumo + acordeão de tarefas)
   dentro de <div data-t3="materia"> usando os mesmos componentes do resto
   do site (.resumo-card, .tarefa, .tags, .anexo).

   Precisa ser carregado ANTES de main.js e animacoes.js (todos com defer):
   assim o HTML já existe quando o acordeão, as revelações e o brilho dos
   cartões são ligados.

   Para adicionar uma atividade: copie um objeto de "tarefas" e preencha.
   Campos opcionais que não existirem simplesmente não aparecem.
   ========================================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     1. DADOS
     ---------------------------------------------------------------------- */
  const TRIMESTRE_3 = {
    /* ============================ LINGUAGENS ============================ */
    linguagem: {
      resumo: {
        estudei:
          "Narrativas com hiperlinks, a partir do grupo Secos e Molhados, e a redação dissertativa no modelo do ENEM.",
        trabalhos:
          "Um site com uma narrativa em hiperlinks sobre o Secos e Molhados e uma redação na plataforma Imagine, avaliada com 720 pontos.",
        ficou:
          "Percebi como a organização das páginas muda a forma de ler um texto e como a revisão deixa a escrita mais clara.",
      },
      tarefas: [
        {
          titulo: "Narrativa com hiperlinks — Secos e Molhados",
          disciplina: "Linguagens",
          tags: ["Site", "C3", "H15"],
          fiz:
            "Criei uma narrativa com hiperlinks sobre o Secos e Molhados e organizei todo o conteúdo em um site. O projeto está publicado no Netlify e o código-fonte fica no GitHub.",
          aprendi:
            "A atividade juntou o estudo de manifestações artísticas com o meu interesse por programação. Montando as páginas, percebi como a forma de organizar e ligar o conteúdo influencia a leitura.",
          competencias: [
            {
              codigo: "C3",
              texto:
                "Articular aspectos das identidades em textos e manifestações artísticas e culturais, considerando as práticas sociais e linguagens utilizadas.",
            },
          ],
          habilidades: [
            {
              codigo: "H15",
              texto:
                "Produzir trabalhos individuais e coletivos, explorando materiais e técnicas ligados a composições artísticas e práticas corporais.",
            },
          ],
          capa: { formato: "Site", plataforma: "Netlify · GitHub" },
          links: [
            { nome: "Site da narrativa", plataforma: "Netlify", url: "https://gregarious-dolphin-97db43.netlify.app/" },
            { nome: "Código-fonte do site", plataforma: "GitHub", url: "https://github.com/Pingusto193/AtividadeSecosEMolhados" },
          ],
        },
        {
          titulo: "Redação — plataforma Imagine / ENEM",
          disciplina: "Linguagens",
          tags: ["Redação", "Nota: 720", "C4", "H22"],
          tema:
            "Os desafios para o desenvolvimento da leitura crítica em uma sociedade marcada pelo consumo acelerado de informações.",
          fiz:
            "Escrevi uma redação no modelo do ENEM na plataforma Imagine, organizando minhas ideias de acordo com o tema e com a estrutura pedida. O texto recebeu 720 pontos.",
          aprendi:
            "A atividade me ajudou a desenvolver melhor meus argumentos e a perceber o quanto a revisão é importante para deixar o texto mais claro.",
          competencias: [
            { codigo: "C4", texto: "Produzir textos orais e escritos para diferentes propósitos de comunicação." },
          ],
          habilidades: [
            { codigo: "H22", texto: "Produzir textos técnicos de acordo com uma estrutura estabelecida." },
          ],
          evidencia: {
            src: "../assets/arquivos/linguagem/redacao-imagine-720.png",
            largura: 2047,
            altura: 195,
            alt: "Captura da plataforma Imagine com o tema da redação e a nota 720.",
            legenda: "Registro da redação na plataforma Imagine — 720 pontos",
          },
        },
      ],
    },

    /* ============================ MATEMÁTICA ============================ */
    matematica: {
      resumo: {
        estudei: "O ciclo trigonométrico e a relação entre os ângulos e as suas representações.",
        trabalhos:
          "Um projeto reunindo todas as etapas do estudo do ciclo trigonométrico, com descrição, competência e habilidades.",
        ficou:
          "Consegui visualizar melhor o conteúdo e entender como a Matemática representa fenômenos periódicos.",
      },
      tarefas: [
        {
          titulo: "Ciclo trigonométrico",
          disciplina: "Matemática",
          tags: ["Projeto", "C2", "H5", "H16"],
          fiz:
            "Trabalhei os conceitos do ciclo trigonométrico e a relação entre os ângulos e as suas representações, reunindo as etapas do estudo em um projeto.",
          objetivo:
            "Apresentar todas as etapas do projeto sobre o ciclo trigonométrico, com descrição, competência e habilidades.",
          aprendi:
            "O projeto me ajudou a visualizar o conteúdo e a compreender como a Matemática é usada para representar fenômenos periódicos.",
          competencias: [
            {
              codigo: "C2",
              texto:
                "Reconhecer e utilizar linguagem algébrica para expressar relações entre grandezas e criar modelos descritivos conectados a fenômenos naturais e tecnológicos.",
            },
          ],
          habilidades: [
            { codigo: "H5", texto: "Ler e interpretar diferentes linguagens e representações envolvendo variações de grandezas." },
            { codigo: "H16", texto: "Compreender e construir modelos de fenômenos periódicos." },
          ],
          capa: { formato: "Projeto", plataforma: "Canva" },
          links: [{ nome: "Projeto: ciclo trigonométrico", plataforma: "Canva", url: "https://canva.link/3trj2kdfjqi9z0c" }],
        },
      ],
    },

    /* ======================== CIÊNCIAS DA NATUREZA ======================= */
    natureza: {
      resumo: {
        estudei:
          "Ciclos biogeoquímicos em Biologia, o magnetismo por trás do carregador sem fio em Física e os óleos essenciais em Química.",
        trabalhos:
          "Um painel sobre os ciclos biogeoquímicos, um infográfico sobre o carregamento sem fio e um e-book sobre o limão-galego, com o vídeo da extração do óleo.",
        ficou:
          "Consegui ligar o conteúdo das três disciplinas ao ambiente, a uma tecnologia do dia a dia e a um processo feito na prática.",
      },
      tarefas: [
        {
          titulo: "Ciclos biogeoquímicos",
          disciplina: "Biologia",
          tags: ["Painel", "C1", "C2", "C5"],
          fiz:
            "Estudei os ciclos biogeoquímicos e a circulação dos elementos na natureza, organizando as informações em um painel no Canva.",
          objetivo:
            "Organizar um painel, em formato de infográfico ou apresentação, explicando os ciclos biogeoquímicos.",
          aprendi:
            "Organizar as informações me ajudou a entender as relações entre os seres vivos, o ambiente e as interferências humanas nesses ciclos.",
          competencias: [{ codigo: "C1" }, { codigo: "C2" }, { codigo: "C5" }],
          habilidades: [
            { codigo: "H4", texto: "Identificar informações relevantes em textos, diagramas, gráficos, imagens e tabelas." },
            { codigo: "H11", texto: "Empregar observação, hipóteses, experimentação, coleta de dados e conclusões." },
            {
              codigo: "H24",
              texto:
                "Descrever propriedades físicas, químicas e/ou biológicas dos materiais e relacioná-las às finalidades.",
            },
          ],
          capa: { formato: "Painel", plataforma: "Canva" },
          links: [
            {
              nome: "Ciclos biogeoquímicos",
              plataforma: "Canva",
              url: "https://www.canva.com/design/DAHZ2iqavAA/o_jIkxy1Euk8TNLNhs2w0g/edit",
            },
          ],
        },
        {
          titulo: "Magnetismo no mundo real: carregador sem fio",
          disciplina: "Física",
          tags: ["Infográfico", "C5"],
          fiz:
            "Pesquisei como funciona o carregamento sem fio e a sua relação com o magnetismo, e organizei as informações em um infográfico.",
          objetivo: "Produzir um infográfico sobre uma aplicação do magnetismo: o carregamento sem fio.",
          aprendi: "A atividade me ajudou a relacionar a Física com uma tecnologia que faz parte do meu cotidiano.",
          competencias: [{ codigo: "C5" }],
          habilidades: [
            { codigo: "H26", texto: "Utilizar manuais para conhecer processos de instalação e operação de equipamentos." },
            {
              codigo: "H27",
              texto: "Executar testes para comparar serviços, materiais e produtos por custo, eficiência, riscos e benefícios.",
            },
            { codigo: "H28", texto: "Reconhecer nomenclaturas e códigos científicos e tecnológicos." },
          ],
          capa: { formato: "Infográfico", plataforma: "Canva" },
          links: [{ nome: "Infográfico: carregador sem fio", plataforma: "Canva", url: "https://canva.link/t7potlizlqrl1bi" }],
        },
        {
          titulo: "Óleos essenciais: limão-galego",
          disciplina: "Química",
          tags: ["E-book", "Vídeo", "C5"],
          fiz:
            "Estudei o limão-galego (Citrus aurantiifolia) e o óleo essencial presente na sua casca, relacionando a composição química com as funções orgânicas e com o processo de destilação. A extração foi feita pelo grupo e registrada em vídeo.",
          objetivo:
            "Produzir um e-book sobre o Citrus aurantiifolia, a composição do seu óleo essencial e a destilação, acompanhado do vídeo da extração.",
          competencias: [{ codigo: "C5" }],
          habilidades: [
            { codigo: "H12", texto: "Relacionar informações para construir modelos em Ciência e Tecnologia." },
            { codigo: "H24", texto: "Descrever propriedades dos materiais e relacioná-las às finalidades." },
            { codigo: "H25", texto: "Identificar matérias-primas e etapas de transformação." },
          ],
          capa: { formato: "E-book + vídeo", plataforma: "Google Docs · Google Drive" },
          links: [
            {
              nome: "Limão-galego — estudo da planta e de seu óleo essencial",
              plataforma: "Google Docs",
              url: "https://docs.google.com/document/d/1xbvzpC-8Lym-KOykNH0m9tQJMtbUzAA6VCG5sAysxIA/preview?tab=t.0",
            },
            {
              nome: "Vídeo da extração",
              plataforma: "Google Drive",
              url: "https://drive.google.com/file/d/1slgdjqESj6JwXirJKf2Wnkvy5jbsxrqQ/view",
            },
          ],
        },
      ],
    },

    /* ========================== CIÊNCIAS HUMANAS ========================= */
    humanas: {
      resumo: {
        estudei: "O Brasil dos anos 1950, a construção de Brasília e a Guerra Fria entre 1960 e 1980.",
        trabalhos:
          "Uma apresentação sobre o Brasil dos anos 1950, a proposta de uma nova capital — a Aurora do Brasil — e uma apresentação sobre a Guerra Fria.",
        ficou:
          "Aprendi a relacionar mudanças políticas e econômicas com a cultura, o planejamento das cidades e a vida das pessoas.",
      },
      tarefas: [
        {
          titulo: "Brasil dos anos de 1950",
          disciplina: "Ciências Humanas",
          tags: ["Apresentação"],
          fiz: "Pesquisei as transformações do Brasil nos anos 1950 e organizei uma apresentação sobre o período.",
          objetivo:
            "A proposta pedia os aspectos econômicos, políticos, sociais e culturais da época; uma linha do tempo dos presidentes com breves biografias; uma galeria com pelo menos dez fotos; e as fontes de pesquisa.",
          aprendi:
            "A pesquisa me ajudou a relacionar as mudanças políticas e econômicas com a cultura e os hábitos da população.",
          capa: { formato: "Apresentação", plataforma: "Canva" },
          links: [
            {
              nome: "Apresentação: Brasil dos anos 1950",
              plataforma: "Canva",
              url: "https://www.canva.com/design/DAHY1CGID54/96EPFwfdJ3Fa4_cFbxEocw/edit",
            },
          ],
        },
        {
          titulo: "Nova capital — Aurora do Brasil",
          disciplina: "Ciências Humanas",
          tags: ["Projeto"],
          fiz:
            "Desenvolvi uma proposta de nova capital para o Brasil, a Aurora do Brasil, pensando na organização dos espaços e nas necessidades da população.",
          objetivo:
            "Definir o nome e a localização da cidade, desenhar a planta urbana e esboçar o Palácio Presidencial, o Congresso Nacional e o Supremo Tribunal Federal, além de justificar o projeto e relacioná-lo com a realidade brasileira.",
          aprendi:
            "O projeto me ajudou a relacionar a construção de Brasília com o planejamento urbano e com as decisões que influenciam a vida em uma cidade.",
          capa: { formato: "Projeto", plataforma: "PDF" },
          links: [
            {
              nome: "Projeto: Aurora do Brasil",
              plataforma: "PDF",
              url: "../assets/arquivos/humanas/nova-capital-aurora-do-brasil.pdf",
            },
          ],
        },
        {
          titulo: "Guerra Fria — 1960 a 1980",
          disciplina: "Ciências Humanas",
          tags: ["Apresentação", "C5", "C6"],
          fiz:
            "Pesquisei a Guerra Fria e a disputa entre Estados Unidos e União Soviética, e montei uma apresentação sobre o período.",
          objetivo:
            "A apresentação precisava abordar Estados Unidos e União Soviética, o risco nuclear, as ditaduras, a disputa esportiva, dados sociais e econômicos, o armamento, os conflitos e uma conclusão.",
          aprendi:
            "Entendi como essa rivalidade influenciou a política, os conflitos, os esportes e a vida das pessoas em diferentes países.",
          competencias: [{ codigo: "C5" }, { codigo: "C6" }],
          habilidades: [
            { codigo: "H28", texto: "Analisar fontes de informação e sua influência na formação da opinião." },
            { codigo: "H30", texto: "Analisar lutas sociais e conquistas relacionadas a leis e políticas públicas." },
            { codigo: "H32", texto: "Relacionar ética, moral, cidadania e democracia." },
            { codigo: "H39", texto: "Relacionar instituições sociais à solução de problemas." },
            { codigo: "H40", texto: "Analisar a formação das instituições sociais e políticas." },
          ],
          capa: { formato: "Apresentação", plataforma: "Canva" },
          links: [{ nome: "Apresentação: Guerra Fria", plataforma: "Canva", url: "https://canva.link/ebiei7fwtuj7xht" }],
        },
      ],
    },
  };

  /* -----------------------------------------------------------------------
     2. AUXILIARES DE DOM
     ---------------------------------------------------------------------- */
  // cria um elemento com classe, texto e atributos; filhos nulos são ignorados
  function el(tag, opcoes, filhos) {
    const no = document.createElement(tag);
    const o = opcoes || {};
    if (o.classe) no.className = o.classe;
    if (o.texto != null) no.textContent = o.texto;
    if (o.attrs) Object.keys(o.attrs).forEach((k) => no.setAttribute(k, o.attrs[k]));
    (filhos || []).forEach((f) => f && no.appendChild(f));
    return no;
  }

  function codigoTarefa(i) {
    return `T${String(i + 1).padStart(2, "0")}`;
  }

  /* -----------------------------------------------------------------------
     3. COMPONENTES
     ---------------------------------------------------------------------- */
  function montarResumo(resumo) {
    const cartoes = [
      ["O que estudei", resumo.estudei],
      ["Trabalhos/Projeto", resumo.trabalhos],
      ["O que ficou comigo", resumo.ficou],
    ];
    return el(
      "div",
      { classe: "resumo-grid", attrs: { "data-stagger": "" } },
      cartoes.map(([titulo, texto]) =>
        el("div", { classe: "resumo-card vidro reveal" }, [
          el("h3", { classe: "resumo-card__titulo", texto: titulo }),
          el("p", { classe: "resumo-card__texto", texto }),
        ])
      )
    );
  }

  // evidência real (imagem): abre ampliada no visualizador ao clicar
  function montarEvidencia(ev) {
    const img = el("img", {
      classe: "evidencia__img",
      attrs: { src: ev.src, alt: ev.alt, width: ev.largura, height: ev.altura },
    });
    const botao = el(
      "button",
      { classe: "evidencia__botao", attrs: { type: "button", "aria-label": `Ampliar: ${ev.legenda}` } },
      [img, el("span", { classe: "evidencia__ampliar mono", texto: "Ampliar", attrs: { "aria-hidden": "true" } })]
    );
    botao.addEventListener("click", () => abrirVisualizador(ev));
    return el("figure", { classe: "evidencia" }, [
      el("span", { classe: "t3-rotulo mono", texto: "Evidência" }),
      botao,
      el("figcaption", { classe: "evidencia__legenda", texto: ev.legenda }),
    ]);
  }

  // sem imagem disponível: um cartão de acesso ao trabalho original.
  // É tipográfico de propósito — não imita uma captura de tela.
  function montarCapa(capa, link) {
    return el(
      "a",
      { classe: "capa-acesso", attrs: { href: link.url, target: "_blank", rel: "noopener" } },
      [
        el("span", { classe: "capa-acesso__formato mono", texto: capa.formato }),
        el("span", { classe: "capa-acesso__nome", texto: link.nome }),
        el("span", { classe: "capa-acesso__rodape" }, [
          el("span", { classe: "capa-acesso__plataforma mono", texto: capa.plataforma }),
          el("span", { classe: "capa-acesso__abrir mono", texto: link.plataforma === "PDF" ? "Abrir PDF ↗" : `Abrir no ${link.plataforma} ↗` }),
        ]),
      ]
    );
  }

  function montarParagrafo(rotulo, texto) {
    if (!texto) return null;
    return el("p", {}, [el("strong", { texto: `${rotulo}: ` }), document.createTextNode(texto)]);
  }

  function montarListaDeCodigos(titulo, itens) {
    if (!itens || !itens.length) return null;
    return el("div", { classe: "ficha__grupo" }, [
      el("span", { classe: "t3-rotulo mono", texto: titulo }),
      el(
        "ul",
        { classe: "ficha__lista" },
        itens.map((item) =>
          el("li", { classe: "ficha__item" + (item.texto ? "" : " ficha__item--so-codigo") }, [
            el("span", { classe: "ficha__codigo mono", texto: item.codigo }),
            item.texto ? el("span", { classe: "ficha__texto", texto: item.texto }) : null,
          ])
        )
      ),
    ]);
  }

  function montarAnexos(links) {
    if (!links || !links.length) return null;
    return el("div", { classe: "anexos" }, [
      el("span", { classe: "anexos__rotulo mono", texto: "Acesse o trabalho" }),
      el(
        "div",
        { classe: "anexos__lista" },
        links.map((link) =>
          el("a", { classe: "anexo", attrs: { href: link.url, target: "_blank", rel: "noopener" } }, [
            el("span", { classe: "anexo__tipo", texto: link.plataforma === "PDF" ? "PDF" : "LINK" }),
            el("span", { classe: "anexo__nome", texto: link.plataforma === "PDF" ? link.nome : `${link.nome} (${link.plataforma})` }),
            el("span", { classe: "anexo__seta", texto: "↗", attrs: { "aria-hidden": "true" } }),
          ])
        )
      ),
    ]);
  }

  function montarTarefa(t, i, idBase) {
    const idCorpo = `${idBase}-${i + 1}`;

    // destaque visual: a evidência real, ou o cartão de acesso, ou nada
    let destaque = null;
    if (t.evidencia) destaque = montarEvidencia(t.evidencia);
    else if (t.capa && t.links && t.links.length) destaque = montarCapa(t.capa, t.links[0]);

    const texto = el("div", { classe: "tarefa__descricao" }, [
      montarParagrafo("Tema", t.tema),
      montarParagrafo("O que fiz", t.fiz),
      montarParagrafo("Objetivo", t.objetivo),
      montarParagrafo("O que aprendi", t.aprendi),
    ]);

    const ficha = el("aside", { classe: "ficha", attrs: { "aria-label": "Ficha da atividade" } }, [
      el("div", { classe: "ficha__grupo" }, [
        el("span", { classe: "t3-rotulo mono", texto: "Disciplina" }),
        el("span", { classe: "ficha__disciplina", texto: t.disciplina }),
      ]),
      montarListaDeCodigos("Competências", t.competencias),
      montarListaDeCodigos("Habilidades desenvolvidas", t.habilidades),
    ]);

    const corpo = el("div", { classe: "tarefa__corpo" }, [
      t.tags && t.tags.length
        ? el("div", { classe: "tags" }, t.tags.map((tag) => el("span", { classe: "tag", texto: tag })))
        : null,
      destaque,
      el("div", { classe: "t3-grade" + (destaque ? "" : " t3-grade--sem-destaque") }, [texto, ficha]),
      montarAnexos(t.links),
    ]);

    return el("article", { classe: "tarefa vidro tarefa--t3 reveal" }, [
      el(
        "button",
        { classe: "tarefa__cabecalho", attrs: { type: "button", "aria-expanded": "false", "aria-controls": idCorpo } },
        [
          el("span", { classe: "tarefa__codigo", texto: codigoTarefa(i) }),
          el("span", { classe: "tarefa__titulo", texto: t.titulo }),
          el("span", { classe: "tarefa__disciplina mono", texto: t.disciplina }),
          el("span", { classe: "tarefa__seta", attrs: { "aria-hidden": "true" } }),
        ]
      ),
      el("div", { classe: "tarefa__corpo-wrapper", attrs: { id: idCorpo } }, [
        el("div", { classe: "tarefa__corpo-interno" }, [corpo]),
      ]),
    ]);
  }

  /* -----------------------------------------------------------------------
     4. VISUALIZADOR DE EVIDÊNCIAS (um único <dialog> por página)
     ---------------------------------------------------------------------- */
  let visualizador = null;

  function abrirVisualizador(ev) {
    if (!visualizador) {
      visualizador = el("dialog", { classe: "visualizador", attrs: { "aria-label": "Evidência ampliada" } }, [
        el("button", {
          classe: "visualizador__fechar mono",
          texto: "Fechar ×",
          attrs: { type: "button", "aria-label": "Fechar imagem ampliada" },
        }),
        el("figure", { classe: "visualizador__figura" }, [
          el("img", { classe: "visualizador__img" }),
          el("figcaption", { classe: "visualizador__legenda" }),
        ]),
      ]);
      visualizador.querySelector(".visualizador__fechar").addEventListener("click", () => visualizador.close());
      // clicar fora da imagem (no fundo) também fecha
      visualizador.addEventListener("click", (e) => {
        if (e.target === visualizador) visualizador.close();
      });
      document.body.appendChild(visualizador);
    }
    const img = visualizador.querySelector(".visualizador__img");
    img.src = ev.src;
    img.alt = ev.alt;
    visualizador.querySelector(".visualizador__legenda").textContent = ev.legenda;
    if (typeof visualizador.showModal === "function") visualizador.showModal();
    else window.open(ev.src, "_blank", "noopener");
  }

  /* -----------------------------------------------------------------------
     5. MONTAGEM
     Roda assim que o script executa (defer = DOM já lido), antes do
     DOMContentLoaded em que main.js e animacoes.js ligam os eventos.
     ---------------------------------------------------------------------- */
  document.querySelectorAll("[data-t3]").forEach((alvo) => {
    const materia = TRIMESTRE_3[alvo.dataset.t3];
    if (!materia) return;

    const fragmento = document.createDocumentFragment();
    fragmento.appendChild(montarResumo(materia.resumo));
    fragmento.appendChild(el("h2", { classe: "tarefas-titulo", texto: "Tarefas entregues", attrs: { "data-split": "" } }));
    fragmento.appendChild(
      el(
        "div",
        { classe: "tarefas-lista" },
        materia.tarefas.map((t, i) => montarTarefa(t, i, `t3-${alvo.dataset.t3}`))
      )
    );
    alvo.replaceChildren(fragmento);
  });
})();
