(() => {
  const PHONE_WA = "34632417669";
  const I18N = {
    es: {
      "nav.services": "Servicios",
      "nav.compare": "Antes / Después",
      "nav.config": "Configura",
      "nav.gallery": "Galería",
      "nav.visit": "Visítanos",
      "nav.book": "Reservar",
      "hero.eyebrow": "Estudio de detailing · Poblenou",
      "hero.title1": "Acabado espejo.",
      "hero.title2": "Cuidado a mano.",
      "hero.lead": "Lavado de detalle, interior, pulido y protección en Carrer de Pallars, 268. Reserva por WhatsApp o llama al 632 41 76 69.",
      "hero.ctaConfig": "Configura tu detailing",
      "hero.ctaCall": "Llamar 632 41 76 69",
      "hero.note": "Fotos de archivo · referencias visuales, no trabajos del taller.",
      "metrics.rating": "Google",
      "metrics.reviews": "reseñas en Google",
      "metrics.daysValue": "6 días",
      "metrics.days": "L–S",
      "services.eyebrow": "Servicios",
      "services.title": "Tratamientos de detailing",
      "services.lead": "Carta real del estudio. El presupuesto se confirma por teléfono o WhatsApp según el vehículo.",
      "services.s1t": "Lavado de detalle a mano",
      "services.s1d": "Limpieza exterior cuidada, sin túnel automático.",
      "services.s2t": "Detailing exterior e interior",
      "services.s2d": "Trabajo completo de carrocería y habitáculo.",
      "services.s3t": "Limpieza profunda de tapicería y cuero",
      "services.s3d": "Asientos, paneles y superficies interiores.",
      "services.s4t": "Pulido de carrocería y faros",
      "services.s4d": "Recuperación de brillo en pintura y ópticas.",
      "services.s5t": "Protección y acabado espejo",
      "services.s5d": "Capa de protección y lectura visual de alto brillo.",
      "services.ctaT": "¿Hablamos de tu coche?",
      "services.ctaD": "Indica modelo y tratamiento. Te confirmamos disponibilidad.",
      "compare.eyebrow": "Comparativa visual",
      "compare.title": "Antes / después",
      "compare.lead": "Desliza para comparar un acabado apagado con un acabado espejo. Fotos de archivo como referencia visual.",
      "compare.before": "Antes",
      "compare.after": "Después",
      "compare.caption": "Referencia de archivo: el lado izquierdo simula un acabado estándar; el derecho, un brillo espejo. No es un trabajo fotografiado en Pallars 268.",
      "compare.beforeAlt": "Acabado estándar de referencia",
      "compare.afterAlt": "Acabado espejo de referencia",
      "config.eyebrow": "Reserva guiada",
      "config.title": "Configura tu detailing",
      "config.lead": "Elige vehículo, tratamiento, extras y día. El resumen se envía por WhatsApp. Sin precios fijos en la web.",
      "config.vehicle": "Tipo de vehículo",
      "config.v1": "Compacto",
      "config.v2": "Berlina",
      "config.v3": "SUV / 4x4",
      "config.v4": "Deportivo / Furgoneta",
      "config.treatment": "Tratamiento",
      "config.t1": "Lavado de detalle",
      "config.t2": "Interior y tapicería",
      "config.t3": "Pulido de faros y carrocería",
      "config.t4": "Detailing completo",
      "config.extras": "Extras",
      "config.e1": "Llantas",
      "config.e2": "Cuero",
      "config.e3": "Olores",
      "config.e4": "Efecto hidrofóbico",
      "config.day": "Día preferido",
      "config.sunday": "Domingo cerrado.",
      "config.summary": "Tu selección",
      "config.priceNote": "El importe se confirma al contactar. Esta demo no publica tarifas.",
      "config.wa": "Reservar por WhatsApp",
      "config.call": "Llamar 632 41 76 69",
      "day.mon": "Lunes",
      "day.tue": "Martes",
      "day.wed": "Miércoles",
      "day.thu": "Jueves",
      "day.fri": "Viernes",
      "day.sat": "Sábado",
      "gallery.eyebrow": "Archivo visual",
      "gallery.title": "Galería",
      "gallery.lead": "Fotografías de archivo con licencia libre. Sirven como referencia de acabados, no como portfolio del taller.",
      "gallery.all": "Todos",
      "gallery.ext": "Exterior",
      "gallery.int": "Interior",
      "gallery.pol": "Pulido",
      "gallery.det": "Detalles",
      "gallery.c1": "Lavado a mano",
      "gallery.c2": "Espuma y aclarado",
      "gallery.c3": "Habitáculo",
      "gallery.c4": "Pintura con brillo",
      "gallery.c5": "Óptica",
      "gallery.c6": "Agua sobre carrocería",
      "process.eyebrow": "Cómo funciona",
      "process.title": "Tres pasos",
      "process.s1t": "Escríbenos",
      "process.s1d": "WhatsApp o llamada al 632 41 76 69. Indica vehículo y tratamiento.",
      "process.s2t": "Confirmamos hueco",
      "process.s2d": "Horario de lunes a sábado. Domingo cerrado.",
      "process.s3t": "Entrega en Poblenou",
      "process.s3d": "Carrer de Pallars, 268. Pago con tarjeta, débito o NFC.",
      "faq.title": "Preguntas frecuentes",
      "faq.q1": "¿Dónde estáis?",
      "faq.a1": "Carrer de Pallars, 268 · Poblenou, Sant Martí, 08005 Barcelona.",
      "faq.q2": "¿Cuál es el horario?",
      "faq.a2": "Lunes, viernes y sábado 09:00–19:30. Martes, miércoles y jueves 08:00–19:30. Domingo cerrado.",
      "faq.q3": "¿Qué servicios ofrecéis?",
      "faq.a3": "Lavado de detalle a mano, detailing exterior e interior, limpieza profunda de tapicería y cuero, pulido de carrocería y faros, protección y acabado espejo.",
      "faq.q4": "¿Cómo se puede pagar?",
      "faq.a4": "Tarjeta de crédito, débito y pago móvil NFC.",
      "faq.q5": "¿Cómo reservo?",
      "faq.a5": "Por WhatsApp o llamada al 632 41 76 69. Esta web no muestra precios cerrados.",
      "visit.eyebrow": "Poblenou",
      "visit.title": "Visítanos",
      "visit.reviews": "203 reseñas en Google",
      "visit.h1": "Lunes, viernes y sábado",
      "visit.h2": "Martes, miércoles y jueves",
      "visit.h3": "Domingo",
      "visit.closed": "Cerrado",
      "visit.credit": "Tarjeta de crédito",
      "visit.debit": "Débito",
      "footer.note": "Demo estática. Fotos de archivo con licencia libre. Datos de contacto y horario verificados.",
      "mobile.call": "Llamar 632 41 76 69",
      statusOpen: "Abierto ahora · Cierra a las 19:30",
      statusClosedToday: "Cerrado · Abre hoy a las",
      statusClosedNext: "Cerrado · Abre",
      statusSunday: "Cerrado · Abre el lunes a las 09:00",
      none: "Ninguno",
      waHello: "Hola, quiero reservar en Car Detailing Barcelona.",
      waVehicle: "Vehículo",
      waTreatment: "Tratamiento",
      waExtras: "Extras",
      waDay: "Día preferido",
      days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
    },
    ca: {
      "nav.services": "Serveis",
      "nav.compare": "Abans / Després",
      "nav.config": "Configura",
      "nav.gallery": "Galeria",
      "nav.visit": "Visita'ns",
      "nav.book": "Reservar",
      "hero.eyebrow": "Estudi de detailing · Poblenou",
      "hero.title1": "Acabat mirall.",
      "hero.title2": "Cura a mà.",
      "hero.lead": "Rentat de detall, interior, polit i protecció al Carrer de Pallars, 268. Reserva per WhatsApp o truca al 632 41 76 69.",
      "hero.ctaConfig": "Configura el teu detailing",
      "hero.ctaCall": "Trucar 632 41 76 69",
      "hero.note": "Fotos d'arxiu · referències visuals, no treballs del taller.",
      "metrics.rating": "Google",
      "metrics.reviews": "ressenyes a Google",
      "metrics.daysValue": "6 dies",
      "metrics.days": "Dl–Ds",
      "services.eyebrow": "Serveis",
      "services.title": "Tractaments de detailing",
      "services.lead": "Carta real de l'estudi. El pressupost es confirma per telèfon o WhatsApp segons el vehicle.",
      "services.s1t": "Rentat de detall a mà",
      "services.s1d": "Neteja exterior acurada, sense túnel automàtic.",
      "services.s2t": "Detailing exterior i interior",
      "services.s2d": "Treball complet de carrosseria i habitacle.",
      "services.s3t": "Neteja profunda de tapisseria i cuir",
      "services.s3d": "Seients, panells i superfícies interiors.",
      "services.s4t": "Polit de carrosseria i fars",
      "services.s4d": "Recuperació de brillantor en pintura i òptiques.",
      "services.s5t": "Protecció i acabat mirall",
      "services.s5d": "Capa de protecció i lectura visual d'alta brillantor.",
      "services.ctaT": "Parlem del teu cotxe?",
      "services.ctaD": "Indica model i tractament. Et confirmem disponibilitat.",
      "compare.eyebrow": "Comparativa visual",
      "compare.title": "Abans / després",
      "compare.lead": "Llisca per comparar un acabat apagat amb un acabat mirall. Fotos d'arxiu com a referència visual.",
      "compare.before": "Abans",
      "compare.after": "Després",
      "compare.caption": "Referència d'arxiu: el costat esquerre simula un acabat estàndard; el dret, una brillantor mirall. No és un treball fotografiat a Pallars 268.",
      "compare.beforeAlt": "Acabat estàndard de referència",
      "compare.afterAlt": "Acabat mirall de referència",
      "config.eyebrow": "Reserva guiada",
      "config.title": "Configura el teu detailing",
      "config.lead": "Tria vehicle, tractament, extres i dia. El resum s'envia per WhatsApp. Sense preus fixos al web.",
      "config.vehicle": "Tipus de vehicle",
      "config.v1": "Compacte",
      "config.v2": "Berlina",
      "config.v3": "SUV / 4x4",
      "config.v4": "Esportiu / Furgoneta",
      "config.treatment": "Tractament",
      "config.t1": "Rentat de detall",
      "config.t2": "Interior i tapisseria",
      "config.t3": "Polit de fars i carrosseria",
      "config.t4": "Detailing complet",
      "config.extras": "Extres",
      "config.e1": "Llantes",
      "config.e2": "Cuir",
      "config.e3": "Olors",
      "config.e4": "Efecte hidrofòbic",
      "config.day": "Dia preferit",
      "config.sunday": "Diumenge tancat.",
      "config.summary": "La teva selecció",
      "config.priceNote": "L'import es confirma en contactar. Aquesta demo no publica tarifes.",
      "config.wa": "Reservar per WhatsApp",
      "config.call": "Trucar 632 41 76 69",
      "day.mon": "Dilluns",
      "day.tue": "Dimarts",
      "day.wed": "Dimecres",
      "day.thu": "Dijous",
      "day.fri": "Divendres",
      "day.sat": "Dissabte",
      "gallery.eyebrow": "Arxiu visual",
      "gallery.title": "Galeria",
      "gallery.lead": "Fotografies d'arxiu amb llicència lliure. Serveixen com a referència d'acabats, no com a portfolio del taller.",
      "gallery.all": "Tots",
      "gallery.ext": "Exterior",
      "gallery.int": "Interior",
      "gallery.pol": "Polit",
      "gallery.det": "Detalls",
      "gallery.c1": "Rentat a mà",
      "gallery.c2": "Escuma i esbandida",
      "gallery.c3": "Habitacle",
      "gallery.c4": "Pintura amb brillantor",
      "gallery.c5": "Òptica",
      "gallery.c6": "Aigua sobre carrosseria",
      "process.eyebrow": "Com funciona",
      "process.title": "Tres passos",
      "process.s1t": "Escriu-nos",
      "process.s1d": "WhatsApp o trucada al 632 41 76 69. Indica vehicle i tractament.",
      "process.s2t": "Confirmem forat",
      "process.s2d": "Horari de dilluns a dissabte. Diumenge tancat.",
      "process.s3t": "Lliurament a Poblenou",
      "process.s3d": "Carrer de Pallars, 268. Pagament amb targeta, dèbit o NFC.",
      "faq.title": "Preguntes freqüents",
      "faq.q1": "On sou?",
      "faq.a1": "Carrer de Pallars, 268 · Poblenou, Sant Martí, 08005 Barcelona.",
      "faq.q2": "Quin és l'horari?",
      "faq.a2": "Dilluns, divendres i dissabte 09:00–19:30. Dimarts, dimecres i dijous 08:00–19:30. Diumenge tancat.",
      "faq.q3": "Quins serveis oferiu?",
      "faq.a3": "Rentat de detall a mà, detailing exterior i interior, neteja profunda de tapisseria i cuir, polit de carrosseria i fars, protecció i acabat mirall.",
      "faq.q4": "Com es pot pagar?",
      "faq.a4": "Targeta de crèdit, dèbit i pagament mòbil NFC.",
      "faq.q5": "Com reservo?",
      "faq.a5": "Per WhatsApp o trucada al 632 41 76 69. Aquest web no mostra preus tancats.",
      "visit.eyebrow": "Poblenou",
      "visit.title": "Visita'ns",
      "visit.reviews": "203 ressenyes a Google",
      "visit.h1": "Dilluns, divendres i dissabte",
      "visit.h2": "Dimarts, dimecres i dijous",
      "visit.h3": "Diumenge",
      "visit.closed": "Tancat",
      "visit.credit": "Targeta de crèdit",
      "visit.debit": "Dèbit",
      "footer.note": "Demo estàtica. Fotos d'arxiu amb llicència lliure. Dades de contacte i horari verificats.",
      "mobile.call": "Trucar 632 41 76 69",
      statusOpen: "Obert ara · Tanca a les 19:30",
      statusClosedToday: "Tancat · Obre avui a les",
      statusClosedNext: "Tancat · Obre",
      statusSunday: "Tancat · Obre dilluns a les 09:00",
      none: "Cap",
      waHello: "Hola, vull reservar a Car Detailing Barcelona.",
      waVehicle: "Vehicle",
      waTreatment: "Tractament",
      waExtras: "Extres",
      waDay: "Dia preferit",
      days: ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"]
    }
  };

  const HOURS = {
    0: null,
    1: { open: 9 * 60, close: 19 * 60 + 30, openLabel: "09:00" },
    2: { open: 8 * 60, close: 19 * 60 + 30, openLabel: "08:00" },
    3: { open: 8 * 60, close: 19 * 60 + 30, openLabel: "08:00" },
    4: { open: 8 * 60, close: 19 * 60 + 30, openLabel: "08:00" },
    5: { open: 9 * 60, close: 19 * 60 + 30, openLabel: "09:00" },
    6: { open: 9 * 60, close: 19 * 60 + 30, openLabel: "09:00" }
  };

  let lang = "es";
  const state = {
    vehicle: "compacto",
    treatment: "lavado",
    extras: [],
    day: "lunes"
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function t(key) {
    return I18N[lang][key] ?? I18N.es[key] ?? key;
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    $$("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (I18N[lang][key]) el.setAttribute("alt", I18N[lang][key]);
    });
    $$(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateStatus();
    updateSummary();
    highlightToday();
  }

  function madridNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      day: weekdayMap[map.weekday],
      minutes: Number(map.hour) * 60 + Number(map.minute)
    };
  }

  function nextOpen(fromDay) {
    for (let i = 1; i <= 7; i += 1) {
      const d = (fromDay + i) % 7;
      if (HOURS[d]) return { day: d, label: HOURS[d].openLabel };
    }
    return { day: 1, label: "09:00" };
  }

  function updateStatus() {
    const pills = [$("#statusPill"), $("#heroStatusPill")].filter(Boolean);
    const texts = [$("#statusText"), $("#heroStatusText")].filter(Boolean);
    const { day, minutes } = madridNow();
    const today = HOURS[day];
    let label = "";
    let open = false;
    if (today && minutes >= today.open && minutes < today.close) {
      open = true;
      label = t("statusOpen");
    } else if (today && minutes < today.open) {
      label = `${t("statusClosedToday")} ${today.openLabel}`;
    } else if (day === 0) {
      label = t("statusSunday");
    } else {
      const nxt = nextOpen(day);
      label = nxt.day === 1 && (day === 6 || day === 0)
        ? t("statusSunday")
        : `${t("statusClosedNext")} ${t("days")[nxt.day]} ${nxt.label}`;
    }
    pills.forEach((pill) => {
      pill.classList.toggle("is-open", open);
      pill.classList.toggle("is-closed", !open);
    });
    texts.forEach((text) => {
      text.textContent = label;
    });
  }

  function highlightToday() {
    const { day } = madridNow();
    $$("#hoursList li").forEach((li) => {
      const days = li.dataset.days.split(",").map(Number);
      li.classList.toggle("is-today", days.includes(day));
    });
  }

  function selectedLabel(group, value) {
    const btn = $(`[data-group="${group}"] [data-value="${value}"]`);
    return btn ? btn.textContent.trim() : value;
  }

  function updateSummary() {
    $("#sumVehicle").textContent = selectedLabel("vehicle", state.vehicle);
    $("#sumTreatment").textContent = selectedLabel("treatment", state.treatment);
    $("#sumDay").textContent = selectedLabel("day", state.day);
    const extraLabels = state.extras.map((v) => selectedLabel("extras", v));
    $("#sumExtras").textContent = extraLabels.length ? extraLabels.join(", ") : t("none");
    const msg = [
      t("waHello"),
      `${t("waVehicle")}: ${selectedLabel("vehicle", state.vehicle)}`,
      `${t("waTreatment")}: ${selectedLabel("treatment", state.treatment)}`,
      `${t("waExtras")}: ${extraLabels.length ? extraLabels.join(", ") : t("none")}`,
      `${t("waDay")}: ${selectedLabel("day", state.day)}`
    ].join("\n");
    $("#waReserve").href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(msg)}`;
  }

  function bindChoices() {
    $$("[data-group]").forEach((group) => {
      const name = group.dataset.group;
      group.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        if (name === "extras") {
          btn.classList.toggle("is-on");
          const val = btn.dataset.value;
          if (btn.classList.contains("is-on")) {
            if (!state.extras.includes(val)) state.extras.push(val);
          } else {
            state.extras = state.extras.filter((x) => x !== val);
          }
        } else {
          $$("button", group).forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");
          state[name] = btn.dataset.value;
        }
        updateSummary();
      });
    });
  }

  function bindCompare() {
    const frame = $(".compare-frame");
    const wrap = $("#compareBeforeWrap");
    const handle = $("#compareHandle");
    const beforeImg = $(".compare-before");
    let dragging = false;

    const setSplit = (pct) => {
      const value = Math.max(2, Math.min(98, pct));
      wrap.style.width = `${value}%`;
      handle.style.left = `${value}%`;
      handle.setAttribute("aria-valuenow", String(Math.round(value)));
      beforeImg.style.width = `${frame.clientWidth}px`;
    };

    const fromEvent = (e) => {
      const rect = frame.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      setSplit((x / rect.width) * 100);
    };

    const start = (e) => {
      dragging = true;
      fromEvent(e);
    };
    const move = (e) => {
      if (!dragging) return;
      e.preventDefault();
      fromEvent(e);
    };
    const end = () => {
      dragging = false;
    };

    frame.addEventListener("pointerdown", start);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    handle.addEventListener("keydown", (e) => {
      const now = Number(handle.getAttribute("aria-valuenow"));
      if (e.key === "ArrowLeft") setSplit(now - 3);
      if (e.key === "ArrowRight") setSplit(now + 3);
    });
    window.addEventListener("resize", () => setSplit(Number(handle.getAttribute("aria-valuenow"))));
    setSplit(50);
  }

  function bindGallery() {
    const items = $$(".gallery-item");
    const lightbox = $("#lightbox");
    const img = $("#lbImg");
    const cap = $("#lbCap");
    let index = 0;
    let visible = items;

    const captionOf = (item) => (lang === "ca" ? item.dataset.captionCa : item.dataset.captionEs);

    const openAt = (i) => {
      visible = items.filter((el) => !el.classList.contains("is-hidden"));
      index = (i + visible.length) % visible.length;
      const item = visible[index];
      img.src = item.dataset.src;
      img.alt = captionOf(item);
      cap.textContent = captionOf(item);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const close = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    $$(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const f = btn.dataset.filter;
        items.forEach((item) => {
          item.classList.toggle("is-hidden", f !== "all" && item.dataset.cat !== f);
        });
      });
    });

    items.forEach((item) => {
      item.addEventListener("click", () => {
        visible = items.filter((el) => !el.classList.contains("is-hidden"));
        openAt(visible.indexOf(item));
      });
    });

    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", () => openAt(index - 1));
    $("#lbNext").addEventListener("click", () => openAt(index + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openAt(index - 1);
      if (e.key === "ArrowRight") openAt(index + 1);
    });

    let touchX = 0;
    lightbox.addEventListener("touchstart", (e) => {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) openAt(index + (dx < 0 ? 1 : -1));
    });
  }

  function bindNav() {
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const links = $("#navLinks");
    const progress = $("#scrollProgress");
    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  function bindReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      applyI18n();
    });
  });

  bindNav();
  bindChoices();
  bindCompare();
  bindGallery();
  bindReveal();
  applyI18n();
  setInterval(updateStatus, 30000);
})();
