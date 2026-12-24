(function () {
  "use strict";

  var CFG = window.FARMANUTRI || {};
  var POR_PAGINA = 40;
  var CHAVE_PEDIDO = "farmanutri_pedido";
  var CHAVE_LOJA = "farmanutri_loja";

  var dados = { lojas: [], categorias: [], produtos: [] };
  var porId = {}, lojaPorId = {}, catPorId = {}, filhos = {};
  var estado = { tela: "inicio", q: "", cat: null, ofertas: false, leve: false, loja: "todas", ordem: "relevancia", limite: POR_PAGINA };
  var pedido = {};
  var lojaPedido = "";

  var $ = function (id) { return document.getElementById(id); };

  /* ================= icones ================= */
  var ICONES = {
    cruz: '<path fill="currentColor" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    pilula: '<g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.2 7.9 14.8 16"/></g>',
    coracao: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M6 12.5h3l1.5-2.5 2 4 1.5-1.5H18"/>',
    gota: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    brilho: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M18.5 16v4M16.5 18h4"/>',
    bebe: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 7h6l1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9z"/><path d="M10 7V5a2 2 0 0 1 4 0v2"/><path d="M8 13h8"/></g>',
    sol: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g>',
    folha: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M5 19l8-8"/>',
    oferta: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></g>',
    whatsapp: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/>',
    loja: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6c0 1.7-1.3 3-3 3s-3-1.3-3-3c0 1.7-1.3 3-3 3s-3-1.3-3-3c0 1.7-1.3 3-3 3s-3-1.3-3-3Z"/><path d="M10 20v-5h4v5"/></g>',
    jaleco: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="7" r="3.5"/><path d="M4.5 21c.5-4.5 3.5-7 7.5-7s7 2.5 7.5 7"/><path d="M12 14v4M10 16h4"/></g>',
    relogio: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g>',
    seta: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',
    setaE: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>'
  };
  function icone(nome, extra) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24"' + (extra || "") + '>' + (ICONES[nome] || ICONES.cruz) + '</svg>';
  }
  function iconeCategoria(nome) {
    var n = norm(nome);
    if (/medic|remedio|generic|dor|febre|gripe|alerg|infec/.test(n)) return "pilula";
    if (/bebe|mamae|infantil|fralda|crianca/.test(n)) return "bebe";
    if (/solar|sol\b|protetor|bronze/.test(n)) return "sol";
    if (/dermo|pele|skin|rosto|facial/.test(n)) return "gota";
    if (/beleza|maqui|cabel|perfum|unha|esmalte|cosmet/.test(n)) return "brilho";
    if (/higien|banho|bucal|dental|desodor|sabonete|absorv|barbe/.test(n)) return "gota";
    if (/vitamin|suplement|nutri|natur|fitness|emagrec/.test(n)) return "folha";
    if (/saude|bem|diabet|pressao|ortoped|primeiros|curativo/.test(n)) return "coracao";
    if (/oferta|promo/.test(n)) return "oferta";
    return "cruz";
  }

  /* ================= utilitarios ================= */
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function reais(v) { return v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  var ACENTOS = {
    saude: "saúde", mamae: "mamãe", bebe: "bebê", acessorios: "acessórios", dermocosmeticos: "dermocosméticos",
    infeccoes: "infecções", alergicos: "alérgicos", ortopedicos: "ortopédicos", protecao: "proteção", nutricao: "nutrição",
    farmacia: "farmácia", conveniencia: "conveniência", diabeticos: "diabéticos", higienico: "higiênico", oleos: "óleos",
    estetica: "estética", cosmeticos: "cosméticos", termometros: "termômetros", analgesicos: "analgésicos",
    antiinflamatorios: "anti-inflamatórios", gastricos: "gástricos", higiene: "higiene", medicamentos: "medicamentos",
    pes: "pés", maos: "mãos", labios: "lábios", oculos: "óculos", genericos: "genéricos", eticos: "éticos",
    dieteticos: "dietéticos", cha: "chá", chas: "chás", cafe: "café", rapido: "rápido", liquido: "líquido", unico: "único"
  };
  var MINUSCULAS = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, com: 1, para: 1, em: 1, a: 1, o: 1 };
  function nomeCategoria(s) {
    return String(s || "").toLowerCase().split(/(\s+|-|\/)/).map(function (w, i) {
      if (!w.trim() || w === "-" || w === "/") return w;
      var k = norm(w);
      var t = ACENTOS[k] || w;
      if (i > 0 && MINUSCULAS[k]) return t;
      return t.charAt(0).toUpperCase() + t.slice(1);
    }).join("").replace(/\s+/g, " ").trim();
  }
  function nomeProduto(s) {
    s = String(s || "").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").replace(/,\s*$/, "").trim();
    var letras = s.replace(/[^A-Za-zÀ-ÿ]/g, "");
    if (letras && letras === letras.toUpperCase()) s = s.toLowerCase();
    s = s.replace(/\b(fps|ml|mg|kg|un)\b/gi, function (m) { return /fps/i.test(m) ? "FPS" : m.toLowerCase(); });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function nomeMarca(s) {
    s = String(s || "").trim();
    if (!s) return "";
    return s.toLowerCase().replace(/(^|\s)\S/g, function (m) { return m.toUpperCase(); });
  }
  function nomeLoja(id) {
    var n = (CFG.nome_lojas || {})[id];
    if (n) return n;
    var l = lojaPorId[id];
    return l ? (l.bairro || l.nome) : "Loja " + id;
  }
  function telefone(t) {
    var d = String(t || "").replace(/\D/g, "");
    if (d.length === 8 || d.length === 9) d = "38" + d;
    if (d.length === 12 || d.length === 13) d = d.slice(2);
    if (d.length === 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
    if (d.length === 11) return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
    return t || "";
  }
  function cnpj(c) {
    var d = String(c || "").replace(/\D/g, "");
    return d.length === 14 ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5") : (c || "");
  }
  function numeroWhats(lojaId) {
    return String((CFG.whatsapp_lojas || {})[lojaId] || CFG.whatsapp_padrao || "").replace(/\D/g, "");
  }
  function linkWhats(lojaId, texto) {
    return "https://wa.me/" + numeroWhats(lojaId) + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  function salvar(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento */ } }
  function ler(chave) { try { return JSON.parse(localStorage.getItem(chave)); } catch (e) { return null; } }

  /* ================= preco e estoque ================= */
  function promoDe(p, loja) {
    if (!p.promo || p.consulta || p.rx) return null; // receita: sem oferta/selo (lista de preco)
    if (loja && loja !== "todas") return p.promo[loja] ? { valor: p.promo[loja], loja: loja } : null;
    var com = Object.keys(p.estoque).filter(function (k) { return lojaPorId[k]; });
    if (com.length && com.every(function (k) { return p.promo[k]; })) {
      return { valor: Math.max.apply(null, com.map(function (k) { return p.promo[k]; })), geral: true };
    }
    var melhor = null;
    Object.keys(p.promo).forEach(function (k) {
      if (p.estoque[k] && (!melhor || p.promo[k] < melhor.valor)) melhor = { valor: p.promo[k], loja: k };
    });
    return melhor;
  }
  // Leve mais, pague menos: { qtd, valor, loja, geral } (preco por unidade levando qtd ou mais)
  function leveDe(p, loja) {
    if (!p.leve || p.consulta) return null;
    if (loja && loja !== "todas") {
      var l = p.leve[loja];
      return l ? { qtd: l[0], valor: l[1], loja: loja, geral: true } : null;
    }
    var com = lojasCom(p), melhor = null;
    com.forEach(function (k) {
      var l = p.leve[k];
      if (l && (!melhor || l[1] < melhor.valor)) melhor = { qtd: l[0], valor: l[1], loja: k };
    });
    if (melhor) melhor.geral = com.every(function (k) { return p.leve[k] && p.leve[k][0] === melhor.qtd && p.leve[k][1] === melhor.valor; });
    return melhor;
  }
  function descontoLeve(p) {
    var l = leveDe(p, estado.loja);
    return l ? Math.round((1 - l.valor / p.preco) * 100) : 0;
  }
  // Promocao que vale para o que esta sendo mostrado (loja escolhida ou todas as lojas)
  function promoValida(p, loja) {
    var pr = promoDe(p, loja);
    return pr && (loja !== "todas" || pr.geral) ? pr : null;
  }
  // Medicamento com receita: preco final (ja com a promocao da loja), mostrado como lista de preco
  function precoRx(p, loja) {
    var final = function (k) { return (p.promo && p.promo[k]) || p.preco; };
    if (loja && loja !== "todas") { var v = final(loja); return { min: v, max: v }; }
    var vals = lojasCom(p).map(final);
    if (!vals.length) vals = [p.preco];
    return { min: Math.min.apply(null, vals), max: Math.max.apply(null, vals) };
  }
  function precoNaLoja(p, loja, qtd) {
    if (p.consulta) return null;
    var base;
    if (p.rx) base = precoRx(p, loja).min;
    else { var pr = promoValida(p, loja); base = pr ? pr.valor : p.preco; }
    // No pedido (loja escolhida): levando a quantidade minima, vale o preco do leve mais
    var l = qtd && loja !== "todas" ? leveDe(p, loja) : null;
    return l && qtd >= l.qtd && l.valor < base ? l.valor : base;
  }
  function desconto(p) {
    var pr = promoValida(p, estado.loja);
    return pr ? Math.round((1 - pr.valor / p.preco) * 100) : 0;
  }
  function descontoMax(p) {
    var pr = promoDe(p, estado.loja);
    return pr ? Math.round((1 - pr.valor / p.preco) * 100) : 0;
  }
  function lojasCom(p) { return Object.keys(p.estoque).filter(function (k) { return lojaPorId[k]; }); }

  /* ================= cartao de produto ================= */
  function foto(p, classe) {
    if (p.consulta || p.rx) return '<img src="img-caixa-medicamento.webp" alt="" loading="lazy" width="400" height="400"' + (classe ? ' class="' + classe + '"' : "") + '>';
    // Medicamento isento sem foto propria: caixa ilustrativa com a logo da farmacia
    if (p.med && !p.img) return '<img src="img-caixa-mip.webp" alt="" loading="lazy" width="400" height="400"' + (classe ? ' class="' + classe + '"' : "") + '>';
    var ph = '<span class="ph">' + icone(p._icone) + '</span>';
    if (!p.img) return ph;
    return '<img src="img/' + p.id + '.webp" alt="" loading="lazy" width="400" height="400" data-ph="' + p._icone + '"' + (classe ? ' class="' + classe + '"' : "") + '>';
  }

  function htmlPreco(p) {
    if (p.consulta) return '<div class="preco"><span class="preco__consulta">Preço na loja<small>Consulte pelo WhatsApp</small></span></div>';
    if (p.rx) {
      var f = precoRx(p, estado.loja);
      return '<div class="preco">' + (f.min !== f.max ? '<span class="preco__nota preco__nota--neutra">a partir de</span>' : "") +
        '<span class="preco__por">R$ ' + reais(f.min) + '</span><span class="preco__rx">Venda sob prescrição médica</span></div>';
    }
    var pr = promoDe(p, estado.loja);
    if (pr && (estado.loja !== "todas" || pr.geral)) {
      return '<div class="preco"><span class="preco__de">R$ ' + reais(p.preco) + '</span>' +
        '<span class="preco__por preco__por--oferta">R$ ' + reais(pr.valor) + '</span></div>';
    }
    return '<div class="preco">' +
      (pr ? '<span class="preco__nota">R$ ' + reais(pr.valor) + ' no ' + esc(nomeLoja(pr.loja)) + '</span>' : "") +
      '<span class="preco__por">R$ ' + reais(p.preco) + '</span></div>';
  }

  function htmlLeve(p) {
    var l = leveDe(p, estado.loja);
    if (!l) return "";
    var onde = l.geral ? "" : " no " + esc(nomeLoja(l.loja));
    // Venda sob prescricao: so a informacao de preco, em texto simples (sem destaque de oferta)
    if (p.rx) return '<p class="leve leve--rx">Preço por unidade levando ' + l.qtd + onde + ': R$ ' + reais(l.valor) + '</p>';
    return '<p class="leve"><strong>Levando ' + l.qtd + ':</strong> R$ ' + reais(l.valor) + ' cada' + onde + '</p>';
  }

  function htmlDisp(p) {
    if (estado.loja !== "todas") {
      var q = p.estoque[estado.loja];
      return q <= 2 ? '<p class="disp disp--pouco">Últimas unidades</p>' : '<p class="disp">Disponível nesta loja</p>';
    }
    var n = lojasCom(p).length;
    if (n === 1) return '<p class="disp' + (p.estoque[lojasCom(p)[0]] <= 2 ? " disp--pouco" : "") + '">Só no ' + esc(nomeLoja(lojasCom(p)[0])) + '</p>';
    return '<p class="disp">Disponível em ' + n + ' lojas</p>';
  }

  function htmlBotao(p) {
    var q = pedido[p.id];
    if (q) {
      return '<div class="qtd" role="group" aria-label="Quantidade de ' + esc(p._nome) + '">' +
        '<button type="button" data-menos="' + p.id + '" aria-label="Diminuir">−</button><output>' + q + '</output>' +
        '<button type="button" data-mais="' + p.id + '" aria-label="Aumentar">+</button></div>';
    }
    return '<button class="botao ' + (p.consulta ? "botao--contorno" : "botao--marca") + '" type="button" data-add="' + p.id + '">' +
      (p.consulta ? "Consultar" : "Adicionar") + '</button>';
  }

  function card(p) {
    var d = desconto(p);
    var selo = d >= 1 ? '<span class="selo">-' + d + '%</span>' :
      (promoDe(p, "todas") ? '<span class="selo">Oferta</span>' :
        (leveDe(p, "todas") && !p.rx ? '<span class="selo selo--leve">Leve ' + leveDe(p, "todas").qtd + '</span>' :
          (p.med ? '<span class="selo selo--med">Medicamento</span>' : "")));
    return '<article class="card" data-card="' + p.id + '">' +
      '<button class="card__foto" type="button" data-abrir="' + p.id + '" aria-label="Ver detalhes de ' + esc(p._nome) + '">' + selo + foto(p) + '</button>' +
      '<div class="card__corpo">' +
      '<p class="card__marca">' + esc(p._marca || " ") + '</p>' +
      '<h3 class="card__nome"><button type="button" data-abrir="' + p.id + '">' + esc(p._nome) + '</button></h3>' +
      htmlPreco(p) + htmlLeve(p) + htmlDisp(p) +
      '<div class="card__acao">' + htmlBotao(p) + '</div>' +
      '</div></article>';
  }

  function atualizarCards(id) {
    document.querySelectorAll('[data-card="' + id + '"] .card__acao').forEach(function (el) { el.innerHTML = htmlBotao(porId[id]); });
  }

  /* Responde ao toque na hora e faz o trabalho pesado logo depois (melhora o INP) */
  function depois(fn) {
    if (window.requestAnimationFrame) requestAnimationFrame(function () { setTimeout(fn, 0); });
    else setTimeout(fn, 0);
  }

  /* ================= filtros ================= */
  function visivel(p, loja) { return loja === "todas" || !!p.estoque[loja]; }

  function buscar(termo, loja) {
    var t = norm(termo).trim();
    var termos = t.split(/\s+/).filter(Boolean);
    var digitos = /^\d{5,}$/.test(t);
    return dados.produtos.filter(function (p) {
      if (!visivel(p, loja)) return false;
      // Codigo de barras: vale qualquer um dos codigos do produto
      if (digitos) return String(p.id) === t || [p.ean].concat(p.eans || []).some(function (e) { return e && e.indexOf(t) >= 0; });
      for (var i = 0; i < termos.length; i++) if (p._busca.indexOf(termos[i]) < 0) return false;
      return true;
    });
  }

  function listaAtual() {
    var lista = estado.q ? buscar(estado.q, estado.loja) : dados.produtos.filter(function (p) { return visivel(p, estado.loja); });
    if (estado.cat) lista = lista.filter(function (p) { return p._cats[estado.cat]; });
    if (estado.ofertas) lista = lista.filter(function (p) { return promoDe(p, estado.loja); });
    if (estado.leve) lista = lista.filter(function (p) { return leveDe(p, estado.loja); });
    var primeiro = norm(estado.q).split(/\s+/)[0] || "";
    var ordem = estado.ordem;
    lista.sort(function (a, b) {
      if (ordem === "menor" || ordem === "maior") {
        var pa = precoNaLoja(a, estado.loja), pb = precoNaLoja(b, estado.loja);
        if (pa == null && pb != null) return 1;
        if (pb == null && pa != null) return -1;
        if (pa != null && pb != null && pa !== pb) return ordem === "menor" ? pa - pb : pb - pa;
      } else if (ordem === "desconto") {
        var d = estado.leve ? descontoLeve(b) - descontoLeve(a) : descontoMax(b) - descontoMax(a);
        if (d) return d;
      } else if (ordem === "relevancia") {
        if (primeiro) {
          var ia = a._nomeNorm.indexOf(primeiro) === 0 ? 0 : 1, ib = b._nomeNorm.indexOf(primeiro) === 0 ? 0 : 1;
          if (ia !== ib) return ia - ib;
        }
        var fa = a.img ? 0 : 1, fb = b.img ? 0 : 1;
        if (fa !== fb) return fa - fb;
        var ca = a.consulta ? 1 : 0, cb = b.consulta ? 1 : 0;
        if (ca !== cb) return ca - cb;
      }
      return a._nomeNorm < b._nomeNorm ? -1 : a._nomeNorm > b._nomeNorm ? 1 : 0;
    });
    return lista;
  }

  /* ================= cabecalho, menu, rodape ================= */
  function htmlLogo() {
    if (CFG.logo) return '<img src="' + esc(CFG.logo) + '" alt="Drogaria Popular Farmanutri">';
    return '<img src="logo-cab.webp" alt="Drogaria Popular Farmanutri" width="618" height="240">';
  }

  function raizes() {
    return dados.categorias.filter(function (c) { return !c.pai || !catPorId[c.pai]; })
      .sort(function (a, b) { return (a.ordem || 999) - (b.ordem || 999) || b._qtd - a._qtd; });
  }

  function montarMenu() {
    // Medicamentos sempre primeiro na barra, para nunca ir parar no "Mais"
    var barra = raizes().slice(0, 9);
    barra.sort(function (x, y) { return (y._nome.toLowerCase() === "medicamentos") - (x._nome.toLowerCase() === "medicamentos"); });
    var itens = barra.map(function (c) {
      return '<li><a href="#cat-' + c.id + '" data-cat="' + c.id + '">' + esc(c._nome) + '</a></li>';
    });
    var especiais = "";
    if (dados.produtos.some(function (p) { return p.promo; })) {
      especiais += '<li><a class="menu__ofertas" href="#ofertas" data-ir="ofertas">Ofertas</a></li>';
    }
    if (dados.produtos.some(function (p) { return p.leve; })) {
      especiais += '<li><a class="menu__ofertas" href="#leve-mais" data-ir="leve">Leve mais</a></li>';
    }
    if (cfgJogos()) especiais += '<li><a class="menu__ofertas menu__jogos" href="jogos/">Jogos</a></li>';
    // Ordem: Medicamentos, Ofertas, Leve mais e depois as demais categorias
    var temMed = barra.length && barra[0]._nome.toLowerCase() === "medicamentos";
    var html = temMed ? itens[0] + especiais + itens.slice(1).join("") : especiais + itens.join("");
    $("menu-lista").innerHTML = html;
    $("menu-mais-lista").innerHTML = "";
    ajustarMenu();
    $("lista-categorias").innerHTML = '<ul class="cat-arvore">' + raizes().map(function (c) {
      var sub = (filhos[c.id] || []).filter(function (f) { return f._qtd; });
      return '<li><a href="#cat-' + c.id + '" data-cat="' + c.id + '">' + esc(c._nome) + '</a>' +
        (sub.length ? '<ul>' + sub.map(function (f) { return '<li><a href="#cat-' + f.id + '" data-cat="' + f.id + '">' + esc(f._nome) + '</a></li>'; }).join("") + '</ul>' : "") +
        '</li>';
    }).join("") + '</ul>';
  }

  /* Barra de categorias: o que nao cabe na largura da tela vai para o botao "Mais" */
  function ajustarMenu() {
    var ul = $("menu-lista"), mais = $("menu-mais"), lista = $("menu-mais-lista");
    if (!ul || !mais) return;
    while (lista.firstChild) ul.appendChild(lista.firstChild);
    mais.hidden = true;
    fecharMais();
    if (ul.scrollWidth <= ul.clientWidth + 1) return;
    mais.hidden = false;
    while (ul.children.length > 1 && ul.scrollWidth > ul.clientWidth + 1) {
      lista.insertBefore(ul.lastElementChild, lista.firstChild);
    }
  }

  function fecharMais() {
    if (!$("menu-mais-lista")) return;
    $("menu-mais-lista").hidden = true;
    $("btn-menu-mais").setAttribute("aria-expanded", "false");
  }

  function montarLojas() {
    var opcoes = [{ id: "todas", nome: "Todas as lojas", txt: "Ver o estoque de todas" }].concat(dados.lojas.map(function (l) {
      return { id: String(l.id), nome: nomeLoja(l.id), txt: l.endereco + " - " + l.bairro };
    }));
    $("menu-lojas").innerHTML = '<p>Mostramos o estoque e as ofertas da loja escolhida.</p>' + opcoes.map(function (o) {
      return '<button type="button" role="menuitemradio" aria-checked="' + (estado.loja === o.id) + '" data-loja="' + o.id + '"><strong>' +
        esc(o.nome) + '</strong><span>' + esc(o.txt) + '</span></button>';
    }).join("");
    $("loja-atual").textContent = estado.loja === "todas" ? "Todas as lojas" : nomeLoja(estado.loja);
  }

  function montarRodape() {
    $("logo").innerHTML = htmlLogo();
    $("logo-rodape").innerHTML = '<img src="logo-rodape.webp" alt="Drogaria Popular Farmanutri" width="447" height="480">';
    var w = linkWhats("", "Olá! Vim pelo site da Farmanutri.");
    ["faixa-whats", "rodape-whats", "btn-atendimento"].forEach(function (id) { $(id).href = w; });
    var tel = telefone(CFG.whatsapp_padrao);
    $("faixa-whats").textContent = tel;
    $("rodape-whats").textContent = tel;
    $("rodape-horario").textContent = CFG.horario || "";
    var txtRod = document.querySelector(".rodape__texto");
    if (txtRod && cfgSlogan() && !document.getElementById("rodape-slogan")) {
      var sl = document.createElement("p"); sl.id = "rodape-slogan"; sl.className = "rodape__slogan"; sl.textContent = cfgSlogan();
      txtRod.parentNode.insertBefore(sl, txtRod);
    }
    if (cfgJogos() && !document.getElementById("rodape-jogos")) {
      var hj = $("rodape-horario"), jg = document.createElement("p"); jg.id = "rodape-jogos";
      jg.innerHTML = '<a href="jogos/">Cantinho das crianças: jogos</a>';
      hj.parentNode.insertBefore(jg, hj.nextSibling);
    }
    if (cfgAvaliacao() && !document.getElementById("rodape-avalie")) {
      var hor = $("rodape-horario");
      var av = document.createElement("p"); av.id = "rodape-avalie";
      av.innerHTML = '<a href="' + esc(cfgAvaliacao()) + '" target="_blank" rel="noopener">Avalie a Farmanutri no Google</a>';
      hor.parentNode.insertBefore(av, hor.nextSibling);
    }
    $("rodape-lojas").innerHTML = dados.lojas.map(function (l) {
      var t = telefone(l.telefone);
      var lic = (CFG.licenca_sanitaria || {})[l.id];
      return '<li class="loja"><h3>' + esc(nomeLoja(l.id)) + '</h3>' +
        '<p>' + esc(l.endereco) + '<br>' + esc(l.bairro) + ', ' + esc(l.cidade) +
        (l.cep ? '<br>CEP ' + esc(String(l.cep).replace(/^(\d{5})(\d{3})$/, "$1-$2")) : "") +
        (t ? '<br>Telefone ' + esc(t) : "") + '</p>' +
        '<p class="loja__legal">' +
        (l.farmaceutico ? "Farmacêutica responsável: " + esc(l.farmaceutico) + (l.crf ? " (CRF-MG " + esc(l.crf) + ")" : "") + "<br>" : "") +
        esc(l.razao_social) + (l.cnpj ? "<br>CNPJ " + esc(cnpj(l.cnpj)) : "") +
        (lic ? "<br>Licença sanitária " + esc(lic) : "") + (CFG.afe ? "<br>AFE ANVISA " + esc(CFG.afe) : "") +
        '</p></li>';
    }).join("");
    var nota = $("rodape-nota");
    var at = quandoAtualizou(dados.gerado_em);
    if (at) nota.textContent = at + " " + nota.textContent;
  }

  function quandoAtualizou(iso) {
    var d = new Date(iso);
    if (!iso || isNaN(d)) return "";
    var hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    var hoje = d.toDateString() === new Date().toDateString();
    return "Preços e estoque atualizados " + (hoje ? "hoje" : "em " + d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })) + " às " + hora + ".";
  }

  /* ================= pagina inicial ================= */
  var ATALHOS_PADRAO = [
    { titulo: "Proteção solar", busca: "protetor" }, { titulo: "Cabelos", busca: "shampoo" },
    { titulo: "Vitaminas", busca: "vitamina" }, { titulo: "Fraldas", busca: "fralda" },
    { titulo: "Higiene bucal", busca: "dental" }, { titulo: "Desodorantes", busca: "desodorante" },
    { titulo: "Hidratantes", busca: "hidratante" }, { titulo: "Absorventes", busca: "absorvente" }
  ];
  var BUSCAS_PADRAO = ["protetor solar", "fralda", "vitamina c", "shampoo", "desodorante", "fio dental", "álcool em gel", "termômetro"];

  function linkBanner(b) {
    var l = String(b.link || "");
    if (l === "whatsapp") return { href: linkWhats("", "Olá! Quero tirar uma dúvida: " + b.titulo + "."), ext: true };
    return { href: l || "#ofertas", ext: false };
  }

  /* ================= destaques: banners de produto, faixa e cortina ================= */
  function hojeISO() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  // Item com periodo: de/ate no formato AAAA-MM-DD (vazio = sem limite)
  function noPeriodo(o) {
    var h = hojeISO();
    return o && (!o.de || String(o.de) <= h) && (!o.ate || String(o.ate) >= h);
  }
  // Produto que pode ser destacado: existe no site (tem estoque) e nao e venda sob prescricao (RDC 96/2008)
  function produtoDestaque(cod) {
    var p = cod != null ? porId[String(cod)] : null;
    if (!p || p.rx || p.consulta) return null;
    return p;
  }
  function advertenciaMed(p) {
    return p.med ? '<p class="destaque__adv">' + esc((p._nome.split(" ")[0] || "").toUpperCase()) +
      ' É UM MEDICAMENTO. SEU USO PODE TRAZER RISCOS. PROCURE O MÉDICO E O FARMACÊUTICO. LEIA A BULA.</p>' : "";
  }
  function htmlPrecoDestaque(p) {
    var pr = promoDe(p, estado.loja), l = leveDe(p, estado.loja);
    var h = "";
    if (pr && (estado.loja !== "todas" || pr.geral)) {
      h += '<p class="destaque__de">De R$ ' + reais(p.preco) + ' por</p><p class="destaque__por">R$ ' + reais(pr.valor) + '</p>';
    } else {
      h += '<p class="destaque__por">R$ ' + reais(p.preco) + '</p>';
    }
    if (l) h += '<p class="destaque__leve">Levando ' + l.qtd + ': R$ ' + reais(l.valor) + ' cada</p>';
    return h;
  }
  // A 1a foto de destaque (1o banner do carrossel) e o maior elemento da tela: carrega com prioridade
  var primeiraFotoDestaque = true;
  function fotoDestaque(p) {
    var prio = primeiraFotoDestaque ? ' fetchpriority="high"' : ' loading="lazy"';
    primeiraFotoDestaque = false;
    return p.img ? '<img src="img/' + p.id + '.webp" alt="" width="400" height="400"' + prio + '>' :
      (p.med ? '<img src="img-caixa-mip.webp" alt="" width="400" height="400">' : '<span class="ph">' + icone(p._icone) + '</span>');
  }
  function linkDestaque(o, p) {
    if (o.link) return linkBanner(o);
    return { href: "#produto:" + p.id, ext: false };
  }
  // Banner de produto: foto, nome e preco sempre atualizados pelo catalogo
  function slideProduto(o) {
    var p = produtoDestaque(o.codigo);
    if (!p) return "";
    var estilo = o.estilo || "amarelo";
    return '<section class="banner banner--' + esc(estilo) + ' banner--produto" aria-roledescription="banner">' +
      '<div class="destaque__texto">' + (o.titulo ? '<p class="destaque__chamada">' + esc(o.titulo) + '</p>' : "") +
      (o.relogio ? '<p class="destaque__relogio">Novas ofertas em <span data-relogio>--:--:--</span></p>' : "") +
      '<h2>' + esc(o.nome || p._nome) + '</h2>' + (o.texto ? '<p class="destaque__sub">' + esc(o.texto) + '</p>' : "") +
      htmlPrecoDestaque(p) +
      '<div class="destaque__acoes"><button class="botao ' + (estilo === "amarelo" ? "botao--escuro" : "botao--branco") + '" type="button" data-add="' + p.id + '">Adicionar ao pedido</button>' +
      '<button class="destaque__ver" type="button" data-abrir="' + p.id + '">Ver detalhes</button></div>' +
      advertenciaMed(p) + '</div>' +
      '<button class="destaque__foto" type="button" data-abrir="' + p.id + '" aria-label="Ver ' + esc(p._nome) + '">' + fotoDestaque(p) +
      (o.selo ? '<span class="destaque__selo">' + esc(o.selo) + '</span>' : "") + '</button></section>';
  }
  // Campanha de indicacao: lista "indicacao" do catalogo.json (grupo CAMPANHA INDICACAO do Automatiza,
  // textos em campanha_indicacao.csv no sv-matriz). Sempre um slide, trocando de produto a cada 4 horas.
  // config.js (opcional): indicacao_troca_horas: 4, indicacao_titulo: "Destaque Farmanutri", indicacao_estilo: "verde"
  function produtoIndicacao() {
    var lista = (dados.indicacao || []).filter(function (x) { return x && produtoDestaque(x.id); });
    var naLoja = lista.filter(function (x) { return visivel(porId[String(x.id)], estado.loja); });
    if (naLoja.length) lista = naLoja;
    if (!lista.length) return null;
    var horas = Math.max(1, Number(CFG.indicacao_troca_horas) || 4);
    var d = new Date(), local = d.getTime() - d.getTimezoneOffset() * 60000;
    return lista[Math.floor(local / (horas * 3600000)) % lista.length];
  }
  function slideIndicacao(x) {
    if (!x) return "";
    return slideProduto({ codigo: x.id, titulo: x.titulo || CFG.indicacao_titulo || "Destaque Farmanutri",
      texto: x.texto || "", estilo: CFG.indicacao_estilo || "verde" });
  }
  /* ================= Black Friday ================= */
  // Periodo padrao: ultima semana de novembro. Para mudar ou desligar, no config.js:
  //   black_friday: { de: "2026-11-23", ate: "2026-11-30", titulo: "Black Friday Farmanutri" }   ou   black_friday: null
  // Os produtos vem de "curva_a" no catalogo.json (curva A de vendas, em promocao, sem medicamento): curva_a.py no sv-matriz.
  var BF_PADRAO = { de: "2026-11-23", ate: "2026-11-30" };
  function bfConf() {
    if (natalConf()) return null; // no periodo de Natal vale o tema natalino
    var c = CFG.black_friday === undefined ? BF_PADRAO : CFG.black_friday;
    return c && noPeriodo(c) ? c : null;
  }
  /* ================= Natal ================= */
  // Periodo padrao abaixo. Para mudar ou desligar, no config.js:
  //   natal: { de: "2026-11-30", ate: "2026-12-25", titulo: "Ofertas Natalinas", neve: true }   ou   natal: null
  // O visual fica em natal.css (so e carregado no periodo). Os produtos da vitrine de Natal sao os mesmos
  // da Black Friday: curva A em promocao, sem medicamento.
  var NATAL_PADRAO = { de: "2026-11-30", ate: "2026-12-25", titulo: "Ofertas Natalinas", neve: true };
  function natalConf() {
    var c = CFG.natal === undefined ? NATAL_PADRAO : CFG.natal;
    return c && noPeriodo(c) ? c : null;
  }
  function natalTema() {
    var c = natalConf();
    if (!c || document.getElementById("natal-css")) return;
    document.documentElement.classList.add("natal");
    var l = document.createElement("link");
    l.id = "natal-css"; l.rel = "stylesheet"; l.href = "natal.css?v=2";
    document.head.appendChild(l);
    var cor = document.querySelector('meta[name="theme-color"]');
    if (cor) cor.setAttribute("content", "#0E5A2C");
    // Festao com luzes logo abaixo do cabecalho
    var cab = document.querySelector(".cab");
    if (cab && !cab.querySelector(".festao")) {
      var f = document.createElement("div");
      f.className = "festao"; f.setAttribute("aria-hidden", "true");
      cab.appendChild(f);
    }
    // Neve caindo (leve; desliga sozinha para quem pede menos movimento)
    var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (c.neve !== false && !calmo && !document.querySelector(".neve")) {
      var n = document.createElement("div"), h = "";
      n.className = "neve"; n.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 36; i++) {
        h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + (9 + Math.random() * 12).toFixed(1) +
          's;animation-delay:-' + (Math.random() * 20).toFixed(1) + 's;width:' + (3 + Math.random() * 5).toFixed(1) +
          'px;opacity:' + (0.45 + Math.random() * 0.5).toFixed(2) + '"></i>';
      }
      n.innerHTML = h;
      document.body.appendChild(n);
    }
  }
  var ENFEITE_SVG = '<svg viewBox="0 0 200 220" aria-hidden="true">' +
    '<path d="M100 0v34" stroke="#E9C46A" stroke-width="3"/>' +
    '<rect x="84" y="30" width="32" height="20" rx="4" fill="#E9C46A"/><rect x="84" y="44" width="32" height="5" fill="#C9962E"/>' +
    '<circle cx="100" cy="128" r="80" fill="#C8102E"/>' +
    '<circle cx="100" cy="128" r="80" fill="url(#brilhoEnf)"/>' +
    '<path d="M24 112c50 18 102 18 152 0M22 140c52 18 104 18 156 0" stroke="#E9C46A" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<path d="M100 104l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FFF3C4"/>' +
    '<ellipse cx="72" cy="86" rx="18" ry="10" fill="#fff" opacity=".35" transform="rotate(-30 72 86)"/>' +
    '<defs><radialGradient id="brilhoEnf" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs></svg>';
  function slideNatal(lista) {
    var c = natalConf();
    if (!c) return "";
    var max = 0;
    lista.forEach(function (p) { max = Math.max(max, descontoMax(p)); });
    return '<section class="banner banner--natal" aria-roledescription="banner">' +
      '<span class="natal__brilho" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><div>' +
      '<p class="natal__sel">Especial de Natal</p>' +
      '<h2>' + esc(c.titulo || "Ofertas Natalinas") + '</h2>' +
      '<p>' + (max >= 10 ? "Até <strong>" + max + "% OFF</strong> nos produtos mais vendidos das nossas lojas." :
        "Preços especiais para presentear e cuidar de quem você ama.") + ' Enquanto durar o estoque.</p>' +
      '<a class="botao botao--natal" href="#ofertas" data-ir="ofertas">Ver as ofertas</a></div>' +
      '<div class="banner__arte" aria-hidden="true">' + ENFEITE_SVG + '</div></section>';
  }
  function secaoNatal(lista) {
    if (!natalConf() || !lista.length) return "";
    return faixaProdutos("Ofertas Natalinas: mais vendidos com desconto" + (estado.loja !== "todas" ? " no " + nomeLoja(estado.loja) : ""),
      lista, "#ofertas", 'data-ir="ofertas"').replace('<section class="secao">', '<section class="secao secao--natal" id="natal">');
  }
  /* ================= Verao e cuidados com o sol ================= */
  // Entra sozinho em 03/01/2027 (logo depois do Ano Novo) e vai ate 28/02/2027. Para mudar ou desligar, no config.js:
  //   verao: { de: "2027-01-03", ate: "2027-02-28", titulo: "Verão com cuidado", termos: ["protetor solar", "repelente"] }   ou   verao: null
  // Vitrine: produtos sem receita e sem medicamento (RDC 96/2008), pelos termos abaixo.
  var VERAO_PADRAO = {
    de: "2027-01-03", ate: "2027-02-28", titulo: "Verão com cuidado",
    termos: ["protetor solar", "fps", "bronzeador", "repelente", "protetor labial", "hidratante corporal", "hidratante labial", "isotônico"]
  };
  function veraoConf() {
    var c = CFG.verao === undefined ? VERAO_PADRAO : CFG.verao;
    return c && noPeriodo(c) ? c : null;
  }
  function veraoProdutos() {
    var c = veraoConf();
    if (!c) return [];
    var termos = c.termos || VERAO_PADRAO.termos, vistos = {}, itens = [];
    termos.forEach(function (t) {
      buscar(t, estado.loja).filter(function (p) { return !p.med && !p.rx && !p.consulta && !vistos[p.id]; })
        .sort(function (x, y) { return (y.img ? 1 : 0) - (x.img ? 1 : 0) || (promoDe(y) ? 1 : 0) - (promoDe(x) ? 1 : 0); }).slice(0, 3)
        .forEach(function (p) { vistos[p.id] = 1; itens.push(p); });
    });
    return itens.slice(0, 24);
  }
  var VR_CSS = [
    "html.verao{--vr-sol:#FFB703;--vr-sol2:#F77F00;--vr-mar:#0077B6;--vr-mar2:#023E8A;--vr-mar3:#0096C7;--vr-areia:#FFF3D6;--vr-coral:#FF6B4A}",
    "html.verao body{background-color:#FFF9EC}",
    "html.verao .faixa{background:var(--vr-mar2);color:#FFF3D6}",
    "html.verao .faixa a{color:var(--vr-sol)}",
    "html.verao .cab{border-bottom:4px solid var(--vr-sol)}",
    "html.verao .busca{border-color:var(--vr-mar)}",
    "html.verao .busca__btn{background:var(--vr-mar)}",
    "html.verao .busca__btn:hover{background:var(--vr-mar2)}",
    "html.verao .menu{background:var(--vr-mar);box-shadow:inset 0 -4px 0 var(--vr-sol)}",
    "html.verao .menu__todas{background:var(--vr-sol);color:#2B1500}",
    "html.verao .menu__lista a:hover,html.verao .menu__lista a[aria-current='page'],html.verao .menu__mais>button:hover,html.verao .menu__mais>button[aria-expanded='true']{background:var(--vr-mar2)}",
    "html.verao .menu__lista .menu__ofertas{color:#FFE08A}",
    "html.verao .aviso--verao{background:linear-gradient(90deg,#FFB703,#FF9F1C,#FFB703);color:#2B1500}",
    "html.verao .aviso--verao strong{color:#7A2E00;text-decoration:underline}",
    "html.verao .banner--verao{position:relative;overflow:hidden;color:#fff;background:linear-gradient(165deg,#0096C7 0,#0077B6 48%,#023E8A 100%);box-shadow:inset 0 0 0 4px var(--vr-sol)}",
    "html.verao .banner--verao>div{position:relative;z-index:2}",
    "html.verao .banner--verao h2{font-size:clamp(36px,6vw,66px);line-height:1.02;letter-spacing:-.01em;max-width:12ch;color:#fff;text-shadow:0 3px 0 rgba(2,62,138,.55),0 8px 22px rgba(0,0,0,.25)}",
    "html.verao .banner--verao h2 em{font-style:normal;color:#FFD166}",
    "html.verao .banner--verao p strong{color:#FFE08A}",
    "html.verao .vr__sel{display:inline-block;margin:0 0 14px;padding:6px 14px;border-radius:999px;background:var(--vr-sol);color:#2B1500;font:800 13px/1.2 var(--f-titulo);letter-spacing:.14em;text-transform:uppercase}",
    "html.verao .banner--verao .banner__arte{background:none;border-radius:0;width:clamp(150px,25vw,270px);aspect-ratio:1;position:relative;z-index:2}",
    "html.verao .banner--verao .banner__arte svg{width:100%;height:100%;filter:drop-shadow(0 10px 18px rgba(2,62,138,.4))}",
    "html.verao .vr__raios{transform-origin:100px 100px;animation:vrGira 40s linear infinite}",
    "html.verao .vr__sol{transform-origin:100px 100px;animation:vrPulsa 5s ease-in-out infinite}",
    "html.verao .botao--verao{background:var(--vr-sol);color:#2B1500;border-color:var(--vr-sol)}",
    "html.verao .botao--verao:hover{background:#fff}",
    "html.verao .vr__ondas{position:absolute;left:0;right:0;bottom:0;height:46px;z-index:1;pointer-events:none;overflow:hidden}",
    "html.verao .vr__ondas svg{position:absolute;left:0;bottom:0;width:200%;max-width:none;height:100%;animation:vrOnda 14s linear infinite}",
    "html.verao .vr__ondas svg+svg{opacity:.55;height:78%;animation-duration:22s;animation-direction:reverse}",
    "@keyframes vrGira{to{transform:rotate(360deg)}}",
    "@keyframes vrPulsa{50%{transform:scale(1.04)}}",
    "@keyframes vrOnda{to{transform:translateX(-50%)}}",
    "html.verao .banners__trilho{box-shadow:0 0 0 3px var(--vr-sol)}",
    "html.verao .banners__pontos button[aria-current='true']{background:var(--vr-mar)}",
    "html.verao .secao--verao{background:linear-gradient(170deg,#FFF3D6 0,#FFE2A8 100%);border-radius:var(--raio);padding:18px 16px 20px;box-shadow:inset 0 0 0 3px var(--vr-sol)}",
    "html.verao .secao--verao .secao__topo h2{color:#7A2E00}",
    "html.verao .secao--verao .secao__topo h2::before{content:'\\2600\\FE0E ';color:var(--vr-sol2)}",
    "html.verao .secao--verao .ver-todos{color:var(--vr-mar2)}",
    "html.verao .beneficio{box-shadow:inset 0 -3px 0 var(--vr-sol)}",
    "html.verao .beneficio svg{color:var(--vr-mar)}",
    "html.verao .rodape{background:var(--vr-mar2);box-shadow:inset 0 4px 0 var(--vr-sol)}",
    "html.verao .card.an-oculto{opacity:0;transform:translateY(26px) scale(.96)}",
    "html.verao .card.an-oculto.an-visto{opacity:1;transform:none;transition:opacity .55s ease-out,transform .55s cubic-bezier(.2,.8,.25,1.1);transition-delay:calc(var(--an-i,0)*70ms)}",
    "@media (prefers-reduced-motion:reduce){html.verao .vr__raios,html.verao .vr__sol,html.verao .vr__ondas svg{animation:none}}"
  ].join("");
  function veraoTema() {
    var c = veraoConf();
    if (!c || document.getElementById("vr-css")) return;
    document.documentElement.classList.add("verao");
    var st = document.createElement("style");
    st.id = "vr-css"; st.textContent = VR_CSS;
    document.head.appendChild(st);
    var cor = document.querySelector('meta[name="theme-color"]');
    if (cor) cor.setAttribute("content", "#0077B6");
    anRevelar();
  }
  function vrSol() {
    var raios = "", i, a;
    for (i = 0; i < 16; i++) {
      a = i * Math.PI / 8;
      raios += '<line x1="' + (100 + 62 * Math.cos(a)).toFixed(1) + '" y1="' + (100 + 62 * Math.sin(a)).toFixed(1) + '" x2="' + (100 + (i % 2 ? 80 : 94) * Math.cos(a)).toFixed(1) + '" y2="' + (100 + (i % 2 ? 80 : 94) * Math.sin(a)).toFixed(1) + '"/>';
    }
    return '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="vrSolG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFE08A"/><stop offset=".6" stop-color="#FFB703"/><stop offset="1" stop-color="#F77F00"/></radialGradient></defs>' +
      '<g class="vr__raios" stroke="#FFD166" stroke-width="7" stroke-linecap="round">' + raios + '</g>' +
      '<circle class="vr__sol" cx="100" cy="100" r="50" fill="url(#vrSolG)"/>' +
      '<path d="M78 98q6-8 12 0M110 98q6-8 12 0M84 112q16 14 32 0" fill="none" stroke="#B45309" stroke-width="4" stroke-linecap="round"/></svg>';
  }
  function vrOndas() {
    var onda = function (cor) {
      return '<svg viewBox="0 0 2400 46" preserveAspectRatio="none"><path fill="' + cor + '" d="M0 24 c100 0 100-16 200-16 s100 16 200 16 c100 0 100-16 200-16 s100 16 200 16 c100 0 100-16 200-16 s100 16 200 16 c100 0 100-16 200-16 s100 16 200 16 c100 0 100-16 200-16 s100 16 200 16 c100 0 100-16 200-16 s100 16 200 16V46H0z"/></svg>';
    };
    return '<span class="vr__ondas" aria-hidden="true">' + onda("#90E0EF") + onda("#FFF9EC") + '</span>';
  }
  function slideVerao() {
    var c = veraoConf();
    if (!c) return "";
    return '<section class="banner banner--verao" aria-roledescription="banner">' + vrOndas() + '<div>' +
      '<p class="vr__sel">Sol, mar e proteção</p>' +
      '<h2>Verão<br><em>com cuidado</em></h2>' +
      '<p>Protetor solar, repelente e hidratação para aproveitar o sol com tranquilidade. Em dúvida sobre o uso? <strong>Fale com a nossa farmacêutica.</strong></p>' +
      '<a class="botao botao--verao" href="#busca" data-busca="protetor solar">Ver protetores solares</a></div>' +
      '<div class="banner__arte" aria-hidden="true">' + vrSol() + '</div></section>';
  }
  function secaoVerao(lista) {
    if (!veraoConf() || lista.length < 4) return "";
    return faixaProdutos((veraoConf().titulo || "Verão com cuidado") + ": sol, mosquitos e pele hidratada", lista, "#busca", 'data-busca="protetor solar"')
      .replace('<section class="secao">', '<section class="secao secao--verao" id="verao">');
  }

  /* ================= Ano Novo ================= */
  // Periodo padrao abaixo (26/12 a 02/01). Para mudar ou desligar, no config.js:
  //   ano_novo: { de: "2026-12-26", ate: "2027-01-02", titulo: "Ofertas de Ano Novo", confete: true }   ou   ano_novo: null
  // O visual fica aqui mesmo (AN_CSS) e so e ligado no periodo. Os produtos da vitrine sao os mesmos da Black Friday e do Natal:
  // curva A em promocao, sem medicamento.
  var ANO_NOVO_PADRAO = { de: "2026-12-26", ate: "2027-01-02", titulo: "Ofertas de Ano Novo", confete: true };
  function anoNovoConf() {
    var c = CFG.ano_novo === undefined ? ANO_NOVO_PADRAO : CFG.ano_novo;
    return c && noPeriodo(c) ? c : null;
  }
  function anoDoNovo(c) { return String((c && c.ate) || hojeISO()).slice(0, 4); }
  var AN_CSS = [
    "html.anonovo{--an-azul:#0B1F4B;--an-azul2:#050E2A;--an-azul3:#143072;--an-ouro:#E9C46A;--an-ouro2:#B8862B;--an-champ:#F7EBCB;--f-ano:'Playfair Display',Georgia,'Times New Roman',serif}",
    "html.anonovo body{background-color:#F6F1E7;background-image:radial-gradient(circle at 20px 20px,rgba(184,134,43,.10) 2px,transparent 2.5px),radial-gradient(circle at 70px 60px,rgba(11,31,75,.07) 2px,transparent 2.5px);background-size:100px 90px}",
    "html.anonovo .faixa{background:var(--an-azul2);color:var(--an-champ)}",
    "html.anonovo .faixa a{color:var(--an-ouro)}",
    "html.anonovo .faixa__in::before{content:'\\2726  ';color:var(--an-ouro)}",
    "html.anonovo .faixa__in::after{content:'  \\2726';color:var(--an-ouro)}",
    "html.anonovo .cab{border-bottom:3px solid var(--an-ouro)}",
    "html.anonovo .festao-an{position:absolute;left:0;right:0;top:100%;height:28px;pointer-events:none;z-index:2;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='28' viewBox='0 0 160 28'%3E%3Cpath d='M0 2 Q40 18 80 2 Q120 18 160 2' fill='none' stroke='%23C9962E' stroke-width='3' stroke-linecap='round'/%3E%3Cpolygon points='40.0,7.0 41.7,11.6 46.7,11.8 42.8,14.9 44.1,19.7 40.0,16.9 35.9,19.7 37.2,14.9 33.3,11.8 38.3,11.6' fill='%23E9C46A'/%3E%3Cpolygon points='120.0,7.0 121.7,11.6 126.7,11.8 122.8,14.9 124.1,19.7 120.0,16.9 115.9,19.7 117.2,14.9 113.3,11.8 118.3,11.6' fill='%23E9C46A'/%3E%3Ccircle cx='20' cy='8' r='3' fill='%23E85D9A'/%3E%3Ccircle cx='60' cy='8' r='3' fill='%234CC9F0'/%3E%3Ccircle cx='100' cy='8' r='3' fill='%23E85D9A'/%3E%3Ccircle cx='140' cy='8' r='3' fill='%234CC9F0'/%3E%3C/svg%3E\") repeat-x 0 0/160px 28px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.2))}",
    "html.anonovo .busca{border-color:var(--an-azul)}",
    "html.anonovo .busca__btn{background:var(--an-azul)}",
    "html.anonovo .busca__btn:hover{background:var(--an-azul2)}",
    "html.anonovo .menu{background:var(--an-azul);box-shadow:inset 0 -3px 0 var(--an-ouro);padding-top:16px}",
    "html.anonovo .menu__todas{background:var(--an-ouro);color:#241705}",
    "html.anonovo .menu__lista a:hover,html.anonovo .menu__lista a[aria-current='page'],html.anonovo .menu__mais>button:hover,html.anonovo .menu__mais>button[aria-expanded='true']{background:var(--an-azul3)}",
    "html.anonovo .menu__lista .menu__ofertas{color:#FFE7A3}",
    "html.anonovo .aviso--anonovo{background:repeating-linear-gradient(135deg,var(--an-azul) 0 22px,#0A1A40 22px 44px);color:#fff;box-shadow:inset 0 -2px 0 var(--an-ouro),inset 0 2px 0 var(--an-ouro)}",
    "html.anonovo .aviso__item.aviso--anonovo{background:none;box-shadow:none}",
    "html.anonovo .aviso--anonovo strong{color:var(--an-ouro)}",
    "html.anonovo .banner--anonovo{position:relative;overflow:hidden;color:#fff;background:radial-gradient(circle at 12% 20%,rgba(255,255,255,.9) 0 1.5px,transparent 2px),radial-gradient(circle at 36% 80%,rgba(255,255,255,.7) 0 1.5px,transparent 2px),radial-gradient(circle at 60% 24%,rgba(255,255,255,.8) 0 1.2px,transparent 1.8px),radial-gradient(circle at 78% 86%,rgba(255,255,255,.6) 0 1.5px,transparent 2px),radial-gradient(120% 140% at 80% 30%,#1B3E96 0,var(--an-azul) 42%,var(--an-azul2) 100%);box-shadow:inset 0 0 0 4px var(--an-ouro)}",
    "html.anonovo .banner--anonovo>div{position:relative;z-index:2}",
    "html.anonovo .banner--anonovo h2{font:italic 800 clamp(38px,6.4vw,72px)/1 var(--f-ano);letter-spacing:0;max-width:none;background:linear-gradient(100deg,#C9962E 0%,#F6E08F 22%,#FFFBE6 30%,#E9C46A 40%,#B8862B 60%,#F6E08F 80%,#E9C46A 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 0 #7A4E0E) drop-shadow(0 6px 14px rgba(0,0,0,.45));animation:anOuro 4.5s linear infinite}",
    "html.anonovo .banner--anonovo p strong{color:#FFE7A3}",
    "html.anonovo .an__sel{display:inline-block;margin:0 0 14px;padding:6px 14px;border-radius:999px;background:var(--an-ouro);color:#241705;box-shadow:0 0 0 2px #fff3;font:800 13px/1.2 var(--f-titulo);letter-spacing:.14em;text-transform:uppercase}",
    "html.anonovo .banner--anonovo .banner__arte{background:none;border-radius:0;width:clamp(130px,23vw,250px);aspect-ratio:1;position:relative;z-index:2}",
    "html.anonovo .banner--anonovo .banner__arte svg{width:100%;height:100%;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}",
    "html.anonovo .an__brilho{transform-origin:50% 50%;animation:anGira 14s linear infinite}",
    "html.anonovo .botao--anonovo{background:var(--an-ouro);color:#241705;border-color:var(--an-ouro)}",
    "html.anonovo .botao--anonovo:hover{background:#fff}",
    "html.anonovo .an__fogos{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}",
    "html.anonovo .an__fogos svg{width:100%;height:100%}",
    "html.anonovo .an__fogos .fogo{transform-box:fill-box;transform-origin:center;animation:anFogo 3.6s ease-out infinite;opacity:0}",
    "html.anonovo .an__fogos .fogo:nth-child(2){animation-delay:1.2s}",
    "html.anonovo .an__fogos .fogo:nth-child(3){animation-delay:2.3s}",
    "html.anonovo .an__fogos .fogo:nth-child(4){animation-delay:.6s}",
    "@keyframes anFogo{0%{opacity:0;transform:scale(.15)}12%{opacity:1}55%{opacity:.95;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}",
    "@keyframes anGira{to{transform:rotate(360deg)}}",
    "@keyframes anOuro{0%{background-position:100% 0}100%{background-position:-150% 0}}",
    "html.anonovo .banners__trilho{box-shadow:0 0 0 3px var(--an-ouro)}",
    "html.anonovo .banners__pontos button[aria-current='true']{background:var(--an-azul)}",
    "html.anonovo .secao--anonovo{background:radial-gradient(circle at 10% 20%,rgba(255,255,255,.18) 0 1.5px,transparent 2px),radial-gradient(circle at 60% 80%,rgba(255,255,255,.14) 0 1.5px,transparent 2px),radial-gradient(circle at 85% 30%,rgba(255,255,255,.16) 0 1.2px,transparent 1.8px),linear-gradient(160deg,var(--an-azul3) 0,var(--an-azul2) 100%);background-size:140px 120px,180px 140px,120px 110px,auto;border-radius:var(--raio);padding:18px 16px 20px;box-shadow:inset 0 0 0 3px var(--an-ouro)}",
    "html.anonovo .secao--anonovo .secao__topo h2{color:var(--an-ouro);font-family:var(--f-ano);font-style:italic;font-weight:800}",
    "html.anonovo .secao--anonovo .secao__topo h2::before{content:'\\2726 '}",
    "html.anonovo .secao--anonovo .ver-todos{color:#fff}",
    "html.anonovo .secao:not(.secao--anonovo)>.secao__topo h2::before{content:'\\2726';color:var(--an-ouro2);margin-right:8px;font-size:.8em;vertical-align:.08em}",
    "html.anonovo .beneficio{box-shadow:inset 0 -3px 0 var(--an-ouro)}",
    "html.anonovo .beneficio svg{color:var(--an-azul)}",
    "html.anonovo .rodape{background:var(--an-azul2);box-shadow:inset 0 4px 0 var(--an-ouro)}",
    "html.anonovo .confete{position:fixed;inset:0;pointer-events:none;z-index:15;overflow:hidden}",
    "html.anonovo .confete i{position:absolute;top:-16px;border-radius:2px;animation:anConfete linear infinite}",
    "@keyframes anConfete{0%{transform:translate3d(0,-16px,0) rotate(0)}50%{transform:translate3d(24px,50vh,0) rotate(280deg)}100%{transform:translate3d(-10px,104vh,0) rotate(600deg)}}",
    "html.anonovo .card.an-oculto{opacity:0;transform:translateY(26px) scale(.96)}",
    "html.anonovo .card.an-oculto.an-visto{opacity:1;transform:none;transition:opacity .55s ease-out,transform .55s cubic-bezier(.2,.8,.25,1.1);transition-delay:calc(var(--an-i,0)*70ms)}",
    "@media (prefers-reduced-motion:reduce){html.anonovo .confete{display:none}html.anonovo .banner--anonovo h2{animation:none}html.anonovo .an__brilho,html.anonovo .an__fogos .fogo{animation:none}html.anonovo .an__fogos .fogo{opacity:.7}}",
    "@media (max-width:700px){html.anonovo .an__fogos{opacity:.35}html.anonovo .festao-an{height:20px;background-size:124px 20px}html.anonovo .menu{padding-top:10px}html.anonovo .faixa__in::before,html.anonovo .faixa__in::after{content:none}}"
  ].join("");
  // Cards entram suavemente ao rolar (so no tema de Ano Novo; some com "reduzir movimento")
  function anRevelar() {
    if (!window.IntersectionObserver || !document.body) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.classList.add("an-visto");
        setTimeout(function () { e.target.classList.remove("an-oculto", "an-visto"); }, 1400);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    function varrer() {
      var cards = document.querySelectorAll(".card:not([data-an])");
      for (var i = 0; i < cards.length; i++) {
        cards[i].setAttribute("data-an", "1");
        cards[i].style.setProperty("--an-i", String(Math.min(i % 8, 6)));
        cards[i].classList.add("an-oculto");
        io.observe(cards[i]);
      }
    }
    varrer();
    new MutationObserver(varrer).observe(document.body, { childList: true, subtree: true });
  }
  function anoNovoTema() {
    var c = anoNovoConf();
    if (!c || document.getElementById("an-css")) return;
    document.documentElement.classList.add("anonovo");
    var st = document.createElement("style");
    st.id = "an-css"; st.textContent = AN_CSS;
    document.head.appendChild(st);
    var fn = document.createElement("link");
    fn.rel = "stylesheet"; fn.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,800;1,800&display=swap";
    document.head.appendChild(fn);
    var cor = document.querySelector('meta[name="theme-color"]');
    if (cor) cor.setAttribute("content", "#0B1F4B");
    anRevelar();
    var cab = document.querySelector(".cab");
    if (cab && !cab.querySelector(".festao-an")) {
      var f = document.createElement("div");
      f.className = "festao-an"; f.setAttribute("aria-hidden", "true");
      cab.appendChild(f);
    }
    // Confete caindo (leve; desliga sozinho para quem pede menos movimento)
    var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (c.confete !== false && !calmo && !document.querySelector(".confete")) {
      var n = document.createElement("div"), h = "", cores = ["#E9C46A", "#F6E08F", "#FFFFFF", "#E85D9A", "#4CC9F0", "#C9962E"];
      n.className = "confete"; n.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 34; i++) {
        h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + (8 + Math.random() * 10).toFixed(1) +
          's;animation-delay:-' + (Math.random() * 18).toFixed(1) + 's;width:' + (5 + Math.random() * 5).toFixed(1) +
          'px;height:' + (9 + Math.random() * 8).toFixed(1) + 'px;background:' + cores[i % cores.length] + ';opacity:' + (0.7 + Math.random() * 0.3).toFixed(2) + '"></i>';
      }
      n.innerHTML = h;
      document.body.appendChild(n);
    }
  }
  // Arte do banner: medalhao dourado com o ano
  function anMedalhao(ano) {
    var raios = "", i, a, x1, y1, x2, y2;
    for (i = 0; i < 16; i++) {
      a = i * Math.PI / 8;
      x1 = 100 + 74 * Math.cos(a); y1 = 100 + 74 * Math.sin(a);
      x2 = 100 + (i % 2 ? 84 : 94) * Math.cos(a); y2 = 100 + (i % 2 ? 84 : 94) * Math.sin(a);
      raios += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
    }
    return '<svg viewBox="0 0 200 200" aria-hidden="true"><defs>' +
      '<linearGradient id="anOuroG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E08F"/><stop offset=".5" stop-color="#E9C46A"/><stop offset="1" stop-color="#B8862B"/></linearGradient>' +
      '<radialGradient id="anFundoG" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#27489F"/><stop offset="1" stop-color="#07143A"/></radialGradient></defs>' +
      '<g class="an__brilho" stroke="#E9C46A" stroke-width="3" stroke-linecap="round" opacity=".9">' + raios + '</g>' +
      '<circle cx="100" cy="100" r="68" fill="url(#anFundoG)" stroke="url(#anOuroG)" stroke-width="6"/>' +
      '<circle cx="100" cy="100" r="58" fill="none" stroke="#E9C46A" stroke-width="1.5" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      '<text x="100" y="112" text-anchor="middle" font-family="\'Playfair Display\',Georgia,serif" font-style="italic" font-weight="800" font-size="40" fill="url(#anOuroG)">' + esc(ano) + '</text>' +
      '<path d="M100 66l2.6 6 6.4.6-4.9 4.2 1.5 6.3-5.6-3.4-5.6 3.4 1.5-6.3-4.9-4.2 6.4-.6z" fill="#FFF3C4"/>' +
      '</svg>';
  }
  function anFogos() {
    var cores = ["#E9C46A", "#E85D9A", "#4CC9F0", "#FFFFFF"], pos = [[345, 55], [430, 165], [470, 50], [575, 150]], s = "";
    pos.forEach(function (p, k) {
      var raios = "", i, a;
      for (i = 0; i < 18; i++) {
        a = i * Math.PI / 9;
        raios += '<line x1="' + (12 * Math.cos(a)).toFixed(1) + '" y1="' + (12 * Math.sin(a)).toFixed(1) + '" x2="' + ((i % 2 ? 40 : 54) * Math.cos(a)).toFixed(1) + '" y2="' + ((i % 2 ? 40 : 54) * Math.sin(a)).toFixed(1) + '"/>' +
          '<circle cx="' + ((i % 2 ? 46 : 62) * Math.cos(a)).toFixed(1) + '" cy="' + ((i % 2 ? 46 : 62) * Math.sin(a)).toFixed(1) + '" r="2.2"/>';
      }
      s += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(.5)"><g class="fogo" stroke="' + cores[k] + '" fill="' + cores[k] + '" stroke-width="2.6" stroke-linecap="round">' + raios + '</g></g>';
    });
    return '<span class="an__fogos" aria-hidden="true"><svg viewBox="0 0 600 220" preserveAspectRatio="xMidYMid slice">' + s + '</svg></span>';
  }
  function slideAnoNovo(lista) {
    var c = anoNovoConf();
    if (!c) return "";
    var max = 0;
    lista.forEach(function (p) { max = Math.max(max, descontoMax(p)); });
    var ano = anoDoNovo(c);
    return '<section class="banner banner--anonovo" aria-roledescription="banner">' + anFogos() + '<div>' +
      '<p class="an__sel">' + esc(c.titulo || "Ofertas de Ano Novo") + '</p>' +
      '<h2>Feliz ' + esc(ano) + '</h2>' +
      '<p>' + (max >= 10 ? "Comece o ano economizando: até <strong>" + max + "% OFF</strong> nos produtos mais vendidos das nossas lojas." :
        "Comece o ano cuidando de você e de quem você ama, com preços especiais.") +
      (c.de && c.ate ? " De " + dataCurta(c.de) + " a " + dataCurta(c.ate) + "," : "") + ' enquanto durar o estoque.</p>' +
      '<a class="botao botao--anonovo" href="#ofertas" data-ir="ofertas">Ver as ofertas</a></div>' +
      '<div class="banner__arte" aria-hidden="true">' + anMedalhao(ano) + '</div></section>';
  }
  function secaoAnoNovo(lista) {
    if (!anoNovoConf() || !lista.length) return "";
    return faixaProdutos("Ofertas de Ano Novo: mais vendidos com desconto" + (estado.loja !== "todas" ? " no " + nomeLoja(estado.loja) : ""),
      lista, "#ofertas", 'data-ir="ofertas"').replace('<section class="secao">', '<section class="secao secao--anonovo" id="ano-novo">');
  }

  var BF_CSS = [
    "html.bf .faixa{background:#000;color:#FFD200}",
    "html.bf .faixa a{color:#fff}",
    "html.bf .menu{background:#111;box-shadow:inset 0 -3px 0 #FFD200}",
    "html.bf #aviso.aviso--bf{background:repeating-linear-gradient(135deg,#FFD200 0 18px,#F5C800 18px 36px);color:#111}",
    "html.bf .aviso__item.aviso--bf{background:none;letter-spacing:.02em;text-transform:uppercase}",
    "html.bf .banner--bf{background:radial-gradient(120% 140% at 85% 20%,#2b2b2b 0,#0b0b0b 62%);color:#fff;box-shadow:inset 0 0 0 3px #FFD200}",
    "html.bf .banner--bf h2{color:#FFD200;text-transform:uppercase;max-width:none}",
    "html.bf .bf__sel{display:inline-block;margin:0 0 12px;padding:6px 14px;background:#FFD200;color:#111;border-radius:4px;font:900 14px/1.2 var(--f-titulo);letter-spacing:.16em;text-transform:uppercase}",
    "html.bf .banner--bf .banner__arte{background:#FFD200;color:#111}",
    "html.bf .botao--bf{background:#FFD200;color:#111;border-color:#FFD200}",
    "html.bf .botao--bf:hover{background:#fff}",
    "html.bf .secao--bf{background:#0b0b0b;border-radius:var(--raio);padding:18px 16px 20px;box-shadow:inset 0 0 0 2px #FFD200}",
    "html.bf .secao--bf .secao__topo h2{color:#FFD200;text-transform:uppercase;letter-spacing:.02em}",
    "html.bf .secao--bf .ver-todos{color:#FFD200}"
  ].join("");
  function bfTema() {
    if (!bfConf() || document.getElementById("bf-css")) return;
    document.documentElement.classList.add("bf");
    var st = document.createElement("style");
    st.id = "bf-css";
    st.textContent = BF_CSS;
    document.head.appendChild(st);
  }
  // Curva A em promocao na loja escolhida: maior desconto primeiro, com foto antes de sem foto, ate 18
  function bfProdutos() {
    if (!bfConf() && !natalConf() && !anoNovoConf()) return [];
    var lista = (dados.curva_a || []).map(function (id) { return porId[String(id)]; }).filter(function (p) {
      return p && !p.rx && !p.consulta && !p.med && visivel(p, estado.loja) && promoDe(p, estado.loja) && descontoMax(p) >= 5;
    });
    lista.sort(function (a, b) { return descontoMax(b) - descontoMax(a); });
    lista = lista.slice(0, 40).sort(function (a, b) { return (b.img ? 1 : 0) - (a.img ? 1 : 0); });
    return lista.slice(0, 18);
  }
  function slideBF(lista) {
    var c = bfConf();
    if (!c) return "";
    var max = 0;
    lista.forEach(function (p) { max = Math.max(max, descontoMax(p)); });
    var fim = c.ate ? " Só até " + dataCurta(c.ate) + ", enquanto durar o estoque." : "";
    return '<section class="banner banner--bf" aria-roledescription="banner"><div>' +
      '<p class="bf__sel">' + esc(c.titulo || "Black Friday Farmanutri") + '</p>' +
      '<h2>' + (max >= 10 ? "Até " + max + "% OFF" : "Ofertas imperdíveis") + '</h2>' +
      '<p>' + (lista.length ? "Nos produtos mais vendidos das nossas lojas." : "Preços especiais em várias categorias.") + fim + '</p>' +
      '<a class="botao botao--bf" href="#ofertas" data-ir="ofertas">Ver as ofertas</a></div>' +
      '<div class="banner__arte" aria-hidden="true"><span class="banner__pct">%</span></div></section>';
  }
  function secaoBF(lista) {
    if (!bfConf() || !lista.length) return "";
    return faixaProdutos("Black Friday: mais vendidos com desconto" + (estado.loja !== "todas" ? " no " + nomeLoja(estado.loja) : ""),
      lista, "#ofertas", 'data-ir="ofertas"').replace('<section class="secao">', '<section class="secao secao--bf" id="black-friday">');
  }
  // Banner com arte pronta (imagem enviada para a pasta banners do site)
  function slideImagem(o) {
    var l = linkBanner(o);
    var alvo = l.ext ? ' target="_blank" rel="noopener"' : ' data-link="' + esc(l.href) + '"';
    return '<a class="banner banner--imagem" href="' + esc(l.href) + '"' + alvo + ' aria-roledescription="banner">' +
      '<picture>' + (o.imagem_celular ? '<source media="(max-width: 700px)" srcset="' + esc(o.imagem_celular) + '">' : "") +
      '<img src="' + esc(o.imagem) + '" alt="' + esc(o.titulo || "Destaque Farmanutri") + '"></picture></a>';
  }


  /* ================= vitrine que muda todo dia ================= */
  // Sorteio "do dia": muda a cada dia, mas e o mesmo para todos os clientes naquele dia
  function sorteioDia(extra) {
    var t = hojeISO() + "|" + (extra || ""), h = 2166136261;
    for (var i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
    return function () {
      h = (h + 0x6D2B79F5) | 0;
      var x = Math.imul(h ^ (h >>> 15), 1 | h);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function embaralharDia(lista, extra) {
    var r = sorteioDia(extra), a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function raizDe(p) {
    for (var i = 0; i < (p.cats || []).length; i++) { var c = catPorId[p.cats[i]]; if (c && !c.pai) return c.id; }
    return 0;
  }
  function estoqueTotal(p, loja) {
    if (loja && loja !== "todas") return p.estoque[loja] || 0;
    return lojasCom(p).reduce(function (s, k) { return s + p.estoque[k]; }, 0);
  }
  // Produto bom para chamar atencao: nao e medicamento (RDC 96/2008), tem foto, oferta real na loja
  // escolhida, desconto entre 15% e 60% (fora disso costuma ser erro de cadastro), preco de oferta a
  // partir de R$ 10 e estoque para atender
  function chamariz(p) {
    if (p.med || p.rx || p.consulta || !p.img || !visivel(p, estado.loja)) return 0;
    var raiz = catPorId[raizDe(p)];
    if (raiz && /conveni|brinquedo/.test(norm(raiz.nome))) return 0; // banner e para produto de farmacia
    var pr = promoValida(p, estado.loja);
    if (!pr || pr.valor < 10 || estoqueTotal(p, estado.loja) < 3) return 0;
    var d = Math.round((1 - pr.valor / p.preco) * 100);
    return d >= 15 && d <= 60 ? d : 0;
  }
  // Escolhe n produtos do dia, sem repetir categoria
  function ofertasDoDia(n) {
    var cand = dados.produtos.map(function (p) { return { p: p, d: chamariz(p) }; }).filter(function (x) { return x.d; })
      .sort(function (a, b) { return b.d - a.d; }).slice(0, 80);
    var usadas = {}, esc1 = [];
    embaralharDia(cand, "chamariz").forEach(function (x) {
      var r = raizDe(x.p);
      if (esc1.length < n && !usadas[r]) { usadas[r] = 1; esc1.push(x); }
    });
    return esc1;
  }
  // Tema do dia da semana (domingo = 0). Pode ser trocado em config.js: temas_semana: ["Saúde", "Cabelo e pele", ...] ("leve" = Leve mais)
  var TEMAS_PADRAO = ["Saúde", "Cabelo e pele", "Higiene pessoal", "Mamãe e bebê", "Alimentação e nutrição", "Perfumes e maquiagem", "leve"];
  var CORES_DIA = ["verde", "verde", "verde", "verde", "verde", "verde", "verde"];
  function slideTema() {
    var dia = new Date().getDay();
    var nome = (CFG.temas_semana && CFG.temas_semana[dia]) || TEMAS_PADRAO[dia];
    var estilo = CORES_DIA[dia], leve = norm(nome) === "leve", cat = null, itens;
    if (leve) {
      itens = dados.produtos.filter(function (p) { return !p.rx && !p.consulta && !p.med && p.img && visivel(p, estado.loja) && leveDe(p, estado.loja); });
    } else {
      cat = raizes().filter(function (c) { return norm(c.nome).indexOf(norm(nome)) >= 0 || norm(c._nome).indexOf(norm(nome)) >= 0; })[0];
      var naCat = function (c) {
        return dados.produtos.filter(function (p) { return p._cats[c.id] && !p.med && !p.rx && !p.consulta && visivel(p, estado.loja) && promoValida(p, estado.loja); });
      };
      itens = cat ? naCat(cat) : [];
      // Poucas ofertas no tema do dia: usa a categoria com mais ofertas
      if (itens.length < 4) {
        cat = raizes().filter(function (c) { return !/medic/.test(norm(c.nome)); })
          .map(function (c) { return { c: c, n: naCat(c).length }; }).sort(function (a, b) { return b.n - a.n; })[0];
        cat = cat && cat.n ? cat.c : null;
        itens = cat ? naCat(cat) : [];
      }
    }
    if (itens.length < 3) return "";
    var maior = 0;
    itens.forEach(function (p) {
      var d = leve ? Math.round((1 - leveDe(p, estado.loja).valor / p.preco) * 100) : Math.round((1 - promoValida(p, estado.loja).valor / p.preco) * 100);
      if (d <= 60 && d > maior) maior = d;
    });
    var fotos = embaralharDia(itens.filter(function (p) { return p.img; }).sort(function (a, b) { return descontoMax(b) - descontoMax(a); }).slice(0, 30), "tema").slice(0, 3);
    var link = leve ? "#leve-mais" : "#ofertas:cat-" + cat.id;
    var semana = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"][dia];
    return '<section class="banner banner--' + estilo + ' banner--tema" aria-roledescription="banner">' +
      '<div><p class="destaque__chamada">' + semana + ' é dia de</p>' +
      '<h2>' + esc(leve ? "Leve mais, pague menos" : cat._nome) + '</h2>' +
      '<p>' + itens.length + (itens.length === 1 ? " oferta" : " ofertas") + (maior >= 5 ? " com até <strong>" + maior + "% off</strong>" : "") + '.</p>' +
      '<a class="botao ' + (estilo === "amarelo" ? "botao--escuro" : "botao--branco") + '" href="' + (leve ? "#leve-mais" : "#cat-" + cat.id) + '" data-link="' + link + '">Ver ofertas</a></div>' +
      '<div class="banner__trio">' + fotos.map(function (p) {
        return '<button type="button" data-abrir="' + p.id + '" aria-label="Ver ' + esc(p._nome) + '"><img src="img/' + p.id + '.webp" alt="" width="400" height="400"></button>';
      }).join("") + '</div></section>';
  }
  // Relogio ate a meia-noite (quando as ofertas do dia mudam)
  var timerRelogio;
  function iniciarRelogio() {
    clearInterval(timerRelogio);
    var dia = hojeISO();
    function tic() {
      var els = document.querySelectorAll("[data-relogio]");
      if (!els.length) { clearInterval(timerRelogio); return; }
      if (hojeISO() !== dia) { clearInterval(timerRelogio); if (estado.tela === "inicio") telaInicio(); return; }
      var a = new Date(), m = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 1), s = Math.max(0, Math.floor((m - a) / 1000));
      var t = ("0" + Math.floor(s / 3600)).slice(-2) + ":" + ("0" + Math.floor(s % 3600 / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2);
      Array.prototype.forEach.call(els, function (el) { el.textContent = t; });
    }
    tic();
    timerRelogio = setInterval(tic, 1000);
  }

  function montarAvisos() {
    var bfc = bfConf(), nat = natalConf(), ano = anoNovoConf(), ver = veraoConf();
    var faixas = (nat ? [{ texto: (nat.titulo || "Ofertas Natalinas") + " Farmanutri: presentes e cuidados com preço especial" + (nat.ate ? " até " + dataCurta(nat.ate) : ""), botao: "Ver ofertas", link: "#ofertas", estilo: "natal" }] : [])
      .concat(ano ? [{ texto: "Feliz " + anoDoNovo(ano) + "! " + (ano.titulo || "Ofertas de Ano Novo") + " Farmanutri nos mais vendidos" + (ano.ate ? " até " + dataCurta(ano.ate) : ""), botao: "Ver ofertas", link: "#ofertas", estilo: "anonovo" }] : [])
      .concat(ver ? [{ texto: (ver.titulo || "Verão com cuidado") + " Farmanutri: protetor solar, repelente e hidratação", botao: "Ver produtos", link: "#busca:protetor solar", estilo: "verao" }] : [])
      .concat(bfc ?[{ texto: "Black Friday Farmanutri: ofertas nos mais vendidos" + (bfc.ate ? " até " + dataCurta(bfc.ate) : ""), botao: "Ver ofertas", link: "#ofertas", estilo: "bf" }] : [])
      .concat((CFG.faixas || []).filter(noPeriodo).filter(function (f) { return f.texto && (!f.codigo || produtoDestaque(f.codigo)); }));
    var el = $("aviso");
    if (!el) return;
    if (!faixas.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = '<div class="aviso__in">' + faixas.map(function (f, i) {
      var p = f.codigo ? produtoDestaque(f.codigo) : null;
      var l = p && !f.link ? { href: "#produto:" + p.id, ext: false } : linkBanner(f);
      var alvo = l.ext ? ' target="_blank" rel="noopener"' : ' data-link="' + esc(l.href) + '"';
      return '<a class="aviso__item aviso--' + esc(f.estilo || "amarelo") + '" href="' + esc(l.href) + '"' + alvo + (i ? " hidden" : "") + '>' +
        esc(f.texto) + (f.botao ? ' <strong>' + esc(f.botao) + ' ›</strong>' : "") + '</a>';
    }).join("") + '</div>';
    var itens = el.querySelectorAll(".aviso__item"), n = 0;
    el.className = "aviso aviso--" + (faixas[0].estilo || "amarelo");
    if (itens.length > 1) setInterval(function () {
      if (document.hidden) return;
      itens[n].hidden = true; n = (n + 1) % itens.length; itens[n].hidden = false;
      el.className = "aviso aviso--" + (faixas[n].estilo || "amarelo");
    }, 5000);
  }

  // Cortina: janela que abre ao entrar no site, uma vez por dia para cada cliente
  function abrirCortina() {
    var c = CFG.cortina;
    if (!c || !noPeriodo(c) || (!c.imagem && !c.codigo)) return;
    var p = c.codigo ? produtoDestaque(c.codigo) : null;
    if (c.codigo && !p && !c.imagem) return;
    var chave = "farmanutri-cortina-" + (c.codigo || c.imagem) + "-" + hojeISO();
    if (ler(chave)) return;
    var corpo;
    if (c.imagem) {
      var l = linkBanner(c);
      corpo = '<a class="cortina__arte" href="' + esc(l.href) + '"' + (l.ext ? ' target="_blank" rel="noopener"' : ' data-link="' + esc(l.href) + '"') + '>' +
        '<img src="' + esc(c.imagem) + '" alt="' + esc(c.titulo || "Destaque Farmanutri") + '"></a>';
    } else {
      corpo = '<div class="cortina__produto"><button class="destaque__foto" type="button" data-abrir="' + p.id + '" aria-label="Ver ' + esc(p._nome) + '">' + fotoDestaque(p) + '</button>' +
        '<div>' + (c.titulo ? '<p class="destaque__chamada">' + esc(c.titulo) + '</p>' : "") + '<h2>' + esc(c.nome || p._nome) + '</h2>' +
        (c.texto ? '<p class="destaque__sub">' + esc(c.texto) + '</p>' : "") + htmlPrecoDestaque(p) +
        '<div class="destaque__acoes"><button class="botao botao--marca" type="button" data-add="' + p.id + '" data-fechar>Adicionar ao pedido</button>' +
        '<button class="destaque__ver" type="button" data-abrir="' + p.id + '" data-fechar>Ver detalhes</button></div>' + advertenciaMed(p) + '</div></div>';
    }
    $("cortina-corpo").innerHTML = corpo;
    setTimeout(function () {
      if (document.querySelector("dialog[open]")) return;
      salvar(chave, 1);
      abrirDialogo($("cortina"));
    }, 1200);
  }

  /* ================= encartes (artes em pe enviadas pelo painel Farmanutri TV) ================= */
  // encartes.json e gravado pelo painel das TVs (sv-matriz) e publicado pelo sincronizador.
  // Cada encarte: { id, titulo, oferta, imagens: ["encartes/xxx.jpg"], ate: "AAAA-MM-DD" }. Vencido some sozinho.
  var encartesSite = [];
  function encartesValidos() {
    var h = hojeISO();
    return encartesSite.filter(function (e) { return e && e.imagens && e.imagens.length && (!e.ate || String(e.ate) >= h); });
  }
  function dataCurta(iso) { var p = String(iso || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] : ""; }
  function htmlEncartes() {
    var lista = encartesValidos();
    if (!lista.length) return "";
    return '<section class="secao" id="encartes"><div class="secao__topo"><h2>Encartes de ofertas</h2></div>' +
      '<div class="encartes">' + lista.map(function (e, i) {
        var info = (e.oferta ? "Só hoje" : (e.ate ? "Até " + dataCurta(e.ate) : "")) + (e.imagens.length > 1 ? " · " + e.imagens.length + " páginas" : "");
        return '<button class="encarte" type="button" data-encarte="' + i + '" aria-label="Ver o encarte ' + esc(e.titulo || "de ofertas") + '">' +
          '<img src="' + esc(e.imagens[0]) + '" alt="" width="720" height="1280" loading="lazy">' +
          '<span class="encarte__txt"><strong>' + esc(e.titulo || "Ofertas") + '</strong>' + (info ? '<span>' + esc(info) + '</span>' : "") + '</span></button>';
      }).join("") + '</div>' +
      '<p class="encartes__nota">Ofertas válidas enquanto durarem os estoques. Confira o preço da sua loja antes de enviar o pedido.</p></section>';
  }
  function abrirEncarte(i) {
    var e = encartesValidos()[i];
    if (!e) return;
    $("cortina-corpo").innerHTML = '<div class="cortina__encarte">' + e.imagens.map(function (src, k) {
      return '<img src="' + esc(src) + '" alt="' + esc((e.titulo || "Encarte") + (e.imagens.length > 1 ? ", página " + (k + 1) : "")) + '" width="720" height="1280">';
    }).join("") + '</div>';
    abrirDialogo($("cortina"));
  }

  /* ================= Farmacia em casa, avaliacao no Google e lojas (pagina inicial) ================= */
  // Valores padrao da pagina inicial (podem ser trocados no config.js com slogan, avaliacao_google e kit_casa; vazio = esconde)
  var SLOGAN_PADRAO = "Saúde com preço popular.";
  var AVALIACAO_PADRAO = "https://g.page/r/CWROKvc7Z9rPEBM/review";
  var KIT_CASA_PADRAO = ["curativo", "algodão", "gaze", "atadura", "esparadrapo", "micropore", "soro fisiológico", "álcool", "água oxigenada", "termômetro", "cotonete"];
  function cfgSlogan() { return CFG.slogan === undefined ? SLOGAN_PADRAO : CFG.slogan; }
  function cfgAvaliacao() { return CFG.avaliacao_google === undefined ? AVALIACAO_PADRAO : CFG.avaliacao_google; }
  function cfgKitCasa() { return CFG.kit_casa === undefined ? KIT_CASA_PADRAO : CFG.kit_casa; }

  // Farmaceutica na pagina inicial (foto em img/). Troque no config.js com farmaceutica: { nome, cargo, foto } ou farmaceutica: null para esconder.
  var FARMACEUTICA_PADRAO = { nome: "Carol", cargo: "Farmacêutica", foto: "img/carol-farmaceutica.webp" };
  function cfgFarmaceutica() { return CFG.farmaceutica === undefined ? FARMACEUTICA_PADRAO : CFG.farmaceutica; }

  function kitCasa() {
    var termos = cfgKitCasa() || [];
    var vistos = {}, itens = [];
    termos.forEach(function (t) {
      buscar(t, estado.loja).filter(function (p) { return !p.med && !p.rx && !p.consulta && !vistos[p.id]; })
        .sort(function (x, y) { return (y.img ? 1 : 0) - (x.img ? 1 : 0); }).slice(0, 2)
        .forEach(function (p) { vistos[p.id] = 1; itens.push(p); });
    });
    return itens.slice(0, 20);
  }

  // Area de jogos infantis (pagina jogos/). Para tirar do site: no config.js, jogos: false
  function cfgJogos() { return CFG.jogos === undefined ? true : !!CFG.jogos; }
  function secaoJogos() {
    if (!cfgJogos()) return "";
    return '<section class="secao"><a class="jogos-home" href="jogos/">' +
      '<span class="jogos-home__fig" aria-hidden="true"><i>&#129513;</i><i>&#129504;</i><i>&#127775;</i></span>' +
      '<span class="jogos-home__txt"><strong>Cantinho das crianças</strong><span>Jogo da memória, caça-palavras, quebra-cabeça e quiz. Sem anúncios e sem cadastro.</span></span>' +
      '<span class="jogos-home__bt">Jogar agora</span></a></section>';
  }

  function linkComoChegar(l) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([l.endereco, l.bairro, l.cidade].filter(Boolean).join(", "));
  }

  function secaoFarmaceutica() {
    var f = cfgFarmaceutica();
    if (!f || !f.foto) return "";
    var nome = f.nome || "nossa farmacêutica";
    return '<section class="secao"><div class="farma">' +
      '<figure class="farma__foto"><img src="' + esc(f.foto) + '" alt="' + esc(nome) + ', ' + esc((f.cargo || "farmacêutica").toLowerCase()) + ' da Farmanutri, de jaleco na loja" width="720" height="900" loading="lazy">' +
      '<figcaption><strong>' + esc(nome) + '</strong><span>' + esc(f.cargo || "Farmacêutica") + '</span></figcaption></figure>' +
      '<div class="farma__txt"><h2>Orientação farmacêutica</h2>' +
      '<p>Tem dúvida sobre como usar um produto, horários ou cuidados? Converse com a ' + esc(nome) + ', farmacêutica da Farmanutri, pelo WhatsApp antes de comprar.</p>' +
      '<p class="farma__nota">A orientação farmacêutica não substitui a consulta médica.</p>' +
      '<a class="botao botao--marca farma__botao" href="' + esc(linkWhats("", "Olá! Vim pelo site da Farmanutri e gostaria de falar com a farmacêutica.")) + '" target="_blank" rel="noopener">Falar com a farmacêutica</a>' +
      '</div></div></section>';
  }

  function secaoAvaliacao() {
    if (!cfgAvaliacao()) return "";
    return '<section class="secao"><div class="avalia"><div class="avalia__estrelas" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</div>' +
      '<div class="avalia__txt"><h2>Quem compra, recomenda</h2><p>Foi bem atendido na Farmanutri? Conte para outros moradores de Montes Claros. Leva menos de um minuto.</p></div>' +
      '<a class="botao botao--marca avalia__botao" href="' + esc(cfgAvaliacao()) + '" target="_blank" rel="noopener">Avaliar no Google</a></div></section>';
  }

  function secaoLojas() {
    if (!dados.lojas.length) return "";
    return '<section class="secao" id="nossas-lojas"><div class="secao__topo"><h2>Nossas lojas</h2></div>' +
      (cfgSlogan() ? '<p class="secao__sub">' + esc(cfgSlogan()) + '</p>' : "") +
      '<ul class="lojas-home">' + dados.lojas.map(function (l) {
        var t = telefone(l.telefone);
        return '<li class="loja-home"><h3>' + esc(nomeLoja(l.id)) + '</h3>' +
          '<p>' + esc(l.endereco) + '<br>' + esc(l.bairro) + ', ' + esc(l.cidade) + (t ? '<br>Telefone ' + esc(t) : "") + '</p>' +
          '<div class="loja-home__acoes">' +
          '<a class="botao botao--contorno" href="' + esc(linkComoChegar(l)) + '" target="_blank" rel="noopener">Como chegar</a>' +
          '<a class="botao botao--marca" href="' + esc(linkWhats(String(l.id), "Olá! Vim pelo site da Farmanutri.")) + '" target="_blank" rel="noopener">WhatsApp</a>' +
          '</div></li>';
      }).join("") + '</ul></section>';
  }

  function telaInicio() {
    var destaques = (CFG.destaques || []).filter(noPeriodo).map(function (o) {
      return o.imagem ? slideImagem(o) : slideProduto(o);
    }).filter(Boolean);
    var comuns = (CFG.banners || []).filter(noPeriodo).map(function (b) {
      if (b.imagem) return slideImagem(b);
      if (b.codigo) return slideProduto(b);
      return null;
    });
    var banners = (CFG.banners || []).filter(noPeriodo).map(function (b, i) {
      if (comuns[i] !== null) return comuns[i];
      var l = linkBanner(b);
      var estilo = b.estilo || "verde";
      var arte = b.icone === "oferta" ? '<span class="banner__pct">%</span>' :
        b.icone === "logo" ? '<img src="logo-vermelho.webp" alt="" width="600" height="600">' : icone(b.icone || "cruz");
      return '<section class="banner banner--' + esc(estilo) + '" aria-roledescription="banner">' +
        '<div><h2>' + esc(b.titulo) + '</h2><p>' + esc(b.texto) + '</p>' +
        '<a class="botao ' + (estilo === "amarelo" ? "botao--escuro" : "botao--branco") + '" href="' + esc(l.href) + '"' +
        (l.ext ? ' target="_blank" rel="noopener"' : ' data-link="' + esc(l.href) + '"') + '>' + esc(b.botao || "Ver mais") + '</a></div>' +
        '<div class="banner__arte" aria-hidden="true">' + arte + '</div></section>';
    }).filter(Boolean);
    var CORES_OFERTA = ["amarelo", "vermelho", "escuro"];
    var indicacao = produtoIndicacao();
    var bf = bfProdutos();
    var doDia = (CFG.ofertas_do_dia === 0 ? [] : ofertasDoDia(CFG.ofertas_do_dia || 3)).filter(function (x) {
      return !indicacao || String(x.p.id) !== String(indicacao.id);
    }).map(function (x, i) {
      return slideProduto({ codigo: x.p.id, titulo: i ? "Oferta do dia" : "Ofertas de hoje", estilo: CORES_OFERTA[i % 3], selo: "-" + x.d + "%", relogio: !i });
    });
    var tema = slideTema();
    // Ordem: Black Friday (no periodo), campanha de indicacao (sempre), destaques manuais, 1a oferta do dia, tema do dia,
    // demais ofertas do dia, banners fixos
    var slides = [slideVerao(), slideAnoNovo(bf), slideNatal(bf), slideBF(bf), slideIndicacao(indicacao)].filter(Boolean).concat(destaques, doDia.slice(0, 1), tema ? [tema] : [], doDia.slice(1), banners);
    banners = slides.join("");

    var beneficios = [
      ["whatsapp", "Pedido pelo WhatsApp", "Monte a lista aqui e envie para a loja"],
      ["loja", "Retire na loja", "Escolha a Farmanutri mais perto de você"],
      ["jaleco", "Orientação farmacêutica", "Tire dúvidas antes de comprar"],
      ["relogio", "Estoque atualizado", "Preços e estoque conferidos a cada 30 minutos"]
    ].map(function (b) {
      return '<li class="beneficio">' + icone(b[0]) + '<div><strong>' + b[1] + '</strong><span>' + b[2] + '</span></div></li>';
    }).join("");

    var circulos = raizes().slice(0, 12).map(function (c) {
      return '<a class="circulo" href="#cat-' + c.id + '" data-cat="' + c.id + '"><span class="circulo__img">' + icone(iconeCategoria(c.nome)) + '</span>' + esc(c._nome) + '</a>';
    }).join("");

    // Ofertas em destaque: sorteio do dia entre as 120 maiores ofertas (com foto primeiro)
    var ofertas = embaralharDia(dados.produtos.filter(function (p) { return visivel(p, estado.loja) && promoDe(p, estado.loja); })
      .sort(function (a, b) { return (b.img ? 1 : 0) - (a.img ? 1 : 0) || descontoMax(b) - descontoMax(a); }).slice(0, 120), "ofertas")
      .sort(function (a, b) { return (b.img ? 1 : 0) - (a.img ? 1 : 0); }).slice(0, 18);

    var leves = dados.produtos.filter(function (p) { return visivel(p, estado.loja) && leveDe(p, estado.loja); })
      .sort(function (a, b) { return (a.rx ? 1 : 0) - (b.rx ? 1 : 0) || (b.img ? 1 : 0) - (a.img ? 1 : 0) || descontoLeve(b) - descontoLeve(a); }).slice(0, 60);
    leves = embaralharDia(leves, "leve").sort(function (a, b) { return (a.rx ? 1 : 0) - (b.rx ? 1 : 0) || (b.img ? 1 : 0) - (a.img ? 1 : 0); }).slice(0, 18);

    var atalhos = (CFG.atalhos || ATALHOS_PADRAO).map(function (a) {
      var n = buscar(a.busca, "todas").length;
      return n ? '<a class="atalho" href="#busca" data-busca="' + esc(a.busca) + '"><strong>' + esc(a.titulo) + '</strong><span>' + n + (n === 1 ? " produto" : " produtos") + '</span></a>' : "";
    }).filter(Boolean).slice(0, 8);

    var nomesVitrine = CFG.vitrines && CFG.vitrines.length ? CFG.vitrines : null;
    var vitrines = (nomesVitrine ? nomesVitrine.map(function (n) {
      return raizes().concat(dados.categorias).filter(function (c) { return norm(c.nome).indexOf(norm(n)) >= 0; })[0];
    }).filter(Boolean) : embaralharDia(raizes().filter(function (c) { return !/medic/.test(norm(c.nome)) && c._qtd >= 8; }), "vitrines").slice(0, 3));

    var html = '<div class="in">' +
      (banners ? '<div class="banners" id="banners"><div class="banners__trilho" id="banners-trilho">' + banners + '</div>' +
        (slides.length > 1 ? '<button class="seta seta--esq" type="button" data-banner="-1" aria-label="Banner anterior">' + icone("setaE", ' width="20" height="20"') + '</button>' +
          '<button class="seta seta--dir" type="button" data-banner="1" aria-label="Próximo banner">' + icone("seta", ' width="20" height="20"') + '</button>' +
          '<div class="banners__pontos" id="banners-pontos">' + slides.map(function (b, i) { return '<button type="button" data-ponto="' + i + '" aria-label="Banner ' + (i + 1) + '"></button>'; }).join("") + '</div>' : "") +
        '</div>' : "") +
      secaoVerao(veraoProdutos()) + secaoAnoNovo(bf) + secaoNatal(bf) + secaoBF(bf) +
      '<ul class="beneficios">' + beneficios + '</ul>' +
      htmlEncartes() +
      (circulos ? '<section class="secao"><div class="secao__topo"><h2>Categorias</h2></div><div class="circulos">' + circulos + '</div></section>' : "") +
      (ofertas.length ? faixaProdutos("Ofertas em destaque" + (estado.loja !== "todas" ? " no " + nomeLoja(estado.loja) : ""), ofertas, "#ofertas", 'data-ir="ofertas"') : "") +
      (leves.length ? faixaProdutos("Leve mais, pague menos", leves, "#leve-mais", 'data-ir="leve"') : "") +
      (atalhos.length ? '<section class="secao"><div class="secao__topo"><h2>Do que você precisa hoje?</h2></div><div class="atalhos">' + atalhos.join("") + '</div></section>' : "");

    vitrines.forEach(function (c) {
      var itens = dados.produtos.filter(function (p) { return p._cats[c.id] && visivel(p, estado.loja); })
        .sort(function (a, b) { return (b.img ? 1 : 0) - (a.img ? 1 : 0) || (promoDe(b, estado.loja) ? 1 : 0) - (promoDe(a, estado.loja) ? 1 : 0); }).slice(0, 60);
      itens = embaralharDia(itens, "vitrine" + c.id).sort(function (a, b) { return (b.img ? 1 : 0) - (a.img ? 1 : 0); }).slice(0, 16);
      if (itens.length) html += faixaProdutos(c._nome, itens, "#cat-" + c.id, 'data-cat="' + c.id + '"');
    });

    var kit = kitCasa();
    if (kit.length >= 6) html += faixaProdutos("Farmácia em casa", kit, "", "");
    html += secaoJogos() + secaoFarmaceutica() + secaoAvaliacao() + secaoLojas();

    html += '<section class="secao" id="como-funciona"><div class="secao__topo"><h2>Como pedir pelo site</h2></div><ol class="passos">' +
      '<li class="passo"><strong>Escolha os produtos</strong><span>Busque pelo nome ou navegue pelas categorias e toque em Adicionar.</span></li>' +
      '<li class="passo"><strong>Envie pelo WhatsApp</strong><span>Em Meu pedido, escolha a loja e toque em Enviar pedido. A mensagem já vai pronta.</span></li>' +
      '<li class="passo"><strong>Retire na loja</strong><span>A gente confirma preço e estoque pelo WhatsApp e separa tudo para você.</span></li>' +
      '</ol></section>';

    html += '<section class="secao"><div class="secao__topo"><h2>Buscas em alta</h2></div><div class="chips">' +
      (CFG.buscas_alta || BUSCAS_PADRAO).map(function (b) { return '<a class="chip" href="#busca" data-busca="' + esc(b) + '">' + esc(b) + '</a>'; }).join("") +
      '</div></section></div>';

    $("tela-inicio").innerHTML = html;
    iniciarBanners();
    iniciarRelogio();
    document.querySelectorAll("#tela-inicio .trilho").forEach(function (tr) {
      var esq = tr.previousElementSibling, dir = tr.nextElementSibling;
      function setas() {
        esq.disabled = tr.scrollLeft < 8;
        dir.disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 8;
      }
      tr.addEventListener("scroll", setas, { passive: true });
      setas();
    });
  }

  function faixaProdutos(titulo, itens, href, attr) {
    var id = "f" + Math.random().toString(36).slice(2, 8);
    return '<section class="secao"><div class="secao__topo"><h2>' + esc(titulo) + '</h2>' +
      (href ? '<a class="ver-todos" href="' + href + '" ' + attr + '>Ver todos</a>' : "") + '</div>' +
      '<div class="faixa-prod"><button class="seta seta--esq" type="button" data-rolar="' + id + '" data-dir="-1" aria-label="Voltar" disabled>' + icone("setaE", ' width="20" height="20"') + '</button>' +
      '<div class="trilho" id="' + id + '">' + itens.map(card).join("") + '</div>' +
      '<button class="seta seta--dir" type="button" data-rolar="' + id + '" data-dir="1" aria-label="Avançar">' + icone("seta", ' width="20" height="20"') + '</button></div></section>';
  }

  var timerBanner;
  function iniciarBanners() {
    clearInterval(timerBanner);
    var trilho = $("banners-trilho");
    if (!trilho) return;
    var pontos = $("banners-pontos");
    var total = trilho.children.length;
    function atual() { return Math.round(trilho.scrollLeft / trilho.clientWidth); }
    function marcar() {
      if (!pontos) return;
      var a = atual();
      Array.prototype.forEach.call(pontos.children, function (b, i) { b.setAttribute("aria-current", i === a ? "true" : "false"); });
    }
    trilho.addEventListener("scroll", function () { window.requestAnimationFrame(marcar); }, { passive: true });
    marcar();
    window.irBanner = function (i) { trilho.scrollTo({ left: ((i + total) % total) * trilho.clientWidth, behavior: "smooth" }); };
    window.passoBanner = function (d) { window.irBanner(atual() + d); };
    var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (total > 1 && !calmo) {
      var pausado = false;
      $("banners").addEventListener("mouseenter", function () { pausado = true; });
      $("banners").addEventListener("mouseleave", function () { pausado = false; });
      $("banners").addEventListener("touchstart", function () { pausado = true; }, { passive: true });
      timerBanner = setInterval(function () { if (!pausado && !document.hidden) window.passoBanner(1); }, 7000);
    }
  }

  /* ================= lista (busca, categoria, ofertas) ================= */
  function telaLista() {
    var lista = listaAtual();
    var titulo = estado.q ? "Resultados para “" + estado.q + "”" : estado.cat ? catPorId[estado.cat]._nome : estado.ofertas ? "Ofertas" : estado.leve ? "Leve mais, pague menos" : "Todos os produtos";
    var trilha = '<a href="#inicio" data-ir="inicio">Início</a> <span aria-hidden="true">›</span> ';
    if (estado.cat && catPorId[estado.cat] && catPorId[estado.cat].pai && catPorId[catPorId[estado.cat].pai]) {
      var pai = catPorId[catPorId[estado.cat].pai];
      trilha += '<a href="#cat-' + pai.id + '" data-cat="' + pai.id + '">' + esc(pai._nome) + '</a> <span aria-hidden="true">›</span> ';
    }
    trilha += '<span>' + esc(titulo) + '</span>';

    // Base para contar subcategorias (sem o filtro de categoria)
    var base = estado.q ? buscar(estado.q, estado.loja) : dados.produtos.filter(function (p) { return visivel(p, estado.loja); });
    if (estado.ofertas) base = base.filter(function (p) { return promoDe(p, estado.loja); });
    if (estado.leve) base = base.filter(function (p) { return leveDe(p, estado.loja); });
    var cand = estado.cat ? (filhos[estado.cat] || []) : raizes();
    var contagem = cand.map(function (c) {
      return { c: c, n: base.filter(function (p) { return p._cats[c.id]; }).length };
    }).filter(function (x) { return x.n; });

    var filtroCat = contagem.length ? '<section><h2>' + (estado.cat ? "Subcategorias" : "Categorias") + '</h2>' +
      contagem.map(function (x) {
        return '<label><input type="checkbox" data-filtro-cat="' + x.c.id + '"> ' + esc(x.c._nome) + ' <span>' + x.n + '</span></label>';
      }).join("") + '</section>' : "";
    if (estado.cat) {
      filtroCat = '<section><h2>Categoria</h2><label><input type="checkbox" checked data-limpar-cat> ' + esc(catPorId[estado.cat]._nome) + '</label></section>' + filtroCat;
    }
    var filtroLoja = '<section><h2>Loja</h2>' + [{ id: "todas", n: "Todas as lojas" }].concat(dados.lojas.map(function (l) { return { id: String(l.id), n: nomeLoja(l.id) }; }))
      .map(function (o) { return '<label><input type="radio" name="f-loja" data-loja="' + o.id + '"' + (estado.loja === o.id ? " checked" : "") + '> ' + esc(o.n) + '</label>'; }).join("") + '</section>';
    var filtroOferta = '<section><h2>Preço</h2><label><input type="checkbox" id="f-ofertas"' + (estado.ofertas ? " checked" : "") + '> Só ofertas</label></section>';

    var visiveis = lista.slice(0, estado.limite);
    var corpo = lista.length ? '<div class="grade">' + visiveis.map(card).join("") + '</div>' +
      (lista.length > estado.limite ? '<div class="mais"><button class="botao botao--contorno" type="button" id="ver-mais">Mostrar mais produtos</button></div>' : "")
      : '<div class="vazio"><strong>' + (estado.q ? "Não encontramos “" + esc(estado.q) + "”" : "Nenhum produto aqui") +
        (estado.loja !== "todas" ? " no " + esc(nomeLoja(estado.loja)) : "") + '.</strong>' +
        '<p>Tente outra palavra ou veja todas as lojas. Se preferir, pergunte pelo WhatsApp: a gente confere e pode encomendar.</p>' +
        '<a class="botao botao--marca" target="_blank" rel="noopener" href="' + esc(linkWhats(estado.loja === "todas" ? "" : estado.loja, "Olá! Vocês têm " + (estado.q || "este produto") + "?")) + '">Perguntar pelo WhatsApp</a></div>';

    $("tela-lista").innerHTML = '<div class="in">' +
      '<nav class="trilha" aria-label="Você está em">' + trilha + '</nav>' +
      '<div class="lista__titulo"><h1>' + esc(titulo) + '</h1><span>' + lista.length.toLocaleString("pt-BR") + (lista.length === 1 ? " produto" : " produtos") +
      (estado.loja !== "todas" ? " no " + esc(nomeLoja(estado.loja)) : "") + '</span></div>' +
      '<div class="lista"><aside class="filtros" id="filtros" aria-label="Filtros">' + filtroCat + filtroLoja + filtroOferta + '</aside>' +
      '<div><div class="barra-lista"><button class="botao botao--contorno btn-filtros" type="button" id="btn-filtros" aria-controls="filtros" aria-expanded="false">Filtrar</button>' +
      '<label>Ordenar por <select id="ordem">' +
      [["relevancia", "Mais relevantes"], ["menor", "Menor preço"], ["maior", "Maior preço"], ["desconto", "Maior desconto"], ["nome", "Nome de A a Z"]]
        .map(function (o) { return '<option value="' + o[0] + '"' + (estado.ordem === o[0] ? " selected" : "") + '>' + o[1] + '</option>'; }).join("") +
      '</select></label></div>' + corpo + '</div></div></div>';
  }

  /* ================= navegacao ================= */
  function desenhar(rolarTopo) {
    var inicio = estado.tela === "inicio";
    $("tela-inicio").hidden = !inicio;
    $("tela-lista").hidden = inicio;
    if (inicio) telaInicio(); else telaLista();
    document.querySelectorAll("#menu-lista a, #menu-mais-lista a").forEach(function (a) {
      var ativo = (a.getAttribute("data-cat") && String(estado.cat) === a.getAttribute("data-cat") && !estado.q) ||
        (a.getAttribute("data-ir") === "ofertas" && estado.ofertas && !estado.cat && !estado.q) ||
        (a.getAttribute("data-ir") === "leve" && estado.leve && !estado.cat && !estado.q);
      if (ativo) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (rolarTopo) window.scrollTo(0, 0);
  }

  function ir(tela, opcoes) {
    opcoes = opcoes || {};
    estado.tela = tela;
    estado.q = opcoes.q || "";
    estado.cat = opcoes.cat || null;
    estado.ofertas = !!opcoes.ofertas;
    estado.leve = !!opcoes.leve;
    estado.limite = POR_PAGINA;
    if (tela !== "inicio" && !opcoes.manterOrdem) estado.ordem = opcoes.ofertas || opcoes.leve ? "desconto" : "relevancia";
    $("q").value = estado.q;
    var hash = tela === "inicio" ? "#inicio" : estado.q ? "#busca" : estado.cat ? "#cat-" + estado.cat : estado.leve ? "#leve-mais" : "#ofertas";
    if (location.hash !== hash) { try { history.pushState(null, "", hash); } catch (e) { /* sem historico */ } }
    fecharTudo();
    desenhar(true);
  }

  function lerHash() {
    var h = (location.hash || "").slice(1);
    var m = /^cat-(\d+)$/.exec(h);
    if (m && catPorId[m[1]]) return ir("lista", { cat: Number(m[1]) });
    if (h === "ofertas") return ir("lista", { ofertas: true });
    if (h === "leve-mais") return ir("lista", { leve: true });
    if (h === "busca" && estado.q) return ir("lista", { q: estado.q });
    if (h === "como-funciona") { ir("inicio"); var el = $("como-funciona"); if (el) el.scrollIntoView(); return; }
    ir("inicio");
  }

  function seguirLink(href) {
    href = String(href || "");
    var mp = /^#produto:(\d+)$/.exec(href);
    if (mp) { if (porId[mp[1]]) abrirProduto(mp[1]); return; }
    var m = /^#busca:(.+)$/.exec(href);
    if (m) return ir("lista", { q: decodeURIComponent(m[1]) });
    m = /^#categoria:(.+)$/.exec(href);
    if (m) {
      var c = dados.categorias.filter(function (x) { return norm(x.nome).indexOf(norm(decodeURIComponent(m[1]))) >= 0; })[0];
      return c ? ir("lista", { cat: c.id }) : ir("lista", { q: decodeURIComponent(m[1]) });
    }
    if (href === "#ofertas") return ir("lista", { ofertas: true });
    if (href === "#leve-mais") return ir("lista", { leve: true });
    var oc = /^#ofertas:cat-(\d+)$/.exec(href);
    if (oc && catPorId[oc[1]]) return ir("lista", { cat: Number(oc[1]), ofertas: true });
    if (href === "#como-funciona") {
      if (estado.tela !== "inicio") ir("inicio");
      var el = $("como-funciona"); if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    var c2 = /^#cat-(\d+)$/.exec(href);
    if (c2) return ir("lista", { cat: Number(c2[1]) });
    ir("inicio");
  }

  /* ================= pedido ================= */
  function totalItens() { return Object.keys(pedido).reduce(function (s, k) { return s + pedido[k]; }, 0); }

  function mudarQtd(id, delta) {
    id = String(id);
    var p = porId[id];
    if (!p) return;
    var antes = pedido[id] || 0;
    var q = Math.max(0, Math.min(99, antes + delta));
    if (q) pedido[id] = q; else delete pedido[id];
    salvar(CHAVE_PEDIDO, pedido);
    atualizarCards(id);
    contador();
    if ($("painel-pedido").open) desenharPedido();
    if ($("modal-produto").open && $("modal-corpo").getAttribute("data-id") === id) abrirProduto(id, true);
    if (!antes && q) toast((p.consulta ? "Adicionado para consultar: " : "Adicionado: ") + p._nome);
  }

  function contador() {
    var n = totalItens();
    var el = $("contador");
    el.hidden = !n;
    el.textContent = n > 99 ? "99+" : n;
    $("btn-pedido").setAttribute("aria-label", "Meu pedido, " + n + (n === 1 ? " item" : " itens"));
  }

  function desenharPedido() {
    var ids = Object.keys(pedido).filter(function (id) { return porId[id]; });
    if (!lojaPedido || !lojaPorId[lojaPedido]) lojaPedido = estado.loja !== "todas" ? estado.loja : (dados.lojas[0] ? String(dados.lojas[0].id) : "");
    if (!ids.length) {
      $("pedido-corpo").innerHTML = '<div class="pedido-vazio"><strong>Seu pedido está vazio</strong>Adicione produtos para enviar a lista pelo WhatsApp.</div>';
      $("pedido-pe").innerHTML = '<button class="botao botao--contorno botao--largo" type="button" data-fechar>Continuar olhando</button>';
      return;
    }
    var total = 0, consultas = 0;
    $("pedido-corpo").innerHTML = ids.map(function (id) {
      var p = porId[id], q = pedido[id];
      var preco = precoNaLoja(p, lojaPedido, q);
      if (preco != null) total += preco * q; else consultas++;
      var lv = leveDe(p, lojaPedido);
      var falta = !p.estoque[lojaPedido];
      return '<div class="item"><div class="item__foto">' + foto(p) + '</div><div>' +
        '<p class="item__nome">' + esc(p._nome) + '</p>' +
        (lv && q < lv.qtd && !p.rx ? '<p class="item__dica">Levando ' + lv.qtd + ', sai R$ ' + reais(lv.valor) + ' cada.</p>' : "") +
        (falta ? '<p class="item__alerta">Sem estoque no ' + esc(nomeLoja(lojaPedido)) + '. Tem em: ' + esc(lojasCom(p).map(nomeLoja).join(", ")) + '.</p>' : "") +
        '<div class="item__linha"><div class="qtd" role="group" aria-label="Quantidade"><button type="button" data-menos="' + id + '" aria-label="Diminuir">−</button><output>' + q + '</output><button type="button" data-mais="' + id + '" aria-label="Aumentar">+</button></div>' +
        '<span class="item__preco">' + (preco != null ? "R$ " + reais(preco * q) : "Preço na loja") + '</span></div>' +
        '<button class="remover" type="button" data-remover="' + id + '">Remover</button></div></div>';
    }).join("");
    $("pedido-pe").innerHTML =
      '<label class="pe__loja" for="pedido-loja">Retirar na loja<select id="pedido-loja">' + dados.lojas.map(function (l) {
        return '<option value="' + l.id + '"' + (String(l.id) === lojaPedido ? " selected" : "") + '>' + esc(nomeLoja(l.id)) + ' - ' + esc(l.endereco) + '</option>';
      }).join("") + '</select></label>' +
      '<div class="pe__total"><span>Total estimado</span><strong>R$ ' + reais(total) + '</strong></div>' +
      (consultas ? '<p class="pe__nota">Mais ' + consultas + (consultas === 1 ? " item" : " itens") + ' com preço informado na loja.</p>' : "") +
      '<p class="pe__nota">O pagamento é feito na loja. A gente confirma preço e estoque pelo WhatsApp antes de separar.</p>' +
      '<a class="botao botao--marca botao--largo" id="enviar-pedido" target="_blank" rel="noopener" href="' + esc(linkPedido(ids, total)) + '">' +
      icone("whatsapp", ' width="20" height="20"') + 'Enviar pedido pelo WhatsApp</a>' +
      '<button class="remover" type="button" data-limpar-pedido>Limpar pedido</button>';
  }

  function linkPedido(ids, total) {
    var linhas = ids.map(function (id) {
      var p = porId[id], q = pedido[id], preco = precoNaLoja(p, lojaPedido, q);
      return "• " + q + "x " + p._nome + " (cód. " + p.id + ")" + (preco != null ? " - R$ " + reais(preco) + " cada" : " - consultar preço");
    });
    var txt = "Olá! Quero fazer um pedido pelo site para retirar na loja " + nomeLoja(lojaPedido) + ":\n\n" + linhas.join("\n") +
      (total ? "\n\nTotal estimado: R$ " + reais(total) : "") + "\n\nPode confirmar, por favor?";
    return linkWhats(lojaPedido, txt);
  }

  /* ================= detalhe do produto ================= */
  function abrirProduto(id, soAtualizar) {
    var p = porId[id];
    if (!p) return;
    var lojas = dados.lojas.map(function (l) {
      var q = p.estoque[l.id];
      var st = !q ? '<span class="nao">Sem estoque</span>' : q <= 2 ? '<span class="pouco">Últimas unidades</span>' : '<span class="tem">Disponível</span>';
      var pr = p.promo && p.promo[l.id] && q ? ' <small>(R$ ' + reais(p.promo[l.id]) + ')</small>' : "";
      return '<li><span>' + esc(nomeLoja(l.id)) + pr + '</span>' + st + '</li>';
    }).join("");
    var d = desconto(p);
    var msg = (p.consulta ? "Olá! Quero saber o preço e a disponibilidade de: " : "Olá! Tenho uma dúvida sobre: ") + p._nome + " (cód. " + p.id + ").";
    $("modal-corpo").setAttribute("data-id", id);
    $("modal-corpo").innerHTML = '<div class="detalhe">' +
      '<div class="detalhe__foto">' + (d ? '<span class="selo">-' + d + '%</span>' : "") + foto(p) + '</div>' +
      '<div><p class="card__marca">' + esc(p._marca) + '</p><h2>' + esc(p._nome) + '</h2>' +
      htmlPreco(p) + htmlLeve(p) +
      (p.consulta ? '<p class="detalhe__aviso">Medicamento: o preço e a venda são feitos na loja, com orientação farmacêutica.</p>' : "") +
      (p.rx ? '<p class="detalhe__aviso"><strong>Venda sob prescrição médica.</strong> Apresente a receita na retirada. Preço final na loja escolhida, já com desconto quando houver.</p>' : "") +
      (p.med && (p.substancia || p.registro || p.lab) ? '<dl class="detalhe__ficha">' +
        (p.substancia ? '<dt>Substância</dt><dd>' + esc(nomeProduto(p.substancia)) + '</dd>' : "") +
        (p.lab ? '<dt>Laboratório</dt><dd>' + esc(nomeMarca(p.lab)) + '</dd>' : "") +
        (p.registro ? '<dt>Registro MS</dt><dd>' + esc(p.registro) + '</dd>' : "") + '</dl>' : "") +
      '<ul class="detalhe__lojas" aria-label="Estoque por loja">' + lojas + '</ul>' +
      '<div class="detalhe__acoes"><div class="card__acao" data-card="' + p.id + '">' + htmlBotao(p) + '</div>' +
      '<a class="botao botao--contorno" target="_blank" rel="noopener" href="' + esc(linkWhats(estado.loja === "todas" ? "" : estado.loja, msg)) + '">Perguntar pelo WhatsApp</a></div>' +
      '<p class="detalhe__cod">Código ' + p.id + (p.ean ? " · EAN " + esc([p.ean].concat(p.eans || []).join(", ")) : "") + '</p></div></div>';
    if (!soAtualizar && !$("modal-produto").open) abrirDialogo($("modal-produto"));
  }

  /* ================= dialogos e avisos ================= */
  function abrirDialogo(d) {
    if (d.open) return;
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  function fecharTudo() {
    ["painel-categorias", "painel-pedido", "modal-produto", "cortina"].forEach(function (id) { var d = $(id); if (d.open) d.close(); });
    fecharLojas();
  }
  function fecharLojas() { $("menu-lojas").hidden = true; $("btn-loja").setAttribute("aria-expanded", "false"); }

  var timerToast;
  function toast(txt) {
    var t = $("toast");
    t.innerHTML = '<span>' + esc(txt) + '</span><button type="button" data-ver-pedido>Ver pedido</button>';
    t.hidden = false;
    clearTimeout(timerToast);
    timerToast = setTimeout(function () { t.hidden = true; }, 3500);
  }

  function trocarLoja(id) {
    estado.loja = id;
    salvar(CHAVE_LOJA, id);
    if (id !== "todas") lojaPedido = id;
    montarLojas();
    fecharLojas();
    estado.limite = POR_PAGINA;
    desenhar(false);
  }

  /* ================= eventos ================= */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var el;
    if (t.closest("#btn-menu-mais")) {
      var abrir = $("menu-mais-lista").hidden;
      $("menu-mais-lista").hidden = !abrir;
      $("btn-menu-mais").setAttribute("aria-expanded", String(abrir));
      return;
    }
    fecharMais();
    if (t.closest("#cortina [data-add], #cortina [data-abrir]")) { $("cortina").close(); }
    if ((el = t.closest("[data-add]"))) { mudarQtd(el.getAttribute("data-add"), 1); return; }
    if ((el = t.closest("[data-mais]"))) { mudarQtd(el.getAttribute("data-mais"), 1); return; }
    if ((el = t.closest("[data-menos]"))) { mudarQtd(el.getAttribute("data-menos"), -1); return; }
    if ((el = t.closest("[data-remover]"))) { mudarQtd(el.getAttribute("data-remover"), -99); return; }
    if ((el = t.closest("[data-abrir]"))) { abrirProduto(el.getAttribute("data-abrir")); return; }
    if ((el = t.closest("[data-encarte]"))) { abrirEncarte(Number(el.getAttribute("data-encarte"))); return; }
    if (t.closest("[data-limpar-pedido]")) { pedido = {}; salvar(CHAVE_PEDIDO, pedido); contador(); desenharPedido(); desenhar(false); return; }
    if (t.closest("[data-ver-pedido]")) { $("toast").hidden = true; desenharPedido(); abrirDialogo($("painel-pedido")); return; }
    if ((el = t.closest("[data-fechar]"))) { var d = el.closest("dialog"); if (d) d.close(); return; }
    if ((el = t.closest("[data-cat]")) && el.tagName === "A") { e.preventDefault(); var idCat = Number(el.getAttribute("data-cat")); depois(function () { ir("lista", { cat: idCat }); }); return; }
    if ((el = t.closest("[data-busca]"))) { e.preventDefault(); var qAtalho = el.getAttribute("data-busca"); depois(function () { ir("lista", { q: qAtalho }); }); return; }
    if ((el = t.closest("[data-ir]"))) {
      e.preventDefault();
      var destino = el.getAttribute("data-ir");
      if (destino === "ofertas") ir("lista", { ofertas: true }); else if (destino === "leve") ir("lista", { leve: true }); else ir("inicio");
      return;
    }
    if ((el = t.closest("[data-link]"))) { e.preventDefault(); seguirLink(el.getAttribute("data-link")); return; }
    if ((el = t.closest("[data-loja]")) && el.tagName === "BUTTON") { trocarLoja(el.getAttribute("data-loja")); return; }
    if ((el = t.closest("[data-banner]"))) { window.passoBanner(Number(el.getAttribute("data-banner"))); return; }
    if ((el = t.closest("[data-ponto]"))) { window.irBanner(Number(el.getAttribute("data-ponto"))); return; }
    if ((el = t.closest("[data-rolar]"))) {
      var tr = $(el.getAttribute("data-rolar"));
      tr.scrollBy({ left: Number(el.getAttribute("data-dir")) * tr.clientWidth * 0.85, behavior: "smooth" });
      return;
    }
    if (t.closest("#ver-mais")) { estado.limite += POR_PAGINA; desenhar(false); return; }
    if ((el = t.closest("#btn-filtros"))) {
      var f = $("filtros"); f.classList.toggle("aberto"); el.setAttribute("aria-expanded", f.classList.contains("aberto")); return;
    }
    if (t.closest("#btn-loja")) {
      var aberto = !$("menu-lojas").hidden;
      $("menu-lojas").hidden = aberto;
      $("btn-loja").setAttribute("aria-expanded", String(!aberto));
      return;
    }
    if (t.closest("#btn-categorias")) { abrirDialogo($("painel-categorias")); return; }
    if (t.closest("#btn-pedido")) { $("toast").hidden = true; desenharPedido(); abrirDialogo($("painel-pedido")); return; }
    if (!t.closest(".loja-escolha")) fecharLojas();
    if (t.tagName === "DIALOG") t.close(); // clique fora
  });

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "ordem") { estado.ordem = t.value; estado.limite = POR_PAGINA; depois(function () { desenhar(false); }); return; }
    if (t.id === "f-ofertas") { estado.ofertas = t.checked; estado.limite = POR_PAGINA; depois(function () { desenhar(false); }); return; }
    if (t.id === "pedido-loja") { lojaPedido = t.value; desenharPedido(); return; }
    if (t.name === "f-loja") { trocarLoja(t.getAttribute("data-loja")); return; }
    if (t.hasAttribute("data-filtro-cat")) {
      estado.cat = Number(t.getAttribute("data-filtro-cat")); estado.limite = POR_PAGINA; desenhar(false); return;
    }
    if (t.hasAttribute("data-limpar-cat")) {
      var c = catPorId[estado.cat];
      estado.cat = c && c.pai && catPorId[c.pai] ? c.pai : null;
      estado.limite = POR_PAGINA;
      if (!estado.cat && !estado.q && !estado.ofertas) estado.ordem = "relevancia";
      desenhar(false);
    }
  });

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharLojas(); });
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (img.tagName === "IMG" && img.hasAttribute("data-ph")) {
      var s = document.createElement("span");
      s.className = "ph";
      s.innerHTML = icone(img.getAttribute("data-ph"));
      img.replaceWith(s);
    }
  }, true);

  $("form-busca").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = $("q").value.trim();
    $("q").blur();
    document.body.classList.add("buscando");
    depois(function () {
      if (q) ir("lista", { q: q }); else ir("inicio");
      document.body.classList.remove("buscando");
    });
  });
  window.addEventListener("popstate", lerHash);

  /* ================= inicio ================= */
  function iniciar(json) {
    dados = json;
    bfTema();
    natalTema();
    anoNovoTema();
    veraoTema();
    dados.categorias = dados.categorias || [];
    dados.lojas.forEach(function (l) { lojaPorId[String(l.id)] = l; });
    dados.categorias.forEach(function (c) { c._nome = nomeCategoria(c.nome); c._qtd = 0; catPorId[c.id] = c; });
    dados.categorias.forEach(function (c) { if (c.pai && catPorId[c.pai]) (filhos[c.pai] = filhos[c.pai] || []).push(c); });
    prepararEmLotes(dados.produtos, prepararProduto, function () { continuarInicio(); });
  }

  // Processa a lista em pedaços e devolve a vez ao navegador entre eles (toques respondem durante a carga)
  function prepararEmLotes(lista, fn, fim) {
    var i = 0;
    (function lote() {
      var limite = Date.now() + 40;
      while (i < lista.length && Date.now() < limite) fn(lista[i++]);
      if (i < lista.length) setTimeout(lote, 0); else fim();
    })();
  }

  function prepararProduto(p) {
      p.ean = p.ean || "";
      p._nome = nomeProduto(p.nome);
      p._marca = nomeMarca(p.marca || p.lab || "");
      p._nomeNorm = norm(p._nome);
      p._busca = norm(p._nome + " " + p._marca + " " + p.ean + " " + p.id);
      // Produto vendido fracionado (caixa aberta para vender a unidade): o preco cheio cadastrado e o da
      // caixa e a "promocao" e o preco da unidade. Mostra o preco da unidade como preco normal, sem "De/Por".
      if (p.promo && p.preco) {
        var vp = Object.keys(p.promo).map(function (k) { return p.promo[k]; });
        if (vp.length && vp.every(function (v) { return v <= p.preco * 0.3; })) {
          p.preco = Math.max.apply(null, vp);
          Object.keys(p.promo).forEach(function (k) { if (p.promo[k] >= p.preco) delete p.promo[k]; });
          if (!Object.keys(p.promo).length) delete p.promo;
        }
      }
      p._cats = {};
      (p.cats || []).forEach(function (c) { if (catPorId[c]) { p._cats[c] = 1; catPorId[c]._qtd++; } });
      var raiz = (p.cats || []).map(function (c) { return catPorId[c]; }).filter(function (c) { return c && !c.pai; })[0];
      p._icone = iconeCategoria(raiz ? raiz.nome : (p.med ? "medicamento" : ""));
      porId[String(p.id)] = p;
  }

  function continuarInicio() {
    Object.keys(filhos).forEach(function (k) { filhos[k].sort(function (a, b) { return b._qtd - a._qtd; }); });

    var salva = ler(CHAVE_LOJA);
    if (salva && (salva === "todas" || lojaPorId[salva])) estado.loja = salva;
    var ped = ler(CHAVE_PEDIDO) || {};
    Object.keys(ped).forEach(function (id) { if (porId[id] && ped[id] > 0) pedido[id] = Math.min(99, ped[id]); });

    montarRodape();
    montarLojas();
    montarMenu();
    var tempoMenu;
    window.addEventListener("resize", function () { clearTimeout(tempoMenu); tempoMenu = setTimeout(ajustarMenu, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarMenu);
    contador();
    montarAvisos();
    var parametros = new URLSearchParams(location.search);
    var termo = parametros.get("q");
    // ?produto=123 (link do anuncio do Google Ads): abre o produto por cima da lista de ofertas.
    // Se a pessoa ja navegou (tem #cat-, #busca...) e recarregou a pagina, vale o que esta depois do #.
    var linkProduto = String(parametros.get("produto") || "").replace(/\D/g, "");
    if (linkProduto && !/^#?(inicio|ofertas)?$/.test(location.hash)) linkProduto = "";
    if (!termo && !linkProduto && !/^#(produto|cat-|busca)/.test(location.hash)) abrirCortina();
    if (termo) { ir("lista", { q: termo }); return; }
    if (linkProduto) { abrirLinkProduto(linkProduto); return; }
    lerHash();
  }

  function abrirLinkProduto(id) {
    ir("lista", { ofertas: true });
    var p = porId[id];
    if (!p) { toast("Esse produto acabou no estoque. Veja as outras ofertas."); return; }
    abrirProduto(id);
    try {
      if (window.gtag) window.gtag("event", "view_item", { currency: "BRL", items: [{ item_id: String(p.id), item_name: p._nome }], origem: "link_produto" });
    } catch (e) { /* sem GA4 */ }
  }

  var versao = Math.floor(Date.now() / 300000);
  var fonte = window.CATALOGO_PREVIA ? Promise.resolve(window.CATALOGO_PREVIA) :
    fetch("catalogo.json?v=" + versao, { priority: "high" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  // Encartes: se o arquivo nao existir ou falhar, o site abre normalmente sem eles
  var fonteEncartes = window.CATALOGO_PREVIA ? Promise.resolve(null) :
    fetch("encartes.json?v=" + versao).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  Promise.all([fonte, fonteEncartes]).then(function (r) {
    encartesSite = (r[1] && r[1].encartes) || [];
    iniciar(r[0]);
  }).catch(function () {
    $("tela-inicio").innerHTML = '<div class="in"><div class="vazio" style="margin-top:24px"><strong>Não foi possível carregar os produtos agora.</strong><p>Atualize a página em alguns instantes ou fale com a gente pelo WhatsApp (38) 3212-4433.</p></div></div>';
  });
})();
