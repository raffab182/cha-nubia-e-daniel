/**
 * ============================================================================
 *  INTERAÇÕES DO CONVITE — CHÁ DE CASA NOVA (DANIEL & NÚBIA)
 *  Foco em simplicidade, legibilidade e acessibilidade para todas as idades
 * ============================================================================
 */

(function () {
  "use strict";

  const cfg = window.CONVITE_CONFIG;
  if (!cfg) return;

  /* --------------------------------------------------------------------------
   * UTILITÁRIOS
   * ------------------------------------------------------------------------ */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : ""), obj);
  }

  function formatBRL(value) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }

  function sanitizePhone(phone) {
    return String(phone || "").replace(/\D/g, "");
  }

  function buildWhatsAppUrl(message) {
    const number = sanitizePhone(cfg.whatsapp.numero);
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.hidden = true;
      }, 280);
    }, 3200);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Não foi possível copiar automaticamente. Tente selecionar o texto.");
    }
  }

  /* --------------------------------------------------------------------------
   * ÍCONES SVG RÚSTICOS PARA A LISTA DE PRESENTES
   * ------------------------------------------------------------------------ */

  const GIFT_ICONS = {
    coffee:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1.5a3.5 3.5 0 010 7H17"/><path d="M4 8h13v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8z"/><path d="M7 3v2M10.5 2v3M14 3v2"/></svg>',
    board:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="14" rx="3"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/><circle cx="12" cy="10" r="1"/></svg>',
    pot:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v7a4 4 0 01-4 4H8a4 4 0 01-4-4v-7z"/><path d="M2 10h20M9 6h6a2 2 0 012 2v2H7V8a2 2 0 012-2z"/></svg>',
    jar:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="14" rx="3"/><path d="M8 7V5a1 1 0 011-1h6a1 1 0 011 1v2M6 12h12"/></svg>',
    kettle:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10h11l1.5 9a2 2 0 01-2 2h-9a2 2 0 01-2-2L6 10z"/><path d="M17 11h2a2.5 2.5 0 010 5h-1.3M6 10l-2-2M9 10V7a3 3 0 016 0v3"/></svg>',
    utensils:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v7a2.5 2.5 0 005 0V3M8.5 3v18M17 3v18M17 3c2.5 1 3 4 3 7h-3"/></svg>',
    blanket:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 10h16M4 14h16M8 5v14M16 5v14"/></svg>',
    bed:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7"/><path d="M3 14h18M5 9V7a2 2 0 012-2h3a2 2 0 012 2v2M12 9V7a2 2 0 012-2h3a2 2 0 012 2v2"/></svg>',
    lamp:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8l3 8H5l3-8z"/><path d="M12 12v8M8.5 20h7"/></svg>',
    pillow:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7c4-1.5 10-1.5 14 0 1.5 3.5 1.5 6.5 0 10-4 1.5-10 1.5-14 0-1.5-3.5-1.5-6.5 0-10z"/></svg>',
    towel:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h10a3 3 0 013 3v12H9V7a3 3 0 00-3-3z"/><path d="M6 4a2 2 0 00-2 2v9h5M9 15h10"/></svg>',
    basket:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16l-2 9a2 2 0 01-2 2H8a2 2 0 01-2-2l-2-9z"/><path d="M8 10l3-6M16 10l-3-6M8.5 14v3M12 14v3M15.5 14v3"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.7-7.5-10a4.4 4.4 0 017.5-3.1A4.4 4.4 0 0119.5 10.5c0 5.3-7.5 10-7.5 10z"/></svg>',
    leaf:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c2-9 8-14 15-15-1 7-6 13-15 15z"/><path d="M5 19l7-7"/></svg>',
    sparkle:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/></svg>',
  };

  function getGiftIcon(name) {
    return GIFT_ICONS[name] || GIFT_ICONS.heart;
  }

  /* --------------------------------------------------------------------------
   * 0. CONTROLE DE TAMANHO DE LETRA (A- / A+) PARA LEITURA CONFORTÁVEL
   * ------------------------------------------------------------------------ */

  function initFontSizeControls() {
    const decBtn = $("#btn-font-dec");
    const incBtn = $("#btn-font-inc");
    if (!decBtn || !incBtn) return;

    const sizes = [18, 20, 22, 24];
    let idx = 0; // 18px padrão confortável

    try {
      const saved = parseInt(localStorage.getItem("convite_font_idx"), 10);
      if (!isNaN(saved) && saved >= 0 && saved < sizes.length) idx = saved;
    } catch {
      /* ignora armazenamento indisponível */
    }

    function applySize(announce) {
      document.documentElement.style.fontSize = sizes[idx] + "px";
      decBtn.disabled = idx === 0;
      incBtn.disabled = idx === sizes.length - 1;
      try {
        localStorage.setItem("convite_font_idx", String(idx));
      } catch {
        /* ignora */
      }
      if (announce) {
        const labels = ["Letra normal", "Letra grande", "Letra bem grande", "Letra extra grande"];
        showToast(labels[idx]);
      }
    }

    decBtn.addEventListener("click", () => {
      if (idx > 0) {
        idx--;
        applySize(true);
      }
    });

    incBtn.addEventListener("click", () => {
      if (idx < sizes.length - 1) {
        idx++;
        applySize(true);
      }
    });

    applySize(false);
  }

  /* --------------------------------------------------------------------------
   * 1. POPULAR TEXTOS A PARTIR DO CONFIG.JS
   * ------------------------------------------------------------------------ */

  function populateBindings() {
    document.title = `${cfg.anfitrioes.tituloEvento} — ${cfg.anfitrioes.nomes}`;

    $$("[data-bind]").forEach((el) => {
      const value = getNested(cfg, el.dataset.bind);
      if (value !== undefined && value !== null) {
        el.textContent = value;
      }
    });

    // Título da capa com & estilizado
    const heroTitle = $("#hero-title");
    if (heroTitle && cfg.anfitrioes.nomes.includes("&")) {
      const parts = cfg.anfitrioes.nomes.split("&");
      heroTitle.innerHTML = `${parts[0].trim()} <span class="amp">&amp;</span> ${parts.slice(1).join("&").trim()}`;
    } else if (heroTitle) {
      heroTitle.textContent = cfg.anfitrioes.nomes;
    }

    // Imagem de fundo da capa
    const heroBg = $("#hero-bg");
    if (heroBg && cfg.anfitrioes.imagemCapa) {
      heroBg.style.backgroundImage = `url('${cfg.anfitrioes.imagemCapa}')`;
    }

    // Local e privacidade
    const endEl = $("#local-endereco-linha1");
    const refEl = $("#local-referencia");
    const privEl = $("#local-privacidade");
    if (cfg.local.ocultarEnderecoExato) {
      if (endEl) endEl.hidden = true;
      if (privEl) privEl.hidden = false;
    }
    if (refEl && !cfg.local.pontoReferencia) {
      refEl.hidden = true;
    }

    const mapsBtn = $("#btn-google-maps");
    const wazeBtn = $("#btn-waze");
    if (mapsBtn) mapsBtn.href = cfg.local.googleMapsUrl || "#";
    if (wazeBtn) wazeBtn.href = cfg.local.wazeUrl || "#";

    // Botão direto de ajuda pelo WhatsApp
    const directWaBtn = $("#btn-direct-whatsapp");
    if (directWaBtn) {
      const msg = `Olá ${cfg.anfitrioes.nomes}! Estou vendo o convite do ${cfg.anfitrioes.tituloEvento} e queria falar com vocês! 🏡`;
      directWaBtn.href = buildWhatsAppUrl(msg);
      directWaBtn.textContent = `Falar direto no WhatsApp com ${cfg.anfitrioes.nomes}`;
    }

    // Avisos de exemplo
    if (cfg.pix.ehExemplo) {
      const n = $("#pix-demo-notice");
      if (n) n.hidden = false;
    }
    if (cfg.whatsapp.ehExemplo) {
      const n = $("#wa-demo-notice");
      if (n) n.hidden = false;
    }
  }

  /* --------------------------------------------------------------------------
   * 2. HEADER, MENU MOBILE & DESTAQUE DA BARRA INFERIOR
   * ------------------------------------------------------------------------ */

  function initNavigation() {
    const header = $("#site-header");
    const toggle = $("#nav-toggle");
    const drawer = $("#mobile-drawer");
    const bottomTabs = $$(".mobile-bottom-bar .bottom-tab");

    function updateHeader() {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    if (toggle && drawer) {
      function setDrawerOpen(open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Fechar menu de seções" : "Abrir menu de seções");
        drawer.hidden = !open;
      }

      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!isOpen);
      });

      $$("a", drawer).forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setDrawerOpen(false);
          toggle.focus();
        }
      });
    }

    // Destaca a aba ativa na barra inferior no celular conforme o usuário rola
    if (bottomTabs.length && "IntersectionObserver" in window) {
      const sectionIds = ["inicio", "local", "presentes", "pix", "confirmar"];
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              bottomTabs.forEach((tab) => {
                tab.classList.toggle("active", tab.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px" }
      );
      sectionIds.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) io.observe(sec);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 3. CONTAGEM REGRESSIVA
   * ------------------------------------------------------------------------ */

  function initCountdown() {
    const targetTime = new Date(cfg.evento.dataISO).getTime();
    const grid = $("#countdown-grid");
    const done = $("#countdown-done");
    const label = $("#countdown-label");
    const daysEl = $("#cd-days");
    const hoursEl = $("#cd-hours");
    const minsEl = $("#cd-minutes");
    const secsEl = $("#cd-seconds");

    if (isNaN(targetTime)) return;

    function tick() {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        if (grid) grid.hidden = true;
        if (label) label.hidden = true;
        if (done) done.hidden = false;
        return false;
      }
      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
      if (minsEl) minsEl.textContent = String(minutes).padStart(2, "0");
      if (secsEl) secsEl.textContent = String(seconds).padStart(2, "0");
      return true;
    }

    if (tick()) {
      const timer = setInterval(() => {
        if (!tick()) clearInterval(timer);
      }, 1000);
    }
  }

  /* --------------------------------------------------------------------------
   * 4. LOCAL: COPIAR ENDEREÇO & SALVAR NA AGENDA (.ICS)
   * ------------------------------------------------------------------------ */

  function initLocationActions() {
    const copyBtn = $("#btn-copy-address");
    const calBtn = $("#btn-add-calendar");

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const parts = cfg.local.ocultarEnderecoExato
          ? [cfg.local.nome, cfg.local.bairroCidade]
          : [cfg.local.nome, cfg.local.enderecoLinha1, cfg.local.bairroCidade];
        copyToClipboard(parts.filter(Boolean).join(" — "), "Endereço copiado!");
      });
    }

    if (calBtn) {
      calBtn.addEventListener("click", () => {
        const start = new Date(cfg.evento.dataISO);
        if (isNaN(start.getTime())) {
          showToast("Configure uma data válida em config.js.");
          return;
        }
        const durationHrs = Number(cfg.evento.duracaoHoras) || 4;
        const end = new Date(start.getTime() + durationHrs * 3600 * 1000);

        const toICSDate = (d) =>
          d
            .toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}Z$/, "Z");

        const locStr = cfg.local.ocultarEnderecoExato
          ? cfg.local.bairroCidade
          : `${cfg.local.enderecoLinha1}, ${cfg.local.bairroCidade}`;

        const icsLines = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Cha de Casa Nova//Nubia e Daniel//PT-BR",
          "BEGIN:VEVENT",
          `DTSTART:${toICSDate(start)}`,
          `DTEND:${toICSDate(end)}`,
          `SUMMARY:${cfg.anfitrioes.tituloEvento} — ${cfg.anfitrioes.nomes}`,
          `LOCATION:${locStr.replace(/,/g, "\\,")}`,
          `DESCRIPTION:${cfg.anfitrioes.fraseCapa}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n");

        const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cha-de-casa-nova-nubia-e-daniel.ics";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Evento salvo! Abra o arquivo para adicionar à sua agenda.");
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 5. ÁREA PIX (GERAÇÃO REAL DE BR CODE + QR CODE SVG)
   * ------------------------------------------------------------------------ */

  let currentPixAmount = null;
  let currentPixPayload = "";

  function updatePixDisplay(amount, customDesc) {
    currentPixAmount = amount && amount > 0 ? Number(amount) : null;

    const payload = window.PixQR.generatePixPayload({
      chave: cfg.pix.chave,
      titular: cfg.pix.titular,
      cidade: cfg.pix.cidade,
      descricao: customDesc || cfg.pix.descricao,
      valor: currentPixAmount,
      txid: "CHACASANOVA",
    });
    currentPixPayload = payload;

    const qrContainer = $("#pix-qr-container");
    if (qrContainer) {
      qrContainer.innerHTML = window.PixQR.renderQrSvg(payload, {
        darkColor: "#261B14",
        lightColor: "#FFFDF8",
        quietZone: 3,
      });
    }

    const badge = $("#pix-selected-badge");
    if (badge) {
      badge.textContent = currentPixAmount ? formatBRL(currentPixAmount) : "Valor livre";
    }

    const waBtn = $("#btn-pix-whatsapp");
    if (waBtn) {
      const valorTxt = currentPixAmount ? ` de ${formatBRL(currentPixAmount)}` : "";
      const msg = `Oi ${cfg.anfitrioes.nomes}! Acabei de enviar um carinho via Pix${valorTxt} para o Chá de Casa Nova de vocês! Felicidades no novo lar! 🏡💛`;
      waBtn.href = buildWhatsAppUrl(msg);
    }
  }

  function selectPixAmountProgrammatically(amount, giftName) {
    const customInput = $("#pix-custom-input");
    const chips = $$(".amount-chip");
    chips.forEach((c) => c.classList.remove("active"));

    const matchingChip = chips.find((c) => Number(c.dataset.amount) === Number(amount));
    if (matchingChip) {
      matchingChip.classList.add("active");
      if (customInput) customInput.value = "";
    } else if (customInput && amount > 0) {
      customInput.value = String(amount).replace(".", ",");
    }

    const desc = giftName ? `Presente ${giftName}` : cfg.pix.descricao;
    updatePixDisplay(amount, desc);

    const pixSection = $("#pix");
    const pixCard = $(".pix-card");
    if (pixSection) {
      pixSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (pixCard) {
      pixCard.classList.remove("highlight-pulse");
      void pixCard.offsetWidth;
      pixCard.classList.add("highlight-pulse");
    }
    showToast(`Pix atualizado para ${formatBRL(amount)}!`);
  }

  function initPixSection() {
    const keyTypeEl = $("#pix-key-type");
    const keyValEl = $("#pix-key-value");
    const recipientEl = $("#pix-recipient-label");
    const amountsContainer = $("#pix-amounts");
    const customInput = $("#pix-custom-input");

    if (keyTypeEl) keyTypeEl.textContent = `Chave ${cfg.pix.tipoChave || "Pix"}`;
    if (keyValEl) keyValEl.textContent = cfg.pix.chave;
    if (recipientEl) recipientEl.textContent = `${cfg.pix.titular} • ${cfg.pix.cidade}`;

    if (amountsContainer) {
      const options = [{ label: "Valor livre", value: 0 }].concat(
        (cfg.pix.valoresSugeridos || [50, 100, 150, 200]).map((v) => ({
          label: formatBRL(v).replace(",00", ""),
          value: v,
        }))
      );

      amountsContainer.innerHTML = options
        .map(
          (opt, idx) =>
            `<button type="button" class="amount-chip${idx === 0 ? " active" : ""}" data-amount="${opt.value}">${opt.label}</button>`
        )
        .join("");

      amountsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".amount-chip");
        if (!btn) return;
        $$(".amount-chip", amountsContainer).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (customInput) customInput.value = "";
        updatePixDisplay(Number(btn.dataset.amount));
      });
    }

    if (customInput) {
      customInput.addEventListener("input", () => {
        const raw = customInput.value.replace(/[^\d.,]/g, "").replace(",", ".");
        const parsed = parseFloat(raw);
        $$(".amount-chip").forEach((b) => b.classList.remove("active"));
        if (!isNaN(parsed) && parsed > 0) {
          updatePixDisplay(Math.min(parsed, 99999));
        } else {
          const freeBtn = $('.amount-chip[data-amount="0"]');
          if (freeBtn) freeBtn.classList.add("active");
          updatePixDisplay(null);
        }
      });
    }

    const copyKeyBtn = $("#btn-copy-pix-key");
    if (copyKeyBtn) {
      copyKeyBtn.addEventListener("click", () => {
        copyToClipboard(cfg.pix.chave, "Chave Pix copiada! Agora é só colar no aplicativo do banco.");
      });
    }

    const copyCodeBtn = $("#btn-copy-pix-code");
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener("click", () => {
        copyToClipboard(currentPixPayload, "Código Pix Copia e Cola copiado!");
      });
    }

    updatePixDisplay(null);
  }

  /* --------------------------------------------------------------------------
   * 6. LISTA DE PRESENTES (CARREGA DE data/presentes.json + PRÉVIA + MODAL)
   * ------------------------------------------------------------------------ */

  const DRAFT_KEY = "convite_admin_gifts";
  const DRAFT_ACTIVE_KEY = "convite_admin_draft_active";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
      if (host.includes("extra")) return "Extra";
      if (host.includes("ponto")) return "Ponto";
      if (host.includes("fastshop")) return "Fast Shop";
      if (host.includes("kabum")) return "KaBuM!";
      if (host.includes("zelo.com")) return "Zelo";
      return "loja";
    } catch {
      return "loja";
    }
  }

  function getStoreButtonLabel(url) {
    const store = detectStoreName(url);
    if (!store || store === "loja") return "Ver produto na loja ↗";
    const prep = ["Mercado Livre", "Carrefour", "Extra", "Ponto"].includes(store) ? "no" : "na";
    return `Ver produto ${prep} ${store} ↗`;
  }

  function isSafeUrl(url) {
    if (!url) return false;
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }

  function isSafeImageSrc(src) {
    if (!src) return false;
    const trimmed = String(src).trim();
    if (trimmed.startsWith("data:image/")) return true;
    return isSafeUrl(trimmed);
  }

  async function loadGiftItems() {
    const params = new URLSearchParams(window.location.search);
    const wantsPreview = params.get("preview") === "admin";
    let isPreview = false;

    try {
      const draftRaw = localStorage.getItem(DRAFT_KEY);
      const draftActive = localStorage.getItem(DRAFT_ACTIVE_KEY) === "1";
      if (draftRaw && (wantsPreview || draftActive)) {
        const parsedDraft = JSON.parse(draftRaw);
        if (Array.isArray(parsedDraft)) {
          isPreview = true;
          return { items: parsedDraft, isPreview: true };
        }
      }
    } catch {
      /* ignora armazenamento indisponível */
    }

    try {
      const res = await fetch("data/presentes.json?v=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          return { items: data, isPreview: false };
        }
      }
    } catch {
      /* fallback para config.js (útil se abrir index.html direto via file://) */
    }

    return { items: cfg.presentes || [], isPreview };
  }

  let previewBarInitialized = false;
  function showAdminPreviewBar() {
    const previewBar = $("#admin-preview-bar");
    const exitPreviewBtn = $("#btn-exit-preview");
    if (!previewBar) return;
    previewBar.hidden = false;
    if (!previewBarInitialized && exitPreviewBtn) {
      previewBarInitialized = true;
      exitPreviewBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem(DRAFT_ACTIVE_KEY);
        } catch {
          /* ignora */
        }
        window.location.href = window.location.pathname + window.location.hash;
      });
    }
  }

  function getReservationConfig() {
    const resCfg = cfg.reservas || {};
    const url = String(resCfg.scriptUrl || "").trim();
    return {
      enabled: /^https:\/\/script\.google\.com\//i.test(url),
      scriptUrl: url,
      hideReserved: resCfg.ocultarReservados !== false,
    };
  }

  function isUnlimitedGift(item) {
    return item && item.categoria === "Mimos & Cotas";
  }

  async function fetchLiveReservedIds(scriptUrl) {
    if (!scriptUrl) return [];
    try {
      const sep = scriptUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${scriptUrl}${sep}v=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return [];
      const data = await res.json();
      if (data && Array.isArray(data.reservedIds)) {
        return data.reservedIds.map(String);
      }
    } catch {
      /* ignora falha de rede para não bloquear o convite */
    }
    return [];
  }

  async function submitGiftReservation(scriptUrl, payload) {
    // Usa text/plain para evitar preflight CORS no Google Apps Script
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      throw new Error("Resposta inesperada da planilha. Tente novamente.");
    }
  }

  async function initGifts() {
    const [{ items: rawGifts, isPreview }, liveReserved] = await Promise.all([
      loadGiftItems(),
      fetchLiveReservedIds(getReservationConfig().scriptUrl),
    ]);
    if (isPreview) showAdminPreviewBar();

    const resCfg = getReservationConfig();
    const reservedSet = new Set(liveReserved);
    const gifts = rawGifts.map((item) => ({
      ...item,
      reservado: !isUnlimitedGift(item) && (Boolean(item.reservado) || reservedSet.has(String(item.id))),
    }));

    const filtersEl = $("#gift-filters");
    const categorySelectEl = $("#gift-category-select");
    const gridEl = $("#gifts-grid");
    const emptyEl = $("#gifts-empty");
    const searchEl = $("#gift-search");
    const resetBtn = $("#btn-reset-gifts");

    const modal = $("#gift-modal");
    const modalClose = $("#gift-modal-close");
    const modalMain = $("#gift-modal-main");
    const modalSuccess = $("#gift-modal-success");
    const modalPhotoWrap = $("#gift-modal-photo-wrap");
    const modalPhoto = $("#gift-modal-photo");
    const modalIcon = $("#gift-modal-icon");
    const modalCat = $("#gift-modal-cat");
    const modalTitle = $("#gift-modal-title");
    const modalDesc = $("#gift-modal-desc");
    const modalPrice = $("#gift-modal-price");
    const modalWa = $("#gift-modal-wa");
    const modalPix = $("#gift-modal-pix");
    const modalStore = $("#gift-modal-store");

    const reserveForm = $("#gift-reserve-form");
    const guestNameInput = $("#gift-guest-name");
    const reserveError = $("#gift-reserve-error");
    const reserveSubmit = $("#gift-reserve-submit");

    const successText = $("#gift-success-text");
    const successStore = $("#gift-success-store");
    const successWa = $("#gift-success-wa");
    const successPix = $("#gift-success-pix");
    const successClose = $("#gift-success-close");

    let activeCategory = "Todos";
    let searchTerm = "";
    let selectedGift = null;

    function getVisibleBaseList() {
      if (resCfg.hideReserved) {
        return gifts.filter((g) => !g.reservado || isUnlimitedGift(g));
      }
      return gifts;
    }

    function syncReservedFromServer(ids) {
      if (!Array.isArray(ids)) return;
      const set = new Set(ids.map(String));
      gifts.forEach((g) => {
        if (!isUnlimitedGift(g) && set.has(String(g.id))) {
          g.reservado = true;
        }
      });
    }

    function renderFilterControls() {
      const visibleBase = getVisibleBaseList();
      const categories = ["Todos", ...new Set(visibleBase.map((g) => g.categoria).filter(Boolean))];
      if (!categories.includes(activeCategory)) activeCategory = "Todos";

      if (filtersEl) {
        filtersEl.innerHTML = categories
          .map((cat) => {
            const count = cat === "Todos" ? visibleBase.length : visibleBase.filter((g) => g.categoria === cat).length;
            const isAct = cat === activeCategory;
            return `<button type="button" role="tab" aria-selected="${isAct ? "true" : "false"}" class="filter-pill${isAct ? " active" : ""}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
          })
          .join("");
      }

      if (categorySelectEl) {
        categorySelectEl.innerHTML = categories
          .map((cat) => {
            const count = cat === "Todos" ? visibleBase.length : visibleBase.filter((g) => g.categoria === cat).length;
            const label = cat === "Todos" ? `Todas (${count})` : `${cat} (${count})`;
            return `<option value="${escapeHtml(cat)}"${cat === activeCategory ? " selected" : ""}>${escapeHtml(label)}</option>`;
          })
          .join("");
      }
    }

    function setCategory(cat) {
      activeCategory = cat;
      renderFilterControls();
      renderGifts();
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", (e) => {
        const pill = e.target.closest(".filter-pill");
        if (!pill) return;
        setCategory(pill.dataset.category);
      });
    }

    if (categorySelectEl) {
      categorySelectEl.addEventListener("change", () => {
        setCategory(categorySelectEl.value);
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        searchTerm = searchEl.value.trim().toLowerCase();
        renderGifts();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        searchTerm = "";
        if (searchEl) searchEl.value = "";
        setCategory("Todos");
      });
    }

    function renderGifts() {
      if (!gridEl) return;
      const baseList = getVisibleBaseList();
      const filtered = baseList.filter((item) => {
        const matchCat = activeCategory === "Todos" || item.categoria === activeCategory;
        const haystack = `${item.nome || ""} ${item.descricao || ""} ${item.categoria || ""}`.toLowerCase();
        const matchSearch = !searchTerm || haystack.includes(searchTerm);
        return matchCat && matchSearch;
      });

      if (emptyEl) emptyEl.hidden = filtered.length > 0;

      gridEl.innerHTML = filtered
        .map((item) => {
          const hasPhoto = isSafeImageSrc(item.imagem);
          const hasLink = isSafeUrl(item.linkLoja);
          const reserved = Boolean(item.reservado) && !isUnlimitedGift(item);
          const storeName = hasLink ? detectStoreName(item.linkLoja) : "";
          const prep = ["Mercado Livre", "Carrefour", "Extra", "Ponto"].includes(storeName) ? "no" : "na";
          const compactStoreLabel = storeName && storeName !== "loja" ? `Ver ${prep} ${storeName} ↗` : "Ver na loja ↗";

          return `
        <article class="gift-card${reserved ? " is-reserved" : ""}" data-category="${escapeHtml(item.categoria)}">
          <div class="gift-media${hasPhoto ? "" : " is-placeholder"}">
            ${
              hasPhoto
                ? `<img src="${escapeHtml(item.imagem)}" alt="${escapeHtml(item.nome)}" loading="lazy" />`
                : `<div class="gift-placeholder-inner" aria-hidden="true">
                    ${getGiftIcon(item.icone)}
                    <span class="gift-placeholder-label">${hasLink ? "Ver foto na loja" : escapeHtml(item.categoria)}</span>
                  </div>`
            }
            <span class="gift-cat-badge">${escapeHtml(item.categoria)}</span>
          </div>
          <div class="gift-body">
            <h3 class="gift-title" title="${escapeHtml(item.nome)}">${escapeHtml(item.nome)}</h3>
            <div class="gift-price">
              ${item.valorSugerido ? `<strong>${formatBRL(item.valorSugerido)}</strong>` : "Valor livre"}
            </div>
            <div class="gift-footer">
              ${
                reserved
                  ? '<div class="gift-reserved-pill">✓ Já presenteado</div>'
                  : `<div class="gift-card-actions">
                      ${
                        hasLink
                          ? `<a href="${escapeHtml(item.linkLoja)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${escapeHtml(compactStoreLabel)}</a>`
                          : ""
                      }
                      <button type="button" class="btn ${hasLink ? "btn-primary" : "btn-outline"}" data-gift-id="${escapeHtml(item.id)}">
                        ${isUnlimitedGift(item) ? "Dar este mimo" : "Reservar"}
                      </button>
                    </div>`
              }
            </div>
          </div>
        </article>`;
        })
        .join("");
    }

    function openGiftModal(gift) {
      selectedGift = gift;
      if (!modal) return;
      const hasPhoto = isSafeImageSrc(gift.imagem);
      const hasLink = isSafeUrl(gift.linkLoja);
      const canReserve = resCfg.enabled && !isUnlimitedGift(gift);

      if (modalMain) modalMain.hidden = false;
      if (modalSuccess) modalSuccess.hidden = true;

      if (modalPhotoWrap && modalPhoto) {
        if (hasPhoto) {
          modalPhoto.src = gift.imagem;
          modalPhoto.alt = gift.nome;
          modalPhotoWrap.hidden = false;
        } else {
          modalPhotoWrap.hidden = true;
        }
      }
      if (modalIcon) {
        modalIcon.innerHTML = getGiftIcon(gift.icone);
        modalIcon.hidden = hasPhoto;
      }
      if (modalCat) modalCat.textContent = gift.categoria || "";
      if (modalTitle) modalTitle.textContent = gift.nome || "";
      if (modalDesc) modalDesc.textContent = gift.descricao || "";
      if (modalPrice) {
        modalPrice.textContent = gift.valorSugerido
          ? `Valor aproximado: ${formatBRL(gift.valorSugerido)}`
          : "";
      }

      // Bloco de reserva na Planilha do Google (apenas produtos físicos)
      if (reserveForm) {
        reserveForm.hidden = !canReserve;
        if (reserveError) {
          reserveError.hidden = true;
          reserveError.textContent = "";
        }
        if (reserveSubmit) {
          reserveSubmit.disabled = false;
          reserveSubmit.textContent = "✓ Confirmar reserva";
        }
      }

      if (modalWa) {
        const waMsg = `Oi ${cfg.anfitrioes.nomes}! Escolhi presentear vocês com "${gift.nome}" no Chá de Casa Nova! 🏡💛`;
        modalWa.href = buildWhatsAppUrl(waMsg);
        // Quando a reserva via planilha está ativa para produto físico, o botão do WhatsApp fica secundário (ou aparece após reservar)
        modalWa.hidden = canReserve;
      }
      if (modalPix) {
        modalPix.textContent = gift.valorSugerido
          ? `Presentear ${formatBRL(gift.valorSugerido)} via Pix`
          : "Contribuir via Pix";
        modalPix.className = isUnlimitedGift(gift) ? "btn btn-primary" : "btn btn-outline";
      }
      if (modalStore) {
        if (hasLink) {
          modalStore.href = gift.linkLoja;
          modalStore.textContent = getStoreButtonLabel(gift.linkLoja);
          modalStore.className = canReserve ? "btn btn-outline" : "btn btn-primary";
          modalStore.hidden = false;
        } else {
          modalStore.hidden = true;
        }
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (canReserve && guestNameInput) {
        guestNameInput.focus();
      } else if (modalClose) {
        modalClose.focus();
      }
    }

    function showReservationSuccess(gift, guestName) {
      if (modalMain) modalMain.hidden = true;
      if (modalSuccess) modalSuccess.hidden = false;

      if (successText) {
        successText.textContent = `Obrigado, ${guestName}! Reservamos "${gift.nome}" no seu nome e já tiramos da lista para ninguém comprar repetido.`;
      }
      if (successStore) {
        if (isSafeUrl(gift.linkLoja)) {
          successStore.href = gift.linkLoja;
          successStore.textContent = getStoreButtonLabel(gift.linkLoja);
          successStore.hidden = false;
        } else {
          successStore.hidden = true;
        }
      }
      if (successWa) {
        const waMsg = `Oi ${cfg.anfitrioes.nomes}! Aqui é ${guestName}. Acabei de reservar "${gift.nome}" na lista de presentes do Chá de Casa Nova! 🏡💛`;
        successWa.href = buildWhatsAppUrl(waMsg);
      }
      if (successPix) {
        successPix.textContent = gift.valorSugerido
          ? `Ou enviar ${formatBRL(gift.valorSugerido)} via Pix`
          : "Ou contribuir via Pix";
      }
    }

    function closeGiftModal() {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    if (reserveForm) {
      reserveForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!selectedGift || !resCfg.enabled) return;

        const guestName = (guestNameInput.value || "").trim();
        if (guestName.length < 2) {
          if (reserveError) {
            reserveError.textContent = "Por favor, escreva seu nome para reservar este presente.";
            reserveError.hidden = false;
          }
          guestNameInput.focus();
          return;
        }

        if (reserveError) reserveError.hidden = true;
        if (reserveSubmit) {
          reserveSubmit.disabled = true;
          reserveSubmit.textContent = "Reservando presente...";
        }

        try {
          const result = await submitGiftReservation(resCfg.scriptUrl, {
            giftId: selectedGift.id,
            giftName: selectedGift.nome,
            guestName,
            note: selectedGift.linkLoja || "",
          });

          if (result && Array.isArray(result.reservedIds)) {
            syncReservedFromServer(result.reservedIds);
          }

          if (result && result.ok) {
            selectedGift.reservado = true;
            renderFilterControls();
            renderGifts();
            showReservationSuccess(selectedGift, guestName);
            showToast("Presente reservado com sucesso!");
          } else if (result && result.alreadyReserved) {
            selectedGift.reservado = true;
            renderFilterControls();
            renderGifts();
            if (reserveError) {
              reserveError.textContent =
                result.error || "Ops! Alguém acabou de escolher este presente. Escolha outro item da lista!";
              reserveError.hidden = false;
            }
            if (reserveSubmit) {
              reserveSubmit.disabled = true;
              reserveSubmit.textContent = "Presente já escolhido";
            }
          } else {
            throw new Error((result && result.error) || "Não foi possível reservar agora.");
          }
        } catch (err) {
          if (reserveError) {
            reserveError.textContent = err.message || "Falha de conexão. Tente novamente ou avise pelo WhatsApp.";
            reserveError.hidden = false;
          }
          if (reserveSubmit) {
            reserveSubmit.disabled = false;
            reserveSubmit.textContent = "✓ Confirmar reserva";
          }
        }
      });
    }

    if (gridEl) {
      gridEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-gift-id]");
        if (!btn) return;
        const gift = gifts.find((g) => g.id === btn.dataset.giftId);
        if (gift && (!gift.reservado || isUnlimitedGift(gift))) openGiftModal(gift);
      });
    }

    if (modalClose) modalClose.addEventListener("click", closeGiftModal);
    if (successClose) successClose.addEventListener("click", closeGiftModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeGiftModal();
      });
    }
    const handleJumpToPix = () => {
      const gift = selectedGift;
      closeGiftModal();
      if (gift) {
        selectPixAmountProgrammatically(gift.valorSugerido || 0, gift.nome);
      }
    };
    if (modalPix) modalPix.addEventListener("click", handleJumpToPix);
    if (successPix) successPix.addEventListener("click", handleJumpToPix);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeGiftModal();
    });

    renderFilterControls();
    renderGifts();
  }

  /* --------------------------------------------------------------------------
   * ACESSO SECRETO AO PAINEL DE CADASTRO (5 TOQUES NO NOME NO RODAPÉ)
   * ------------------------------------------------------------------------ */

  function initSecretAdminTrigger() {
    const trigger = $("#secret-admin-trigger");
    if (!trigger) return;
    let taps = 0;
    let timer = null;

    trigger.addEventListener("click", () => {
      taps++;
      clearTimeout(timer);
      if (taps >= 5) {
        taps = 0;
        window.location.href = "admin.html";
        return;
      }
      timer = setTimeout(() => {
        taps = 0;
      }, 2400);
    });
  }

  /* --------------------------------------------------------------------------
   * 7. ÁLBUM DE FOTOS DO CASAL (CARREGA DE data/fotos.json + PRÉVIA + LIGHTBOX)
   * ------------------------------------------------------------------------ */

  const PHOTOS_DRAFT_KEY = "convite_admin_photos";

  async function loadAlbumPhotos() {
    const params = new URLSearchParams(window.location.search);
    const wantsPreview = params.get("preview") === "admin";

    try {
      const draftRaw = localStorage.getItem(PHOTOS_DRAFT_KEY);
      const draftActive = localStorage.getItem(DRAFT_ACTIVE_KEY) === "1";
      if (draftRaw && (wantsPreview || draftActive)) {
        const parsed = JSON.parse(draftRaw);
        if (Array.isArray(parsed) && parsed.length) {
          return { fotos: parsed, isPreview: true };
        }
      }
    } catch {
      /* ignora */
    }

    try {
      const res = await fetch("data/fotos.json?v=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          return { fotos: data, isPreview: false };
        }
      }
    } catch {
      /* fallback para config.js */
    }

    return { fotos: cfg.fotos || [], isPreview: false };
  }

  async function initAlbum() {
    const { fotos, isPreview } = await loadAlbumPhotos();
    if (isPreview) showAdminPreviewBar();

    const grid = $("#polaroid-grid");
    const lightbox = $("#lightbox");
    const lbImg = $("#lightbox-img");
    const lbTag = $("#lightbox-tag");
    const lbText = $("#lightbox-text");
    const lbClose = $("#lightbox-close");
    const lbPrev = $("#lightbox-prev");
    const lbNext = $("#lightbox-next");

    if (!grid || !fotos.length) return;

    grid.innerHTML = fotos
      .map(
        (foto, index) => `
      <figure class="polaroid-card" tabindex="0" role="button" aria-label="Ampliar foto: ${escapeHtml(foto.legenda)}" data-photo-index="${index}">
        <span class="polaroid-tape" aria-hidden="true"></span>
        <div class="polaroid-img-wrap">
          <img src="${escapeHtml(foto.src)}" alt="${escapeHtml(foto.legenda)}" style="object-position: ${escapeHtml(foto.foco || "center 25%")};" loading="lazy" />
        </div>
        <figcaption class="polaroid-caption">
          ${foto.etiqueta ? `<span class="polaroid-tag">${escapeHtml(foto.etiqueta)}</span>` : ""}
          <span class="polaroid-text">${escapeHtml(foto.legenda)}</span>
          <span class="polaroid-zoom-hint">Toque para ver maior</span>
        </figcaption>
      </figure>`
      )
      .join("");

    let currentIndex = 0;

    function showPhoto(index) {
      currentIndex = (index + fotos.length) % fotos.length;
      const foto = fotos[currentIndex];
      if (lbImg) {
        lbImg.src = foto.src;
        lbImg.alt = foto.legenda;
      }
      if (lbTag) lbTag.textContent = foto.etiqueta || "";
      if (lbText) lbText.textContent = foto.legenda || "";
    }

    function openLightbox(index) {
      if (!lightbox) return;
      showPhoto(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose && lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-photo-index]");
      if (card) openLightbox(Number(card.dataset.photoIndex));
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-photo-index]");
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.photoIndex));
        }
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => showPhoto(currentIndex - 1));
    if (lbNext) lbNext.addEventListener("click", () => showPhoto(currentIndex + 1));
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      let touchStartX = 0;
      lightbox.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );
      lightbox.addEventListener(
        "touchend",
        (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            showPhoto(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
      if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
    });
  }

  /* --------------------------------------------------------------------------
   * 8. CONFIRMAÇÃO DE PRESENÇA VIA WHATSAPP (RSVP)
   * ------------------------------------------------------------------------ */

  function initRSVP() {
    const form = $("#rsvp-form");
    const nameInput = $("#rsvp-name");
    const nameError = $("#rsvp-name-error");
    const guestsSection = $("#rsvp-guests-section");
    const countDisplay = $("#rsvp-count-display");
    const decBtn = $("#stepper-dec");
    const incBtn = $("#stepper-inc");
    const companionsGroup = $("#rsvp-companions-group");
    const companionsInput = $("#rsvp-companions");
    const msgInput = $("#rsvp-message");
    const previewEl = $("#wa-preview-text");
    const copyBtn = $("#btn-copy-rsvp");

    if (!form) return;

    let guestCount = 1;

    function getAttending() {
      const checked = $('input[name="attending"]:checked', form);
      return checked ? checked.value === "sim" : true;
    }

    function buildMessage() {
      const name = (nameInput.value || "").trim() || "[Seu nome]";
      const attending = getAttending();
      const companions = (companionsInput.value || "").trim();
      const note = (msgInput.value || "").trim();

      const lines = [`Olá ${cfg.anfitrioes.nomes}! 🏡✨`];
      if (attending) {
        lines.push(`Aqui é *${name}* e quero confirmar minha presença no ${cfg.anfitrioes.tituloEvento}!`);
        lines.push(`👥 Quantidade: *${guestCount} ${guestCount === 1 ? "pessoa" : "pessoas"}*`);
        if (guestCount > 1 && companions) {
          lines.push(`💛 Acompanhantes: ${companions}`);
        }
      } else {
        lines.push(`Aqui é *${name}*. Infelizmente não conseguirei ir ao ${cfg.anfitrioes.tituloEvento}, mas desejo toda felicidade no novo lar!`);
      }

      if (note) {
        lines.push(`💌 Recadinho: ${note}`);
      }
      return lines.join("\n");
    }

    function syncUI() {
      const attending = getAttending();
      if (guestsSection) guestsSection.hidden = !attending;
      if (countDisplay) {
        countDisplay.textContent = `${guestCount} ${guestCount === 1 ? "pessoa" : "pessoas"}`;
      }
      if (companionsGroup) companionsGroup.hidden = !(attending && guestCount > 1);
      if (previewEl) previewEl.textContent = buildMessage();
    }

    $$('input[name="attending"]', form).forEach((radio) => {
      radio.addEventListener("change", syncUI);
    });

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        guestCount = Math.max(1, guestCount - 1);
        syncUI();
      });
    }

    if (incBtn) {
      incBtn.addEventListener("click", () => {
        guestCount = Math.min(10, guestCount + 1);
        syncUI();
      });
    }

    [nameInput, companionsInput, msgInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => {
        if (input === nameInput && nameError) nameError.hidden = true;
        syncUI();
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (nameInput.value || "").trim();
      if (!name) {
        if (nameError) nameError.hidden = false;
        nameInput.focus();
        return;
      }
      const url = buildWhatsAppUrl(buildMessage());
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("Abrindo o WhatsApp com sua confirmação!");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const name = (nameInput.value || "").trim();
        if (!name) {
          if (nameError) nameError.hidden = false;
          nameInput.focus();
          return;
        }
        copyToClipboard(buildMessage(), "Mensagem de confirmação copiada!");
      });
    }

    syncUI();
  }

  /* --------------------------------------------------------------------------
   * INICIALIZAÇÃO
   * ------------------------------------------------------------------------ */

  initFontSizeControls();
  populateBindings();
  initNavigation();
  initCountdown();
  initLocationActions();
  initPixSection();
  initGifts();
  initAlbum();
  initRSVP();
  initSecretAdminTrigger();
})();
