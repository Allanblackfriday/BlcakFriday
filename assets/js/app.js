/* Lógica da loja. Para editar produtos e Pix, use o arquivo produtos.js */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const round2 = (v) => Math.round(v * 100) / 100;

  const DESC = Number(LOJA.desconto) || 0;
  const FRETE = Number(LOJA.frete) || 0;
  const items = PRODUTOS.slice(0, 10);
  const promo = (p) => round2(p.precoPromocional != null ? Number(p.precoPromocional) : p.precoOriginal * (1 - DESC / 100));
  const pct = (p) => Math.round((1 - promo(p) / p.precoOriginal) * 100);

  let order = JSON.parse(sessionStorage.getItem("pedido") || "null");
  const saveOrder = () => sessionStorage.setItem("pedido", JSON.stringify(order));

  /* ---------- textos de topo ---------- */
  if (LOJA.avisoTopo) $("#topbar").textContent = LOJA.avisoTopo; else $("#topbar").remove();
  $$("[data-desconto]").forEach((el) => (el.textContent = DESC + "%"));
  if (FRETE !== 0) $$("[data-frete-label]").forEach((el) => (el.textContent = "Envio rápido"));

  /* ---------- vitrine ---------- */
  const fixedPix = (p) => !!(p.pix && p.pix.trim());
  let featIdx = items.findIndex((p) => p.destaque);
  if (featIdx < 0) featIdx = 0;
  const others = items.map((p, i) => i).filter((i) => i !== featIdx);

  $("#grid").innerHTML = others.map((i) => { const p = items[i]; return `
    <article class="card" data-open="${i}">
      <div class="card-media">
        <span class="badge">-${pct(p)}%</span>
        <img src="${esc(p.fotos[0])}" alt="${esc(p.nome)}" loading="lazy">
        ${p.video ? '<span class="video-tag">▶ Vídeo</span>' : ""}
      </div>
      <div class="card-body">
        <h3>${esc(p.nome)}</h3>
        <span class="price-old">${brl(p.precoOriginal)}</span>
        <span class="price-new">${brl(promo(p))}</span>
        <span class="price-pix">à vista no Pix</span>
        <button class="btn btn-outline">Ver produto</button>
      </div>
    </article>`; }).join("");
  if (!others.length) $("#produtos").hidden = true;

  $("#grid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-open]");
    if (card) openModal(+card.dataset.open);
  });

  $("#faq").innerHTML = (LOJA.duvidas || []).map(([q, a]) =>
    `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  if (!(LOJA.duvidas || []).length) $(".faq-wrap").hidden = true;

  /* ---------- painel do produto (destaque e modal) ---------- */
  function youtubeId(url) {
    const m = String(url).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  function media(p) {
    const list = p.fotos.map((src) => ({ type: "img", src }));
    if (p.video) list.splice(1, 0, { type: "video", src: p.video });
    return list;
  }
  function showMedia(stage, m, autoplay) {
    if (m.type === "img") stage.innerHTML = `<img src="${esc(m.src)}" alt="">`;
    else {
      const yt = youtubeId(m.src);
      stage.innerHTML = yt
        ? `<iframe src="https://www.youtube.com/embed/${yt}?rel=0${autoplay ? "&autoplay=1" : ""}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
        : `<video src="${esc(m.src)}" controls playsinline muted loop ${autoplay ? "autoplay" : ""}></video>`;
    }
  }

  const ICON = {
    truck: '<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.4 9.3-8 10-4.6-.7-8-5-8-10V6l8-4z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 109-9M3 3v6h6"/></svg>'
  };

  function panelHTML(p, big) {
    const economia = p.precoOriginal - promo(p);
    const H = big ? "h1" : "h2";
    return `
      <div class="gallery"><div class="stage"></div><div class="thumbs"></div></div>
      <div class="pinfo">
        ${big ? '<span class="pill">Oferta em destaque</span>' : ""}
        <${H} class="pname">${esc(p.nome)}</${H}>
        <div class="pprice">
          <div class="price-old">De ${brl(p.precoOriginal)}</div>
          <div class="price-new">${brl(promo(p))} <small>no Pix</small></div>
          <span class="save">Economize ${brl(economia)} (-${pct(p)}%)</span>
        </div>
        ${fixedPix(p) ? "" : `<div class="qty">Quantidade
          <div class="qty-ctrl"><button data-q="-1" aria-label="Menos">−</button><span class="qv">1</span><button data-q="1" aria-label="Mais">+</button></div></div>`}
        <button class="btn btn-primary btn-lg btn-block" data-buy>Comprar agora</button>
        <ul class="assure">
          <li>${ICON.truck}<div><b>${FRETE === 0 ? "Frete grátis" : "Envio para todo o Brasil"}</b><span>Entrega em todo o Brasil</span></div></li>
          <li>${ICON.shield}<div><b>Pagamento seguro via Pix</b><span>Aprovação imediata pelo app do seu banco</span></div></li>
          <li>${ICON.back}<div><b>7 dias para desistir</b><span>Direito garantido pelo Código de Defesa do Consumidor</span></div></li>
        </ul>
        ${p.descricao ? `<div class="pdesc"><h3>Sobre o produto</h3><p>${esc(p.descricao)}</p></div>` : ""}
      </div>`;
  }

  function mountPanel(root, i, big) {
    const p = items[i];
    root.innerHTML = panelHTML(p, big);
    const stage = $(".stage", root), thumbs = $(".thumbs", root);
    const list = media(p);
    let q = 1;
    thumbs.innerHTML = list.length < 2 ? "" : list.map((m, k) => m.type === "img"
      ? `<button data-k="${k}"><img src="${esc(m.src)}" alt=""></button>`
      : `<button data-k="${k}" class="play">▶</button>`).join("");
    const pick = (k, auto) => { showMedia(stage, list[k], auto); $$("button", thumbs).forEach((b) => b.classList.toggle("on", +b.dataset.k === k)); };
    root.onclick = (e) => {
      const t = e.target.closest("[data-k]");
      if (t && thumbs.contains(t)) pick(+t.dataset.k, true);
      const qb = e.target.closest("[data-q]");
      if (qb) { q = Math.max(1, Math.min(10, q + +qb.dataset.q)); $(".qv", root).textContent = q; }
      if (e.target.closest("[data-buy]")) {
        order = { i, qty: fixedPix(p) ? 1 : q, pedido: null, dados: null };
        saveOrder();
        closeModal();
        go("checkout");
      }
    };
    pick(0, false);
  }

  mountPanel($("#destaque"), featIdx, true);

  function openModal(i) {
    mountPanel($("#modal-panel"), i, false);
    $("#modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    $("#modal").hidden = true;
    $("#modal-panel").innerHTML = "";
    document.body.style.overflow = "";
  }
  $$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());

  /* ---------- resumo do pedido ---------- */
  function totals() {
    const p = items[order.i];
    const sub = round2(promo(p) * order.qty);
    return { p, sub, orig: round2(p.precoOriginal * order.qty), total: round2(sub + FRETE) };
  }
  function summaryHTML() {
    const t = totals();
    return `<h3>Resumo do pedido</h3>
      <div class="sum-item"><img src="${esc(t.p.fotos[0])}" alt="">
        <div><b>${esc(t.p.nome)}</b><br><small>Quantidade: ${order.qty}</small></div></div>
      <div class="sum-line"><span>Preço original</span><span><s>${brl(t.orig)}</s></span></div>
      <div class="sum-line disc"><span>Desconto</span><span>- ${brl(t.orig - t.sub)}</span></div>
      <div class="sum-line"><span>Frete</span><span>${FRETE ? brl(FRETE) : "Grátis"}</span></div>
      <div class="sum-line total"><span>Total</span><span>${brl(t.total)}</span></div>`;
  }

  /* ---------- máscaras e validação ---------- */
  const digits = (v) => v.replace(/\D/g, "");
  const masks = {
    cpf: (v) => digits(v).slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2"),
    telefone: (v) => digits(v).slice(0, 11).replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d{1,4})$/, "$1-$2"),
    cep: (v) => digits(v).slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2"),
    uf: (v) => v.replace(/[^a-z]/gi, "").toUpperCase().slice(0, 2)
  };
  function cpfOk(v) {
    const c = digits(v);
    if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    for (let t = 9; t < 11; t++) {
      let s = 0;
      for (let k = 0; k < t; k++) s += +c[k] * (t + 1 - k);
      if (((s * 10) % 11) % 10 !== +c[t]) return false;
    }
    return true;
  }
  const form = $("#form");
  form.addEventListener("input", (e) => {
    const m = masks[e.target.name];
    if (m) e.target.value = m(e.target.value);
    e.target.classList.remove("err");
    if (e.target.name === "cep" && digits(e.target.value).length === 8) buscaCep(digits(e.target.value));
  });

  async function buscaCep(cep) {
    const st = $("#cep-status");
    st.textContent = "Buscando endereço…";
    try {
      const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const d = await r.json();
      if (d.erro) throw 0;
      form.rua.value = d.logradouro || form.rua.value;
      form.bairro.value = d.bairro || form.bairro.value;
      form.cidade.value = d.localidade || "";
      form.uf.value = d.uf || "";
      st.textContent = "✓ Endereço encontrado";
      (d.logradouro ? form.numero : form.rua).focus();
    } catch {
      st.textContent = "Preencha o endereço manualmente";
    }
  }

  function validate() {
    let first = null;
    $$("input[required]", form).forEach((inp) => {
      let ok = inp.value.trim().length > 0;
      if (inp.name === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim());
      if (inp.name === "cpf") ok = cpfOk(inp.value);
      if (inp.name === "telefone") ok = digits(inp.value).length >= 10;
      if (inp.name === "cep") ok = digits(inp.value).length === 8;
      if (inp.name === "uf") ok = inp.value.length === 2;
      inp.classList.toggle("err", !ok);
      if (!ok && !first) first = inp;
    });
    if (first) { first.focus(); toast("Confira os campos destacados"); }
    return !first;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;
    order.dados = Object.fromEntries(new FormData(form));
    order.pedido = "#" + Math.floor(100000 + Math.random() * 900000);
    saveOrder();
    go("pix");
  });

  /* ---------- Pix (padrão BR Code do Banco Central) ---------- */
  const clean = (s, n) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w @.\-+]/g, "").trim().slice(0, n);
  const f = (id, v) => id + String(v.length).padStart(2, "0") + v;
  function crc16(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }
  function pixPayload(valor, txid, prod) {
    if (prod && fixedPix(prod)) return prod.pix.trim();
    const cfg = LOJA.pix || {};
    if (cfg.copiaECola && cfg.copiaECola.trim()) return cfg.copiaECola.trim();
    if (!cfg.chave || !cfg.chave.trim()) return null;
    const p =
      f("00", "01") +
      f("26", f("00", "br.gov.bcb.pix") + f("01", cfg.chave.trim())) +
      f("52", "0000") + f("53", "986") +
      f("54", valor.toFixed(2)) +
      f("58", "BR") +
      f("59", clean(cfg.nomeRecebedor || "RECEBEDOR", 25).toUpperCase() || "RECEBEDOR") +
      f("60", clean(cfg.cidade || "BRASIL", 15).toUpperCase() || "BRASIL") +
      f("62", f("05", txid)) +
      "6304";
    return p + crc16(p);
  }

  function renderPix() {
    const t = totals();
    const d = order.dados;
    $("#pix-pedido").textContent = order.pedido;
    $("#pix-total").textContent = brl(t.total);
    $("#pix-email").textContent = d.email;
    $("#pix-summary").innerHTML = summaryHTML();

    const code = pixPayload(t.total, "PEDIDO" + digits(order.pedido), t.p);
    $("#pix-ok").hidden = !code;
    $("#pix-missing").hidden = !!code;
    if (code) {
      const qr = qrcode(0, "M");
      qr.addData(code);
      qr.make();
      $("#qr").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      $("#pix-code").value = code;
    }

    const w = digits(LOJA.whatsapp || "");
    $("#whats").hidden = !w;
    if (w) {
      const msg = `Olá! Fiz o pedido ${order.pedido} e segue o comprovante do Pix.\n\n` +
        `Produto: ${t.p.nome} (x${order.qty})\nTotal: ${brl(t.total)}\n\n` +
        `Nome: ${d.nome}\nCPF: ${d.cpf}\nE-mail: ${d.email}\nTelefone: ${d.telefone}\n` +
        `Endereço: ${d.rua}, ${d.numero}${d.complemento ? " - " + d.complemento : ""}, ${d.bairro}, ${d.cidade}/${d.uf}, CEP ${d.cep}`;
      $("#whats").href = `https://wa.me/${w}?text=${encodeURIComponent(msg)}`;
    }
  }

  $("#copy").addEventListener("click", async () => {
    const inp = $("#pix-code");
    try { await navigator.clipboard.writeText(inp.value); }
    catch { inp.select(); document.execCommand("copy"); }
    $("#copy").textContent = "✓ Código copiado!";
    toast("Código Pix copiado. Cole no app do seu banco.");
    setTimeout(() => ($("#copy").textContent = "Copiar código Pix"), 2500);
  });

  /* ---------- navegação ---------- */
  function go(view) { location.hash = view === "loja" ? "" : "#/" + view; }
  $$("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));

  function route() {
    let view = (location.hash.match(/^#\/(\w+)/) || [])[1] || "loja";
    if (view !== "loja" && !(order && items[order.i])) view = "loja";
    if (view === "pix" && !order.dados) view = "checkout";
    $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    if (view === "checkout") {
      $("#summary").innerHTML = summaryHTML();
      if (order.dados) Object.entries(order.dados).forEach(([k, v]) => form[k] && (form[k].value = v));
    }
    if (view === "pix") renderPix();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();

  let tt;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => el.classList.remove("show"), 2600);
  }
})();
