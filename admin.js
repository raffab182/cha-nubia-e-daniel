/**
 * ============================================================================
 *  ÁREA OCULTA DOS ANFITRIÕES (ADMIN) — PRESENTES + FOTOS DO CASAL
 *  - Cadastro, edição, links de lojas, fotos (URL ou upload otimizado)
 *  - Prévia imediata no convite (via localStorage)
 *  - Publicação em 1 clique no GitHub Pages (data/presentes.json & data/fotos.json)
 * ============================================================================
 */

(function () {
  "use strict";

  const cfg = window.CONVITE_CONFIG || {};
  const DRAFT_KEY = "convite_admin_gifts";
  const PHOTOS_DRAFT_KEY = "convite_admin_photos";
  const DRAFT_ACTIVE_KEY = "convite_admin_draft_active";
  const GH_SETTINGS_KEY = "convite_admin_gh";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ICONS = [
    { key: "coffee", label: "Café", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 8h1.5a3.5 3.5 0 010 7H17"/><path d="M4 8h13v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8z"/></svg>' },
    { key: "pot", label: "Panela", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10h16v7a4 4 0 01-4 4H8a4 4 0 01-4-4v-7z"/><path d="M2 10h20M9 6h6a2 2 0 012 2v2H7V8a2 2 0 012-2z"/></svg>' },
    { key: "board", label: "Tábua", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="6" width="16" height="14" rx="3"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>' },
    { key: "jar", label: "Pote", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="7" width="12" height="14" rx="3"/><path d="M8 7V5a1 1 0 011-1h6a1 1 0 011 1v2"/></svg>' },
    { key: "kettle", label: "Cafeteira", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 10h11l1.5 9a2 2 0 01-2 2h-9a2 2 0 01-2-2L6 10z"/></svg>' },
    { key: "utensils", label: "Mesa", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3v7a2.5 2.5 0 005 0V3M8.5 3v18M17 3v18"/></svg>' },
    { key: "bed", label: "Cama", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 14h18"/></svg>' },
    { key: "blanket", label: "Manta", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 12h16M12 5v14"/></svg>' },
    { key: "lamp", label: "Luminária", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 4h8l3 8H5l3-8z"/><path d="M12 12v8M8.5 20h7"/></svg>' },
    { key: "pillow", label: "Almofada", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7c4-1.5 10-1.5 14 0 1.5 3.5 1.5 6.5 0 10-4 1.5-10 1.5-14 0-1.5-3.5-1.5-6.5 0-10z"/></svg>' },
    { key: "towel", label: "Toalha", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4h10a3 3 0 013 3v12H9V7a3 3 0 00-3-3z"/></svg>' },
    { key: "basket", label: "Cesto", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10h16l-2 9a2 2 0 01-2 2H8a2 2 0 01-2-2l-2-9z"/></svg>' },
    { key: "leaf", label: "Planta", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19c2-9 8-14 15-15-1 7-6 13-15 15z"/></svg>' },
    { key: "heart", label: "Carinho", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20.5s-7.5-4.7-7.5-10a4.4 4.4 0 017.5-3.1A4.4 4.4 0 0119.5 10.5c0 5.3-7.5 10-7.5 10z"/></svg>' },
    { key: "sparkle", label: "Especial", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/></svg>' },
  ];

  let activeTab = "presentes";

  let products = [];
  let publishedProductsSnapshot = "";
  let selectedIcon = "coffee";
  let editingProductId = null;
  let filterText = "";

  let photos = [];
  let publishedPhotosSnapshot = "";
  let editingPhotoId = null;

  /* --------------------------------------------------------------------------
   * UTILITÁRIOS
   * ------------------------------------------------------------------------ */

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(str) {
    return (
      String(str || "item")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "item"
    );
  }

  function formatBRL(value) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }

  function detectStoreName(url) {
    if (!url) return "";
    try {
      const host = new URL(url).hostname.toLowerCase();
      if (host.includes("amazon") || host.includes("amzn.to")) return "Amazon";
      if (host.includes("mercadolivre") || host.includes("mercadolibre") || host.includes("meli.la")) return "Mercado Livre";
      if (host.includes("shopee") || host.includes("shp.ee")) return "Shopee";
      if (host.includes("magazineluiza") || host.includes("magalu")) return "Magalu";
      if (host.includes("casasbahia")) return "Casas Bahia";
      if (host.includes("americanas")) return "Americanas";
      if (host.includes("camicado")) return "Camicado";
      if (host.includes("havan")) return "Havan";
      if (host.includes("leroymerlin")) return "Leroy Merlin";
      if (host.includes("tokstok")) return "Tok&Stok";
      if (host.includes("madeiramadeira")) return "MadeiraMadeira";
      if (host.includes("shein")) return "Shein";
      if (host.includes("carrefour")) return "Carrefour";
      if (host.includes("fastshop")) return "Fast Shop";
      if (host.includes("kabum")) return "KaBuM!";
      if (host.includes("zelo.com")) return "Zelo";
      return host.replace(/^www\./, "");
    } catch {
      return "";
    }
  }

  function getIconSvg(key) {
    const found = ICONS.find((i) => i.key === key) || ICONS[0];
    return found.svg;
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => (toast.hidden = true), 260);
    }, 3200);
  }

  function setStatusBanner(text, type) {
    const banner = $("#status-banner");
    const textEl = $("#status-banner-text");
    if (!banner || !textEl) return;
    banner.className = "status-banner" + (type ? " is-" + type : "");
    textEl.textContent = text;
    banner.hidden = !text;
  }

  function hasUnsavedProducts() {
    return Boolean(publishedProductsSnapshot && JSON.stringify(products) !== publishedProductsSnapshot);
  }

  function hasUnsavedPhotos() {
    return Boolean(publishedPhotosSnapshot && JSON.stringify(photos) !== publishedPhotosSnapshot);
  }

  function updateDirtyStatus() {
    const dirtyP = hasUnsavedProducts();
    const dirtyF = hasUnsavedPhotos();
    if (dirtyP || dirtyF) {
      const parts = [];
      if (dirtyP) parts.push("Presentes");
      if (dirtyF) parts.push("Fotos do Casal");
      setStatusBanner(
        `Alterações locais não publicadas em: ${parts.join(" e ")}. Clique em "Visualizar no Convite" para conferir ou em "Publicar Alterações no Site Agora".`,
        ""
      );
    } else {
      setStatusBanner("", "");
    }
  }

  function saveDraftsLocal() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(products));
      localStorage.setItem(PHOTOS_DRAFT_KEY, JSON.stringify(photos));
      localStorage.setItem(DRAFT_ACTIVE_KEY, "1");
    } catch {
      showToast("Aviso: limite de espaço local atingido. Publique no GitHub ou use fotos menores.");
    }
    updateDirtyStatus();
  }

  function toUtf8Base64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function compressImageFile(file, maxSide, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Erro ao ler a imagem."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Arquivo não é uma imagem válida."));
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxSide || h > maxSide) {
            if (w >= h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* --------------------------------------------------------------------------
   * ABAS (PRESENTES | FOTOS DO CASAL)
   * ------------------------------------------------------------------------ */

  function initTabs() {
    const tabs = $$(".admin-tab");
    const dlBtn = $("#btn-download-json");

    function switchTab(tab) {
      activeTab = tab;
      tabs.forEach((btn) => {
        const isAct = btn.dataset.tab === tab;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
      });
      $("#panel-presentes").hidden = tab !== "presentes";
      $("#list-panel-presentes").hidden = tab !== "presentes";
      $("#panel-fotos").hidden = tab !== "fotos";
      $("#list-panel-fotos").hidden = tab !== "fotos";
      if (dlBtn) {
        dlBtn.textContent = tab === "fotos" ? "Baixar fotos.json" : "Baixar presentes.json";
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
  }

  /* --------------------------------------------------------------------------
   * CARREGAMENTO INICIAL
   * ------------------------------------------------------------------------ */

  async function fetchJsonSafe(url, fallback) {
    try {
      const res = await fetch(url + "?v=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) return data;
      }
    } catch {
      /* fallback */
    }
    return JSON.parse(JSON.stringify(fallback || []));
  }

  async function loadInitialData() {
    const [liveProducts, livePhotos] = await Promise.all([
      fetchJsonSafe("data/presentes.json", cfg.presentes),
      fetchJsonSafe("data/fotos.json", cfg.fotos),
    ]);

    publishedProductsSnapshot = JSON.stringify(liveProducts);
    publishedPhotosSnapshot = JSON.stringify(livePhotos);

    products = liveProducts;
    photos = livePhotos;

    try {
      const draftP = localStorage.getItem(DRAFT_KEY);
      if (draftP) {
        const parsed = JSON.parse(draftP);
        if (Array.isArray(parsed)) products = parsed;
      }
      const draftF = localStorage.getItem(PHOTOS_DRAFT_KEY);
      if (draftF) {
        const parsedF = JSON.parse(draftF);
        if (Array.isArray(parsedF)) photos = parsedF;
      }
    } catch {
      /* ignora */
    }

    updateDirtyStatus();
    renderProductsList();
    renderPhotosList();
  }

  /* --------------------------------------------------------------------------
   * ABA 1: PRODUTOS (FORMULÁRIO E LISTA)
   * ------------------------------------------------------------------------ */

  function renderIconPicker() {
    const container = $("#icon-picker");
    if (!container) return;
    container.innerHTML = ICONS.map(
      (ic) => `
      <button type="button" class="icon-option${ic.key === selectedIcon ? " active" : ""}" data-icon="${ic.key}" role="radio" aria-checked="${ic.key === selectedIcon}">
        ${ic.svg}
        <span>${ic.label}</span>
      </button>`
    ).join("");

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".icon-option");
      if (!btn) return;
      selectedIcon = btn.dataset.icon;
      $$(".icon-option", container).forEach((b) => {
        const act = b === btn;
        b.classList.toggle("active", act);
        b.setAttribute("aria-checked", String(act));
      });
    });
  }

  function updateProductImagePreview(src) {
    const box = $("#image-preview-box");
    const img = $("#image-preview-el");
    const clearBtn = $("#btn-clear-image");
    const clean = String(src || "").trim();
    if (clean && (clean.startsWith("http://") || clean.startsWith("https://") || clean.startsWith("data:image/"))) {
      img.src = clean;
      box.hidden = false;
      clearBtn.hidden = false;
    } else {
      img.src = "";
      box.hidden = true;
      clearBtn.hidden = true;
    }
  }

  function updateLinkHint() {
    const url = ($("#prod-link").value || "").trim();
    const hint = $("#store-detected-hint");
    const testBtn = $("#btn-test-link");
    const store = detectStoreName(url);
    if (store) {
      hint.innerHTML = `Loja identificada: <strong>${escapeHtml(store)}</strong>`;
      testBtn.href = url;
      testBtn.hidden = false;
    } else {
      hint.textContent = "Cole o link da Amazon, Mercado Livre, Shopee, Magalu ou qualquer loja online.";
      testBtn.hidden = true;
    }
  }

  function resetProductForm() {
    editingProductId = null;
    $("#prod-id").value = "";
    $("#prod-name").value = "";
    $("#prod-link").value = "";
    $("#prod-category").value = "Cozinha";
    $("#prod-price").value = "";
    $("#prod-desc").value = "";
    $("#prod-image").value = "";
    $("#prod-reserved").checked = false;
    selectedIcon = "coffee";
    $$(".icon-option").forEach((b) => {
      const act = b.dataset.icon === selectedIcon;
      b.classList.toggle("active", act);
      b.setAttribute("aria-checked", String(act));
    });
    updateProductImagePreview("");
    updateLinkHint();

    $("#form-heading").textContent = "Cadastrar novo produto";
    $("#edit-pill").hidden = true;
    $("#btn-save-product").textContent = "+ Adicionar Produto à Lista";
    $("#btn-cancel-edit").hidden = true;
  }

  function startEditProduct(item) {
    editingProductId = item.id;
    $("#prod-id").value = item.id;
    $("#prod-name").value = item.nome || "";
    $("#prod-link").value = item.linkLoja || "";
    $("#prod-category").value = item.categoria || "Cozinha";
    $("#prod-price").value = item.valorSugerido ? String(item.valorSugerido).replace(".", ",") : "";
    $("#prod-desc").value = item.descricao || "";
    $("#prod-image").value = item.imagem || "";
    $("#prod-reserved").checked = Boolean(item.reservado);
    selectedIcon = item.icone || "coffee";
    $$(".icon-option").forEach((b) => {
      const act = b.dataset.icon === selectedIcon;
      b.classList.toggle("active", act);
      b.setAttribute("aria-checked", String(act));
    });
    updateProductImagePreview(item.imagem || "");
    updateLinkHint();

    $("#form-heading").textContent = "Editando produto";
    $("#edit-pill").hidden = false;
    $("#btn-save-product").textContent = "Salvar Alterações";
    $("#btn-cancel-edit").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    $("#prod-name").focus();
  }

  function initProductForm() {
    renderIconPicker();

    const form = $("#product-form");
    const linkInput = $("#prod-link");
    const imageInput = $("#prod-image");
    const imageFile = $("#prod-image-file");

    linkInput.addEventListener("input", updateLinkHint);
    imageInput.addEventListener("input", () => updateProductImagePreview(imageInput.value));

    imageFile.addEventListener("change", async () => {
      const file = imageFile.files && imageFile.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file, 480, 0.78);
        imageInput.value = dataUrl;
        updateProductImagePreview(dataUrl);
        showToast("Foto otimizada e adicionada ao produto!");
      } catch (err) {
        showToast(err.message || "Não foi possível carregar essa imagem.");
      }
      imageFile.value = "";
    });

    $("#btn-clear-image").addEventListener("click", () => {
      imageInput.value = "";
      updateProductImagePreview("");
    });

    $("#btn-cancel-edit").addEventListener("click", resetProductForm);
    $("#btn-clear-form").addEventListener("click", resetProductForm);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = ($("#prod-name").value || "").trim();
      const categoria = ($("#prod-category").value || "").trim() || "Cozinha";
      const linkLoja = ($("#prod-link").value || "").trim();
      const descricao = ($("#prod-desc").value || "").trim();
      const imagem = ($("#prod-image").value || "").trim();
      const reservado = $("#prod-reserved").checked;

      const rawPrice = ($("#prod-price").value || "").replace(/[^\d.,]/g, "").replace(",", ".");
      const parsedPrice = parseFloat(rawPrice);
      const valorSugerido = !isNaN(parsedPrice) && parsedPrice > 0 ? Math.round(parsedPrice * 100) / 100 : 0;

      if (!nome) {
        showToast("Digite o nome do produto antes de adicionar.");
        $("#prod-name").focus();
        return;
      }

      if (linkLoja && !/^https?:\/\//i.test(linkLoja)) {
        showToast("O link do produto precisa começar com https:// ou http://");
        $("#prod-link").focus();
        return;
      }

      if (editingProductId) {
        const idx = products.findIndex((p) => p.id === editingProductId);
        if (idx !== -1) {
          products[idx] = {
            id: editingProductId,
            nome,
            categoria,
            icone: selectedIcon,
            descricao,
            valorSugerido,
            linkLoja,
            imagem,
            reservado,
          };
        }
        showToast(`"${nome}" atualizado!`);
      } else {
        let newId = slugify(nome);
        if (products.some((p) => p.id === newId)) {
          newId += "-" + Date.now().toString(36).slice(-4);
        }
        products.unshift({
          id: newId,
          nome,
          categoria,
          icone: selectedIcon,
          descricao,
          valorSugerido,
          linkLoja,
          imagem,
          reservado,
        });
        showToast(`"${nome}" adicionado à lista!`);
      }

      saveDraftsLocal();
      renderProductsList();
      resetProductForm();
    });
  }

  function renderProductsList() {
    const listEl = $("#admin-products-list");
    const emptyEl = $("#admin-empty");
    const statsEl = $("#list-stats");
    const tabCount = $("#tab-count-products");

    if (tabCount) tabCount.textContent = String(products.length);

    const withLink = products.filter((p) => p.linkLoja).length;
    const reservedCount = products.filter((p) => p.reservado).length;
    if (statsEl) {
      statsEl.textContent = `${products.length} ${products.length === 1 ? "produto" : "produtos"} • ${withLink} com link de loja • ${reservedCount} já presenteados`;
    }

    const filtered = products.filter((p) => {
      if (!filterText) return true;
      return `${p.nome} ${p.categoria} ${p.descricao} ${p.linkLoja}`.toLowerCase().includes(filterText);
    });

    if (emptyEl) emptyEl.hidden = filtered.length > 0;
    if (!listEl) return;

    listEl.innerHTML = filtered
      .map((item) => {
        const realIdx = products.findIndex((p) => p.id === item.id);
        const store = detectStoreName(item.linkLoja);
        const hasImg = Boolean(item.imagem);

        return `
        <article class="admin-item${item.reservado ? " is-reserved" : ""}" data-id="${escapeHtml(item.id)}">
          <div class="admin-item-thumb">
            ${
              hasImg
                ? `<img src="${escapeHtml(item.imagem)}" alt="${escapeHtml(item.nome)}" />`
                : getIconSvg(item.icone)
            }
          </div>

          <div class="admin-item-info">
            <div class="admin-item-meta">
              <span class="mini-pill">${escapeHtml(item.categoria)}</span>
              ${item.valorSugerido ? `<span class="mini-pill">${formatBRL(item.valorSugerido)}</span>` : ""}
              ${store ? `<span class="mini-pill mini-pill-store">${escapeHtml(store)}</span>` : ""}
              ${item.reservado ? '<span class="mini-pill mini-pill-reserved">✓ Já presenteado</span>' : ""}
            </div>
            <h3 class="admin-item-name">${escapeHtml(item.nome)}</h3>
            ${item.descricao ? `<p class="admin-item-desc">${escapeHtml(item.descricao)}</p>` : ""}
            ${
              item.linkLoja
                ? `<a href="${escapeHtml(item.linkLoja)}" target="_blank" rel="noopener noreferrer" class="admin-item-link">Abrir link do produto ↗</a>`
                : ""
            }
          </div>

          <div class="admin-item-actions">
            <button type="button" class="btn btn-outline btn-sm" data-action="edit">Editar</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="toggle-reserved">
              ${item.reservado ? "Reativar" : "Marcar ganho"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-action="up" ${realIdx === 0 ? "disabled" : ""} aria-label="Mover para cima">↑</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="down" ${realIdx === products.length - 1 ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
            <button type="button" class="btn btn-outline btn-sm btn-danger-outline" data-action="delete">Excluir</button>
          </div>
        </article>`;
      })
      .join("");
  }

  function initProductsListEvents() {
    const listEl = $("#admin-products-list");
    const searchEl = $("#admin-search");
    const clearAllBtn = $("#btn-clear-all");

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        filterText = searchEl.value.trim().toLowerCase();
        renderProductsList();
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", () => {
        if (!products.length) return;
        if (!window.confirm("Tem certeza que deseja limpar todos os produtos para cadastrar os seus do zero?")) return;
        products = [];
        saveDraftsLocal();
        renderProductsList();
        resetProductForm();
        showToast("Lista limpa! Agora é só cadastrar seus produtos.");
      });
    }

    if (listEl) {
      listEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        const row = e.target.closest(".admin-item");
        if (!btn || !row) return;
        const id = row.dataset.id;
        const idx = products.findIndex((p) => p.id === id);
        if (idx === -1) return;

        const action = btn.dataset.action;
        if (action === "edit") {
          startEditProduct(products[idx]);
        } else if (action === "toggle-reserved") {
          products[idx].reservado = !products[idx].reservado;
          saveDraftsLocal();
          renderProductsList();
          showToast(products[idx].reservado ? "Marcado como já presenteado!" : "Produto reativado na lista!");
        } else if (action === "up" && idx > 0) {
          [products[idx - 1], products[idx]] = [products[idx], products[idx - 1]];
          saveDraftsLocal();
          renderProductsList();
        } else if (action === "down" && idx < products.length - 1) {
          [products[idx + 1], products[idx]] = [products[idx], products[idx + 1]];
          saveDraftsLocal();
          renderProductsList();
        } else if (action === "delete") {
          const name = products[idx].nome;
          if (!window.confirm(`Remover "${name}" da lista de presentes?`)) return;
          products.splice(idx, 1);
          if (editingProductId === id) resetProductForm();
          saveDraftsLocal();
          renderProductsList();
          showToast(`"${name}" removido.`);
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * ABA 2: FOTOS DO CASAL (FORMULÁRIO E LISTA)
   * ------------------------------------------------------------------------ */

  function updateCouplePhotoPreview(src) {
    const box = $("#photo-preview-box");
    const img = $("#photo-preview-el");
    const clearBtn = $("#btn-clear-photo-src");
    const clean = String(src || "").trim();
    if (clean) {
      img.src = clean;
      box.hidden = false;
      clearBtn.hidden = false;
    } else {
      img.src = "";
      box.hidden = true;
      clearBtn.hidden = true;
    }
  }

  function resetPhotoForm() {
    editingPhotoId = null;
    $("#photo-id").value = "";
    $("#photo-src").value = "";
    $("#photo-tag").value = "";
    $("#photo-caption").value = "";
    updateCouplePhotoPreview("");

    $("#photo-form-heading").textContent = "Adicionar foto do casal";
    $("#photo-edit-pill").hidden = true;
    $("#btn-save-photo").textContent = "+ Adicionar Foto ao Álbum";
    $("#btn-cancel-photo-edit").hidden = true;
  }

  function startEditPhoto(item) {
    editingPhotoId = item.id;
    $("#photo-id").value = item.id;
    $("#photo-src").value = item.src || "";
    $("#photo-tag").value = item.etiqueta || "";
    $("#photo-caption").value = item.legenda || "";
    updateCouplePhotoPreview(item.src || "");

    $("#photo-form-heading").textContent = "Editando foto do casal";
    $("#photo-edit-pill").hidden = false;
    $("#btn-save-photo").textContent = "Salvar Alterações na Foto";
    $("#btn-cancel-photo-edit").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    $("#photo-caption").focus();
  }

  function initPhotoForm() {
    const form = $("#photo-form");
    const srcInput = $("#photo-src");
    const fileInput = $("#photo-file");

    srcInput.addEventListener("input", () => updateCouplePhotoPreview(srcInput.value));

    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      try {
        // Otimiza foto do casal em boa resolução (960px) e peso leve (~80KB)
        const dataUrl = await compressImageFile(file, 960, 0.8);
        srcInput.value = dataUrl;
        updateCouplePhotoPreview(dataUrl);
        showToast("Foto do casal carregada e otimizada!");
      } catch (err) {
        showToast(err.message || "Não foi possível carregar essa foto.");
      }
      fileInput.value = "";
    });

    $("#btn-clear-photo-src").addEventListener("click", () => {
      srcInput.value = "";
      updateCouplePhotoPreview("");
    });

    $("#btn-cancel-photo-edit").addEventListener("click", resetPhotoForm);
    $("#btn-clear-photo-form").addEventListener("click", resetPhotoForm);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const src = ($("#photo-src").value || "").trim();
      const etiqueta = ($("#photo-tag").value || "").trim();
      const legenda = ($("#photo-caption").value || "").trim();

      if (!src) {
        showToast("Escolha uma foto do celular/PC ou cole o caminho da imagem.");
        return;
      }
      if (!legenda) {
        showToast("Escreva uma legenda carinhosa para a foto.");
        $("#photo-caption").focus();
        return;
      }

      if (editingPhotoId) {
        const idx = photos.findIndex((p) => p.id === editingPhotoId);
        if (idx !== -1) {
          photos[idx] = { id: editingPhotoId, src, etiqueta, legenda };
        }
        showToast("Foto atualizada no álbum!");
      } else {
        const newId = "casal-" + Date.now().toString(36);
        photos.push({ id: newId, src, etiqueta, legenda });
        showToast("Foto do casal adicionada ao álbum!");
      }

      saveDraftsLocal();
      renderPhotosList();
      resetPhotoForm();
    });
  }

  function renderPhotosList() {
    const listEl = $("#admin-photos-list");
    const emptyEl = $("#admin-photos-empty");
    const statsEl = $("#photos-stats");
    const tabCount = $("#tab-count-photos");

    if (tabCount) tabCount.textContent = String(photos.length);
    if (statsEl) {
      statsEl.textContent = `${photos.length} ${photos.length === 1 ? "foto" : "fotos"} no álbum de Nubia & Daniel`;
    }
    if (emptyEl) emptyEl.hidden = photos.length > 0;
    if (!listEl) return;

    listEl.innerHTML = photos
      .map((item, idx) => {
        const id = item.id || `foto-${idx}`;
        item.id = id;
        return `
        <article class="admin-item" data-photo-id="${escapeHtml(id)}">
          <div class="admin-item-thumb">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.legenda)}" />
          </div>

          <div class="admin-item-info">
            <div class="admin-item-meta">
              ${item.etiqueta ? `<span class="mini-pill">${escapeHtml(item.etiqueta)}</span>` : '<span class="mini-pill">Álbum do casal</span>'}
            </div>
            <h3 class="admin-item-name">${escapeHtml(item.legenda)}</h3>
          </div>

          <div class="admin-item-actions">
            <button type="button" class="btn btn-outline btn-sm" data-paction="edit">Editar</button>
            <button type="button" class="btn btn-outline btn-sm" data-paction="up" ${idx === 0 ? "disabled" : ""} aria-label="Mover para cima">↑</button>
            <button type="button" class="btn btn-outline btn-sm" data-paction="down" ${idx === photos.length - 1 ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
            <button type="button" class="btn btn-outline btn-sm btn-danger-outline" data-paction="delete">Excluir</button>
          </div>
        </article>`;
      })
      .join("");
  }

  function initPhotosListEvents() {
    const listEl = $("#admin-photos-list");
    const clearAllBtn = $("#btn-clear-all-photos");

    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", () => {
        if (!photos.length) return;
        if (!window.confirm("Tem certeza que deseja remover todas as fotos atuais para subir apenas as fotos de vocês?")) return;
        photos = [];
        saveDraftsLocal();
        renderPhotosList();
        resetPhotoForm();
        showToast("Álbum limpo! Agora envie as fotos do casal.");
      });
    }

    if (listEl) {
      listEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-paction]");
        const row = e.target.closest(".admin-item");
        if (!btn || !row) return;
        const id = row.dataset.photoId;
        const idx = photos.findIndex((p) => p.id === id);
        if (idx === -1) return;

        const action = btn.dataset.paction;
        if (action === "edit") {
          startEditPhoto(photos[idx]);
        } else if (action === "up" && idx > 0) {
          [photos[idx - 1], photos[idx]] = [photos[idx], photos[idx - 1]];
          saveDraftsLocal();
          renderPhotosList();
        } else if (action === "down" && idx < photos.length - 1) {
          [photos[idx + 1], photos[idx]] = [photos[idx], photos[idx + 1]];
          saveDraftsLocal();
          renderPhotosList();
        } else if (action === "delete") {
          if (!window.confirm("Remover esta foto do álbum?")) return;
          photos.splice(idx, 1);
          if (editingPhotoId === id) resetPhotoForm();
          saveDraftsLocal();
          renderPhotosList();
          showToast("Foto removida.");
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * PUBLICAÇÃO NO GITHUB PAGES (API OFICIAL) + EXPORTAÇÃO JSON
   * ------------------------------------------------------------------------ */

  function detectGitHubRepoFromHost() {
    const host = window.location.hostname || "";
    const pathParts = (window.location.pathname || "").split("/").filter(Boolean);
    if (host.endsWith(".github.io")) {
      const owner = host.replace(".github.io", "");
      const repo = pathParts.length > 0 && !pathParts[0].endsWith(".html") ? pathParts[0] : `${owner}.github.io`;
      return { owner, repo };
    }
    return { owner: "", repo: "" };
  }

  async function pushFileToGitHub({ owner, repo, branch, token, path, contentStr, message }) {
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    };

    let sha = undefined;
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const errBody = await getRes.json().catch(() => ({}));
      throw new Error(errBody.message || `Erro ${getRes.status} ao acessar ${path}.`);
    }

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        content: toUtf8Base64(contentStr),
        branch,
        sha,
      }),
    });

    if (!putRes.ok) {
      const errBody = await putRes.json().catch(() => ({}));
      throw new Error(errBody.message || `Erro ${putRes.status} ao salvar ${path}.`);
    }
  }

  function initPublishing() {
    const ownerEl = $("#gh-owner");
    const repoEl = $("#gh-repo");
    const branchEl = $("#gh-branch");
    const tokenEl = $("#gh-token");
    const publishBtn = $("#btn-publish-github");
    const previewBtn = $("#btn-preview-site");
    const downloadBtn = $("#btn-download-json");
    const copyBtn = $("#btn-copy-json");
    const reloadBtn = $("#btn-reload-live");

    const detected = detectGitHubRepoFromHost();
    try {
      const saved = JSON.parse(localStorage.getItem(GH_SETTINGS_KEY) || "{}");
      ownerEl.value = saved.owner || detected.owner || "";
      repoEl.value = saved.repo || detected.repo || "";
      branchEl.value = saved.branch || "main";
      tokenEl.value = saved.token || "";
    } catch {
      ownerEl.value = detected.owner || "";
      repoEl.value = detected.repo || "";
    }

    function saveGhSettings() {
      try {
        localStorage.setItem(
          GH_SETTINGS_KEY,
          JSON.stringify({
            owner: ownerEl.value.trim(),
            repo: repoEl.value.trim(),
            branch: branchEl.value.trim() || "main",
            token: tokenEl.value.trim(),
          })
        );
      } catch {
        /* ignora */
      }
    }

    [ownerEl, repoEl, branchEl, tokenEl].forEach((el) => {
      el.addEventListener("change", saveGhSettings);
    });

    previewBtn.addEventListener("click", () => {
      saveDraftsLocal();
      const targetAnchor = activeTab === "fotos" ? "#album" : "#presentes";
      window.open(`index.html?preview=admin${targetAnchor}`, "_blank", "noopener");
    });

    downloadBtn.addEventListener("click", () => {
      const isPhotos = activeTab === "fotos";
      const data = isPhotos ? photos : products;
      const filename = isPhotos ? "fotos.json" : "presentes.json";
      const json = JSON.stringify(data, null, 2) + "\n";
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Arquivo ${filename} baixado!`);
    });

    copyBtn.addEventListener("click", async () => {
      const data = activeTab === "fotos" ? photos : products;
      const json = JSON.stringify(data, null, 2);
      try {
        await navigator.clipboard.writeText(json);
        showToast(activeTab === "fotos" ? "JSON das fotos copiado!" : "JSON dos presentes copiado!");
      } catch {
        showToast("Não foi possível copiar automaticamente. Use o botão Baixar.");
      }
    });

    reloadBtn.addEventListener("click", async () => {
      if (!window.confirm("Descartar alterações locais não publicadas e recarregar os dados salvos no site?")) return;
      try {
        localStorage.removeItem(DRAFT_KEY);
        localStorage.removeItem(PHOTOS_DRAFT_KEY);
        localStorage.removeItem(DRAFT_ACTIVE_KEY);
      } catch {
        /* ignora */
      }
      await loadInitialData();
      resetProductForm();
      resetPhotoForm();
      showToast("Dados publicados recarregados!");
    });

    publishBtn.addEventListener("click", async () => {
      saveGhSettings();
      const owner = ownerEl.value.trim();
      const repo = repoEl.value.trim();
      const branch = branchEl.value.trim() || "main";
      const token = tokenEl.value.trim();

      if (!owner || !repo || !token) {
        setStatusBanner(
          "Preencha Usuário GitHub, Repositório e Token antes de publicar (ou use a Opção 2 para baixar os arquivos).",
          "error"
        );
        return;
      }

      publishBtn.disabled = true;
      publishBtn.textContent = "Publicando no GitHub...";

      try {
        const pushProducts = hasUnsavedProducts() || !hasUnsavedPhotos();
        const pushPhotos = hasUnsavedPhotos();

        if (pushProducts) {
          await pushFileToGitHub({
            owner,
            repo,
            branch,
            token,
            path: "data/presentes.json",
            contentStr: JSON.stringify(products, null, 2) + "\n",
            message: `Atualiza lista de presentes (${products.length} itens)`,
          });
          publishedProductsSnapshot = JSON.stringify(products);
        }

        if (pushPhotos) {
          await pushFileToGitHub({
            owner,
            repo,
            branch,
            token,
            path: "data/fotos.json",
            contentStr: JSON.stringify(photos, null, 2) + "\n",
            message: `Atualiza fotos do casal (${photos.length} fotos)`,
          });
          publishedPhotosSnapshot = JSON.stringify(photos);
        }

        try {
          localStorage.removeItem(DRAFT_KEY);
          localStorage.removeItem(PHOTOS_DRAFT_KEY);
          localStorage.removeItem(DRAFT_ACTIVE_KEY);
        } catch {
          /* ignora */
        }

        setStatusBanner(
          "Publicado com sucesso no GitHub! Em cerca de 30 segundos o site público será atualizado para todos os convidados.",
          "success"
        );
        showToast("Alterações publicadas no GitHub!");
      } catch (err) {
        setStatusBanner(`Não foi possível publicar no GitHub: ${err.message}`, "error");
      } finally {
        publishBtn.disabled = false;
        publishBtn.textContent = "Publicar Alterações no Site Agora";
      }
    });
  }

  /* --------------------------------------------------------------------------
   * INICIALIZAÇÃO
   * ------------------------------------------------------------------------ */

  if (cfg.anfitrioes && cfg.anfitrioes.nomes) {
    const label = $("#admin-hosts-label");
    if (label) label.textContent = `${cfg.anfitrioes.nomes} — ${cfg.anfitrioes.tituloEvento || "Chá de Casa Nova"}`;
  }

  initTabs();
  initProductForm();
  initProductsListEvents();
  initPhotoForm();
  initPhotosListEvents();
  initPublishing();
  loadInitialData();
})();
