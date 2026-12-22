/* =====================================================================
   FROZENCOR · FUNCIONAMIENTO DE LA PÁGINA
   No hace falta tocar este archivo para cambiar datos o productos:
   eso está en config.js y productos.js.
   ===================================================================== */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const DIAS_CORTOS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const catPorId = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));
  const prodPorId = Object.fromEntries(PRODUCTOS.map((p) => [p.id, p]));
  const foto = (p) => `img/prod/${p.img}.jpg`;
  const plata = (n) => "$" + Number(n).toLocaleString("es-AR");
  const fecha = (d) => `${d.getDate()}/${d.getMonth() + 1}`;
  const linkWA = (texto) => `https://wa.me/${NEGOCIO.whatsapp}${texto ? "?text=" + encodeURIComponent(texto) : ""}`;
  const linkIG = () => `https://www.instagram.com/${NEGOCIO.instagram}/`;

  function guardar(clave, valor) { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ } }
  function leer(clave, porDefecto) { try { const v = JSON.parse(localStorage.getItem(clave)); return v ?? porDefecto; } catch (e) { return porDefecto; } }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("ver");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("ver"), 2200);
  }

  function abrirWA(url) {
    let w = null;
    try { w = window.open(url, "_blank"); if (w) w.opener = null; } catch (e) { w = null; }
    if (w) return;
    // si el navegador bloquea la ventana, mostramos un botón para tocar
    let barra = document.getElementById("wa-barra");
    if (!barra) {
      barra = document.createElement("div");
      barra.id = "wa-barra";
      barra.className = "wa-barra";
      barra.innerHTML = '<span>Tu mensaje está listo.</span><a class="btn btn-whatsapp btn-chico" target="_blank" rel="noopener">Abrir WhatsApp</a><button type="button" class="cerrar" aria-label="Cerrar">×</button>';
      document.body.appendChild(barra);
      barra.querySelector(".cerrar").addEventListener("click", () => barra.remove());
      barra.querySelector("a").addEventListener("click", () => setTimeout(() => barra.remove(), 300));
    }
    barra.querySelector("a").href = url;
  }

  /* ===================================================================
     1. INTRO: los productos caen hasta llenar la pantalla
     =================================================================== */
  function intro(alTerminar) {
    const capa = $("#intro");
    const lluvia = $("#intro-lluvia");
    let terminado = false;

    function salir() {
      if (terminado) return;
      terminado = true;
      capa.classList.add("saliendo");
      document.body.classList.remove("intro-activa");
      alTerminar();
      setTimeout(() => capa.remove(), 950);
    }
    $("#intro-saltar").addEventListener("click", salir);

    // Sin intro si: el visitante pidió menos movimiento, ya la vio en esta visita,
    // o entró con un link directo a una sección (ej. tusitio.com.ar/#comercios).
    let yaVista = false;
    try { yaVista = sessionStorage.getItem("fc-intro") === "1"; sessionStorage.setItem("fc-intro", "1"); } catch (e) { /* sin almacenamiento */ }
    if (sinMovimiento || yaVista || location.hash.length > 1) {
      capa.remove(); document.body.classList.remove("intro-activa"); alTerminar();
      if (location.hash.length > 1) { const destino = document.getElementById(location.hash.slice(1)); if (destino) setTimeout(() => destino.scrollIntoView(), 50); }
      return;
    }

    const W = window.innerWidth, H = window.innerHeight;
    const D = Math.round(Math.max(70, Math.min(135, Math.min(W, H) / 6.5)));
    const cols = Math.max(4, Math.floor(W / (D * 0.82)));
    const colW = W / cols;
    const alturas = new Array(cols).fill(0);
    const paso = D * 0.8;
    const imagenes = [...new Set(PRODUCTOS.map((p) => p.img))];
    const cayendo = [];
    let creados = 0;
    let inicio = performance.now();
    let ultimo = inicio;
    const totalEstimado = cols * Math.ceil(H / paso + 1);
    const ritmo = 2300 / totalEstimado; // ms entre cada producto

    function nuevo(ahora) {
      // elige la columna más baja entre 3 al azar, así se llena parejo pero natural
      let c = Math.floor(Math.random() * cols);
      for (let k = 0; k < 2; k++) {
        const o = Math.floor(Math.random() * cols);
        if (alturas[o] < alturas[c]) c = o;
      }
      const el = document.createElement("div");
      el.className = "cae";
      const tam = D * (0.92 + Math.random() * 0.16);
      el.style.width = el.style.height = tam + "px";
      const img = document.createElement("img");
      img.src = `img/intro/${imagenes[creados % imagenes.length]}.jpg`;
      img.alt = "";
      img.decoding = "async";
      el.appendChild(img);
      lluvia.appendChild(el);
      const x = c * colW + colW / 2 - tam / 2 + (Math.random() - 0.5) * colW * 0.35;
      const yFinal = H - alturas[c] - tam + (Math.random() - 0.5) * 8;
      alturas[c] += paso * (0.92 + Math.random() * 0.16);
      cayendo.push({
        el, x, y0: -tam - Math.random() * 120, y1: yFinal,
        r0: (Math.random() - 0.5) * 120, r1: (Math.random() - 0.5) * 30,
        t0: ahora, dur: 520 + Math.random() * 260,
      });
      creados++;
    }

    function rebote(t) { // caída con un pequeño rebote al final
      const n1 = 7.5625, d1 = 2.75;
      if (t < 1 / d1) return n1 * t * t;
      if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
      if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }

    let lleno = false;
    function cuadro(ahora) {
      if (terminado) return;
      if (!lleno) {
        while (ultimo + ritmo <= ahora) { nuevo(ahora); ultimo += ritmo; }
        if (Math.min(...alturas) >= H + D * 0.2) {
          lleno = true;
          setTimeout(() => $("#intro-logo").classList.add("visible"), 350);
          setTimeout(salir, 1300);
        }
        if (ahora - inicio > 6000) { lleno = true; setTimeout(salir, 600); } // por las dudas
      }
      for (let i = cayendo.length - 1; i >= 0; i--) {
        const c = cayendo[i];
        const t = Math.min(1, (ahora - c.t0) / c.dur);
        const e = rebote(t);
        const y = c.y0 + (c.y1 - c.y0) * e;
        const r = c.r0 + (c.r1 - c.r0) * t;
        c.el.style.transform = `translate3d(${c.x}px, ${y}px, 0) rotate(${r}deg)`;
        if (t >= 1) cayendo.splice(i, 1);
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame((t) => { inicio = ultimo = t; cuadro(t); });
  }

  /* ===================================================================
     2. CARRUSEL 3D DE PRODUCTOS FLOTANDO
     =================================================================== */
  function carrusel() {
    const escena = $("#escena");
    const anillo = $("#anillo");
    const items = PRODUCTOS.filter((p) => p.destacado);
    const N = items.length;
    const paso = 360 / N;
    let R = 500;
    let angulo = 0, vel = 0, objetivo = null;
    let arrastrando = false, xPrev = 0, movido = 0, ultimoToque = 0;
    let visible = true;
    let actual = -1;

    const tarjetas = items.map((p, i) => {
      const t = document.createElement("div");
      t.className = "tarjeta3d";
      t.dataset.id = p.id;
      t.innerHTML = `<div class="flota" style="animation-delay:${(-i * 0.55).toFixed(2)}s">
          <div class="tarjeta3d-in">
            <img src="${foto(p)}" alt="${catPorId[p.categoria].nombre}: ${p.nombre}" draggable="false" loading="eager">
            <div class="t3-txt"><span class="t3-cat">${catPorId[p.categoria].nombre}</span><span class="t3-nom">${p.nombre}</span></div>
          </div></div>`;
      anillo.appendChild(t);
      return t;
    });

    function medir() {
      const ancho = parseFloat(getComputedStyle(escena).getPropertyValue("--tarjeta")) || 200;
      R = (ancho * 1.12) / (2 * Math.tan(Math.PI / N));
      tarjetas.forEach((t, i) => { t.style.transform = `rotateY(${i * paso}deg) translateZ(${R}px)`; });
    }
    medir();
    window.addEventListener("resize", medir);

    function frente() { return ((Math.round(-angulo / paso) % N) + N) % N; }

    function actualizarEtiqueta() {
      const i = frente();
      if (i === actual) return;
      actual = i;
      const p = items[i];
      $("#car-cat").textContent = catPorId[p.categoria].nombre;
      $("#car-nombre").textContent = p.nombre;
    }

    function cuadro() {
      if (visible) {
        const quieto = performance.now() - ultimoToque > 2500;
        if (objetivo !== null) {
          angulo += (objetivo - angulo) * 0.12;
          if (Math.abs(objetivo - angulo) < 0.05) { angulo = objetivo; objetivo = null; }
        } else if (!arrastrando) {
          angulo += vel;
          vel *= 0.94;
          if (quieto && Math.abs(vel) < 0.05 && !sinMovimiento) angulo -= 0.12; // giro automático lento
        }
        anillo.style.transform = `translateZ(${-R}px) rotateX(-6deg) rotateY(${angulo}deg)`;
        for (let i = 0; i < N; i++) {
          let rel = ((i * paso + angulo) % 360 + 540) % 360 - 180; // -180..180, 0 = de frente
          const f = (Math.cos((rel * Math.PI) / 180) + 1) / 2;
          tarjetas[i].firstChild.firstElementChild.style.filter = `brightness(${(0.35 + 0.65 * f).toFixed(2)}) saturate(${(0.6 + 0.4 * f).toFixed(2)})`;
        }
        actualizarEtiqueta();
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);

    new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(escena);

    escena.addEventListener("pointerdown", (e) => {
      arrastrando = true; movido = 0; xPrev = e.clientX; vel = 0; objetivo = null;
      ultimoToque = performance.now();
      escena.classList.add("arrastrando");
    });
    window.addEventListener("pointermove", (e) => {
      if (!arrastrando) return;
      const dx = e.clientX - xPrev;
      xPrev = e.clientX;
      movido += Math.abs(dx);
      angulo += dx * 0.22;
      vel = dx * 0.22;
      ultimoToque = performance.now();
    });
    function soltar(e) {
      if (!arrastrando) return;
      arrastrando = false;
      escena.classList.remove("arrastrando");
      ultimoToque = performance.now();
      if (movido < 6 && e && e.type === "pointerup") {
        const t = e.target.closest && e.target.closest(".tarjeta3d");
        if (t) abrirProducto(t.dataset.id);
      }
    }
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);

    function ir(dir) {
      ultimoToque = performance.now();
      vel = 0;
      const base = objetivo !== null ? objetivo : Math.round(angulo / paso) * paso;
      objetivo = base - dir * paso;
    }
    $("#car-sig").addEventListener("click", () => ir(1));
    $("#car-ant").addEventListener("click", () => ir(-1));
    $("#car-ver").addEventListener("click", () => abrirProducto(items[frente()].id));
    escena.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") ir(1);
      if (e.key === "ArrowLeft") ir(-1);
    });
    escena.tabIndex = 0;
  }

  /* ===================================================================
     3. CATÁLOGO (sin precios)
     =================================================================== */
  const filtro = { cat: "todos", q: "", integral: false };
  const normal = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function armarTabs() {
    const tabs = $("#tabs");
    const opciones = [{ id: "todos", nombre: "Todos", icono: "✨" }, ...CATEGORIAS];
    tabs.innerHTML = opciones.map((c) =>
      `<button class="tab" role="tab" type="button" data-cat="${c.id}" aria-selected="${c.id === filtro.cat}">${c.icono} ${c.nombre}</button>`
    ).join("");
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab");
      if (!b) return;
      filtro.cat = b.dataset.cat;
      $$(".tab", tabs).forEach((t) => t.setAttribute("aria-selected", t === b));
      pintarCatalogo();
    });
    $("#buscar").addEventListener("input", (e) => { filtro.q = normal(e.target.value.trim()); pintarCatalogo(); });
    $("#solo-integral").addEventListener("change", (e) => { filtro.integral = e.target.checked; pintarCatalogo(); });
  }

  function pieProducto(p) {
    const n = pedido[p.id] || 0;
    if (!n) return `<button class="agregar" type="button" data-accion="sumar" data-id="${p.id}">+ Agregar</button>`;
    return `<div class="contador"><button type="button" data-accion="restar" data-id="${p.id}" aria-label="Quitar uno">−</button><span>${n}</span><button type="button" data-accion="sumar" data-id="${p.id}" aria-label="Sumar uno">+</button></div>`;
  }

  function tarjetaProducto(p, i) {
    return `<article class="producto" style="animation-delay:${Math.min(i, 12) * 40}ms">
      <button class="producto-foto" type="button" data-ver="${p.id}" aria-label="Ver ${p.nombre}">
        <img src="${foto(p)}" alt="${catPorId[p.categoria].nombre} ${p.nombre}" loading="lazy" width="640" height="640">
        <span class="etiquetas">${p.integral ? '<span class="etiqueta integral">Integral</span>' : ""}${p.destacado ? '<span class="etiqueta">★ Favorito</span>' : ""}</span>
      </button>
      <div class="producto-cuerpo">
        <h4>${p.nombre}</h4>
        <p>${p.desc}</p>
        <div class="producto-pie"><span class="unidad-chip">${p.unidad}</span><span class="pie" data-pie="${p.id}">${pieProducto(p)}</span></div>
      </div>
    </article>`;
  }

  function pintarCatalogo() {
    const lista = PRODUCTOS.filter((p) =>
      (filtro.cat === "todos" || p.categoria === filtro.cat) &&
      (!filtro.integral || p.integral) &&
      (!filtro.q || normal(p.nombre + " " + p.desc + " " + catPorId[p.categoria].nombre).includes(filtro.q))
    );
    if (!lista.length) {
      $("#catalogo").innerHTML = `<p class="sin-resultados">No encontramos ese sabor. Probá con otra palabra o <a href="${linkWA("Hola! ¿Tienen " + $("#buscar").value + "?")}" target="_blank" rel="noopener">preguntanos por WhatsApp</a>.</p>`;
      return;
    }
    let i = 0;
    $("#catalogo").innerHTML = CATEGORIAS.map((c) => {
      const deCat = lista.filter((p) => p.categoria === c.id);
      if (!deCat.length) return "";
      return `<div class="grupo" id="cat-${c.id}">
        <div class="grupo-cab"><span class="grupo-ico">${c.icono}</span><div><h3>${c.nombre}</h3><p>${c.texto}</p></div></div>
        <div class="grilla">${deCat.map((p) => tarjetaProducto(p, i++)).join("")}</div>
      </div>`;
    }).join("");
    activarInclinacion();
  }

  // leve inclinación 3D de las tarjetas al pasar el mouse
  function activarInclinacion() {
    if (sinMovimiento || !window.matchMedia("(hover: hover)").matches) return;
    $$(".producto").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  document.addEventListener("click", (e) => {
    const accion = e.target.closest("[data-accion]");
    if (accion) {
      const id = accion.dataset.id;
      if (accion.dataset.accion === "sumar") cambiar(id, 1);
      if (accion.dataset.accion === "restar") cambiar(id, -1);
      return;
    }
    const ver = e.target.closest("[data-ver]");
    if (ver) abrirProducto(ver.dataset.ver);
  });

  /* ===================================================================
     4. DETALLE DE PRODUCTO
     =================================================================== */
  let prodAbierto = null;
  function abrirProducto(id) {
    const p = prodPorId[id];
    if (!p) return;
    prodAbierto = p;
    $("#prod-img").src = foto(p);
    $("#prod-img").alt = p.nombre;
    $("#prod-cat").textContent = catPorId[p.categoria].nombre + (p.integral ? " · Integral" : "");
    $("#prod-nombre").textContent = p.nombre;
    $("#prod-desc").textContent = p.desc;
    $("#prod-unidad").textContent = "Se vende " + (p.unidad.startsWith("por") ? p.unidad : "en " + p.unidad) + ".";
    abrirModal($("#modal-prod"));
  }
  $("#cerrar-prod").addEventListener("click", () => $("#modal-prod").close());
  $("#prod-agregar").addEventListener("click", () => { if (prodAbierto) cambiar(prodAbierto.id, 1); $("#modal-prod").close(); });

  function abrirModal(d) {
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  // cerrar ventanas tocando afuera
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  /* ===================================================================
     5. MI PEDIDO (carrito) → WhatsApp
     =================================================================== */
  const pedido = leer("fc-pedido", {});
  Object.keys(pedido).forEach((id) => { if (!prodPorId[id]) delete pedido[id]; });

  function nombreLargo(p) {
    const pre = { pizzas: "Pizza ", empanadas: "Empanada ", tartas: "Tarta " }[p.categoria] || "";
    return pre + p.nombre;
  }
  function cantidadTexto(p, n) {
    if (p.categoria === "rebozados") return `${n} bolsa${n > 1 ? "s" : ""} 0,5 kg`;
    if (p.categoria === "empanadas") return `${n} paq. x6`;
    if (p.categoria === "packs") return `${n} pack${n > 1 ? "s" : ""}`;
    return `${n} u.`;
  }

  function cambiar(id, d) {
    const antes = pedido[id] || 0;
    const n = Math.max(0, antes + d);
    if (n) pedido[id] = n; else delete pedido[id];
    guardar("fc-pedido", pedido);
    $$(`[data-pie="${id}"]`).forEach((el) => { el.innerHTML = pieProducto(prodPorId[id]); });
    pintarCarrito();
    if (d > 0 && antes === 0) {
      toast(`Agregaste ${nombreLargo(prodPorId[id])} ✓`);
      const b = $("#abrir-carrito");
      b.classList.remove("salto"); void b.offsetWidth; b.classList.add("salto");
    }
  }

  function tipoElegido() { return TIPOS_CLIENTE.find((t) => t.id === $("#sel-tipo").value) || null; }
  function equivalentes() {
    return Object.keys(pedido).reduce((a, id) => a + pedido[id], 0);
  }
  const plural = (n) => `${n} producto${n > 1 ? "s" : ""}`;
  function pintarMinimo() {
    const t = tipoElegido();
    const caja = $("#minimo");
    const boton = $("#carrito-form button[type=submit]");
    if (!t) { caja.className = "minimo"; caja.innerHTML = ""; boton.disabled = false; return; }
    const tiene = equivalentes();
    const ok = tiene >= t.minimo;
    const pct = Math.min(100, Math.round((tiene / t.minimo) * 100));
    caja.className = "minimo " + (ok ? "ok" : "falta");
    caja.innerHTML = ok
      ? `<span>✓ Llegaste a la compra mínima (${plural(t.minimo)}).</span>`
      : `<span>Compra mínima: ${plural(t.minimo)}. Te falta${t.minimo - tiene > 1 ? "n" : ""} ${plural(t.minimo - tiene)}. Cada paquete de 6 empanadas, pizza, tarta o bolsa de rebozados cuenta 1.</span><span class="barra"><i style="width:${pct}%"></i></span>`;
    boton.disabled = !ok;
  }

  function zonaElegida() { return ENVIOS.zonas.find((z) => z.id === $("#sel-zona").value) || ENVIOS.zonas[0]; }
  function textoEnvio(z) { return z.precio === 0 ? "Gratis" : z.precio == null ? "A coordinar" : plata(z.precio); }

  function pintarCarrito() {
    const ids = Object.keys(pedido);
    const total = ids.reduce((a, id) => a + pedido[id], 0);
    const cant = $("#carrito-cant");
    cant.textContent = total;
    cant.classList.toggle("hay", total > 0);
    $("#carrito-vacio").hidden = ids.length > 0;
    $("#carrito-form").hidden = ids.length === 0;
    $("#carrito-items").innerHTML = ids.map((id) => {
      const p = prodPorId[id];
      return `<li class="c-item"><img src="${foto(p)}" alt=""><div><strong>${nombreLargo(p)}</strong><small>${p.unidad}</small></div>
        <div class="contador"><button type="button" data-accion="restar" data-id="${id}" aria-label="Quitar uno">−</button><span>${pedido[id]}</span><button type="button" data-accion="sumar" data-id="${id}" aria-label="Sumar uno">+</button></div></li>`;
    }).join("");
    const z = zonaElegida();
    const ent = calcularEntrega(new Date());
    pintarMinimo();
    $("#resumen").innerHTML = `
      <div><span>Productos</span><b>${total}</b></div>
      <div><span>Envío</span><b>${textoEnvio(z)}</b></div>
      <div><span>Entrega</span><b>viernes ${fecha(ent.entrega)}</b></div>`;
  }

  function abrirCarrito() {
    $("#carrito").classList.add("abierto");
    $("#carrito").setAttribute("aria-hidden", "false");
    $("#velo").hidden = false;
    document.body.classList.add("bloqueado");
  }
  function cerrarCarrito() {
    $("#carrito").classList.remove("abierto");
    $("#carrito").setAttribute("aria-hidden", "true");
    $("#velo").hidden = true;
    document.body.classList.remove("bloqueado");
  }
  $("#abrir-carrito").addEventListener("click", abrirCarrito);
  $("#cerrar-carrito").addEventListener("click", cerrarCarrito);
  $("#velo").addEventListener("click", cerrarCarrito);
  $("#ir-catalogo").addEventListener("click", cerrarCarrito);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarCarrito(); });

  $("#carrito-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const z = zonaElegida();
    const ent = calcularEntrega(new Date());
    const lineas = Object.keys(pedido).map((id) => `• ${cantidadTexto(prodPorId[id], pedido[id])} · ${nombreLargo(prodPorId[id])}`);
    const t = tipoElegido();
    if (!t || equivalentes() < t.minimo) { pintarMinimo(); return; }
    const msg = [
      `🧾 *${t.etiqueta}*`,
      `¡Hola ${NEGOCIO.nombre}! 👋 Quiero hacer este pedido:`,
      "",
      ...lineas,
      "",
      `👤 Nombre: ${f.get("nombre")}`,
      `🏷 Tipo de cliente: ${t.nombre}`,
      `📍 Dirección: ${f.get("direccion")}`,
      `🗺 Zona: ${z.nombre} (envío: ${textoEnvio(z).toLowerCase()})`,
      `📅 Entrega: viernes ${fecha(ent.entrega)}`,
      f.get("notas") ? `📝 ${f.get("notas")}` : "",
      "",
      "¿Me pasás el total con la lista de precios? ¡Gracias!",
    ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
    guardar("fc-cliente", { nombre: f.get("nombre"), direccion: f.get("direccion"), zona: z.id, tipo: t.id });
    abrirWA(linkWA(msg));
  });

  /* ===================================================================
     6. PEDIR LISTA DE PRECIOS
     =================================================================== */
  $$(".js-lista").forEach((b) => b.addEventListener("click", () => {
    if ($("#modal-prod").open) $("#modal-prod").close();
    cerrarMenu();
    const cli = leer("fc-cliente", null);
    if (cli && cli.nombre) $("#form-lista").nombre.value = cli.nombre;
    if (cli && cli.tipo) $("#lista-tipo").value = cli.tipo;
    abrirModal($("#modal-lista"));
  }));
  $("#modal-lista").addEventListener("close", () => {
    const d = $("#modal-lista");
    if (d.returnValue !== "enviar") return;
    d.returnValue = "";
    const f = $("#form-lista");
    const nombre = f.nombre.value.trim();
    const barrio = f.barrio.value.trim();
    const t = TIPOS_CLIENTE.find((x) => x.id === f.tipo.value) || TIPOS_CLIENTE[0];
    const lista = { particular: "minorista", gastronomico: "para locales de comida", mayorista: "mayorista" }[t.id];
    const msg = `🧾 *LISTA ${lista.toUpperCase()}*\n¡Hola ${NEGOCIO.nombre}! Soy ${nombre}${barrio ? ", de " + barrio : ""} (${t.corto}). ¿Me pasás la lista de precios ${lista} actualizada? 🙌`;
    abrirWA(linkWA(msg));
  });

  /* ===================================================================
     7. FECHAS: pedidos todos los días; lo pedido hasta el domingo llega el viernes siguiente
     =================================================================== */
  function sumarDias(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function soloFecha(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

  function calcularEntrega(hoy) {
    hoy = soloFecha(hoy);
    // Se pide cualquier día. La semana cierra el día de cierre (domingo)
    // y todo lo pedido hasta ese día se entrega el viernes siguiente.
    const cierre = sumarDias(hoy, (NEGOCIO.diaDeCierre - hoy.getDay() + 7) % 7);
    const entrega = sumarDias(cierre, ((NEGOCIO.diaDeEntrega - NEGOCIO.diaDeCierre + 7) % 7) || 7);
    return { hoy, abierto: true, desde: hoy, cierre, entrega };
  }

  function pintarCalendario() {
    const c = calcularEntrega(new Date());
    const lunes = (d) => sumarDias(d, -((d.getDay() + 6) % 7));
    const titulo = `Si pedís hasta el <b>${DIAS[c.cierre.getDay()]} ${fecha(c.cierre)}</b>, lo recibís el <b>viernes ${fecha(c.entrega)}</b>.`;
    let html = `<div class="cal-cab"><h3>Tu próxima entrega</h3><p>${titulo}</p></div><div class="semanas">`;
    let semana = lunes(c.hoy);
    const fin = lunes(c.entrega);
    let n = 0;
    while (semana <= fin && n < 4) {
      const nombre = semana <= c.hoy && c.hoy < sumarDias(semana, 7) ? "Esta semana" : n === 1 ? "Semana que viene" : "En dos semanas";
      html += `<p class="semana-titulo">${nombre}</p><div class="dias">`;
      for (let i = 0; i < 7; i++) {
        const d = sumarDias(semana, i);
        let cls = "dia";
        if (d >= c.desde && d <= c.cierre && d >= c.hoy) cls += " pedido";
        if (+d === +c.entrega) cls += " entrega";
        if (+d === +c.hoy) cls += " hoy";
        html += `<div class="${cls}">${DIAS_CORTOS[d.getDay()]}<b>${d.getDate()}</b></div>`;
      }
      html += `</div>`;
      semana = sumarDias(semana, 7);
      n++;
    }
    html += `</div><div class="leyenda"><span><i style="background:#e7f0ff"></i>Días para pedir</span><span><i style="background:var(--calido)"></i>Día de entrega</span></div>`;
    $("#calendario").innerHTML = html;
  }

  /* ===================================================================
     8. ZONAS DE ENVÍO
     =================================================================== */
  function pintarZonas() {
    const lista = $("#zonas-lista");
    lista.innerHTML = ENVIOS.zonas.map((z) =>
      `<button type="button" class="zona-op" role="radio" aria-checked="false" data-zona="${z.id}">
        <span class="zn">${z.nombre}</span><span class="zp ${z.precio === 0 ? "gratis" : ""}">${textoEnvio(z)}</span></button>`
    ).join("");
    const sel = $("#sel-zona");
    sel.innerHTML = `<option value="" disabled selected>Elegí tu zona</option>` +
      ENVIOS.zonas.map((z) => `<option value="${z.id}">${z.nombre} · ${textoEnvio(z)}</option>`).join("");
    const opcTipo = `<option value="" disabled selected>Elegí una opción</option>` + TIPOS_CLIENTE.map((t) => `<option value="${t.id}">${t.nombre}</option>`).join("");
    $("#sel-tipo").innerHTML = opcTipo;
    $("#lista-tipo").innerHTML = TIPOS_CLIENTE.map((t) => `<option value="${t.id}">${t.nombre}</option>`).join("");
    $("#sel-tipo").addEventListener("change", pintarCarrito);
    if ($("#faq-minimo")) $("#faq-minimo").textContent = "Sí. " + TIPOS_CLIENTE.map((t) => `${t.nombre.split(" (")[0]}: ${t.minimo} productos`).join(". ") + ". Cuenta como 1 producto cada paquete de 6 empanadas (del mismo gusto), cada pack mix, cada pizza, cada tarta y cada bolsa de 0,5 kg de bastoncitos o croquetas.";
    const cli = leer("fc-cliente", null);
    if (cli) {
      if (cli.tipo) $("#sel-tipo").value = cli.tipo;
      const f = $("#carrito-form");
      if (cli.nombre) f.nombre.value = cli.nombre;
      if (cli.direccion) f.direccion.value = cli.direccion;
      if (cli.zona) sel.value = cli.zona;
    }
    sel.addEventListener("change", () => { elegirZona(sel.value, false); pintarCarrito(); });

    function elegirZona(id, sincronizar = true) {
      const z = ENVIOS.zonas.find((x) => x.id === id);
      if (!z) return;
      $$(".zona-op").forEach((b) => b.setAttribute("aria-checked", b.dataset.zona === id));
      $$(".anillo-zona").forEach((a) => a.classList.toggle("activa", a.dataset.zona === id));
      const precio = z.precio === 0 ? "<strong>Envío gratis.</strong>" : z.precio == null ? "<strong>Consultanos y lo coordinamos.</strong>" : `<strong>Tasa de envío: ${plata(z.precio)}.</strong>`;
      $("#zona-detalle").innerHTML = `${precio} ${z.ejemplos}`;
      if (sincronizar) { sel.value = id; pintarCarrito(); }
      if (window.mapaZonas) window.mapaZonas.marcar(id);
    }
    window.elegirZonaEnvio = (id) => elegirZona(id);
    lista.addEventListener("click", (e) => { const b = e.target.closest(".zona-op"); if (b) elegirZona(b.dataset.zona); });
    $$(".anillo-zona").forEach((a) => a.addEventListener("click", () => elegirZona(a.dataset.zona)));
    elegirZona(sel.value || "dentro", false);
  }

  /* ===================================================================
     9. DETALLES: menú, encabezado, WhatsApp, Instagram, animaciones
     =================================================================== */
  function cerrarMenu() { $("#nav").classList.remove("abierto"); $("#menu-btn").setAttribute("aria-expanded", "false"); }
  $("#menu-btn").addEventListener("click", () => {
    const abierto = $("#nav").classList.toggle("abierto");
    $("#menu-btn").setAttribute("aria-expanded", abierto);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", cerrarMenu));

  const header = $("#top");
  const alScroll = () => header.classList.toggle("solido", window.scrollY > 40);
  window.addEventListener("scroll", alScroll, { passive: true });
  alScroll();

  $$(".js-wa").forEach((a) => { a.href = linkWA(`¡Hola ${NEGOCIO.nombre}! Quería hacer una consulta.`); });
  const hayIG = Boolean(NEGOCIO.instagram);
  $$(".js-ig").forEach((a) => { a.href = hayIG ? linkIG() : "#"; a.style.display = hayIG ? "" : "none"; });
  if (hayIG) {
    $("#ig-ante").textContent = "Seguinos";
    $("#ig-titulo").textContent = "@" + NEGOCIO.instagram;
    $("#ig-texto").textContent = "Promos, sabores nuevos y la fecha de cada entrega.";
  }
  $("#pie-tel").textContent = NEGOCIO.whatsappVisible;
  $("#pie-responsable").textContent = NEGOCIO.responsable;
  $("#anio").textContent = new Date().getFullYear();
  $("#ig-grid").innerHTML = ["pz-pepperoni", "em-humita", "ta-calabaza", "rb-croquetas", "pz-merme", "rb-bastoncitos"]
    .map((id) => prodPorId[id]).filter(Boolean)
    .map((p) => hayIG
      ? `<a href="${linkIG()}" target="_blank" rel="noopener" aria-label="Instagram"><img src="${foto(p)}" alt="${p.nombre}" loading="lazy"></a>`
      : `<a><img src="${foto(p)}" alt="${p.nombre}" loading="lazy"></a>`).join("");

  /* ===================================================================
     10. PARA COMERCIOS, QUIÉNES SOMOS Y OPINIONES
     =================================================================== */
  const tipoPorId = Object.fromEntries(TIPOS_CLIENTE.map((t) => [t.id, t]));
  ["mayorista", "gastronomico"].forEach((id) => {
    const el = $("#com-min-" + id);
    if (el && tipoPorId[id]) el.textContent = `${tipoPorId[id].minimo} productos`;
  });
  if ($("#com-cant")) $("#com-cant").textContent = `Más de ${Math.floor(PRODUCTOS.length / 5) * 5}`;
  if ($("#com-muestra") && NEGOCIO.muestraComercios) $("#com-muestra").textContent = NEGOCIO.muestraComercios;
  $$(".js-responsable").forEach((el) => { el.textContent = NEGOCIO.responsable; });
  if ($("#nosotros-texto")) $("#nosotros-texto").textContent = NEGOCIO.historia || "";

  const opiniones = (typeof OPINIONES !== "undefined" ? OPINIONES : []).filter((o) => o && o.texto);
  if (opiniones.length && $("#opiniones")) {
    $("#opiniones-lista").innerHTML = opiniones.map((o) => {
      const q = document.createElement("blockquote");
      q.className = "opinion";
      const t = document.createElement("p"); t.textContent = `“${o.texto}”`;
      const c = document.createElement("cite"); c.textContent = [o.autor, o.negocio].filter(Boolean).join(" · ");
      q.append(t, c);
      return q.outerHTML;
    }).join("");
    $("#opiniones").hidden = false;
    $(".nosotros-grid").classList.add("con-opiniones");
  }

  $("#form-comercio").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const [tipoId, rubro] = String(f.get("rubro") || "mayorista|Otro").split("|");
    const t = tipoPorId[tipoId] || tipoPorId.mayorista;
    const lista = tipoId === "gastronomico" ? "para locales de comida" : "mayorista";
    const notas = String(f.get("notas") || "").trim();
    const msg = [
      `🏪 *NUEVO COMERCIO · LISTA ${lista.toUpperCase()}*`,
      `¡Hola ${NEGOCIO.nombre}! Quiero vender sus productos en mi negocio.`,
      ``,
      `👤 ${String(f.get("nombre")).trim()}`,
      `🏷️ ${String(f.get("negocio")).trim()} (${rubro})`,
      `📍 ${String(f.get("barrio")).trim()}`,
      `📦 Venta estimada por semana: ${f.get("volumen")}`,
      notas ? `📝 ${notas}` : null,
      ``,
      `¿Me pasan la lista de precios ${lista} y cómo coordinamos la muestra sin cargo?`,
    ].filter((l) => l !== null).join("\n");
    guardar("fc-cliente", Object.assign(leer("fc-cliente", {}) || {}, { nombre: String(f.get("nombre")).trim(), tipo: t.id }));
    abrirWA(linkWA(msg));
  });

  function revelar() {
    const obs = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$(".revelar").forEach((el) => obs.observe(el));
  }

  /* ===================================================================
     ARRANQUE
     =================================================================== */
  armarTabs();
  pintarCatalogo();
  pintarZonas();
  pintarCalendario();
  pintarCarrito();
  carrusel();
  intro(revelar);
})();
