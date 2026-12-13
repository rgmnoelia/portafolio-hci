/* Ubika · Demo funcional
   Aplicación de una sola página, sin dependencias ni backend.
   Los datos del usuario se guardan solo en el almacenamiento local del navegador. */
(function () {
  "use strict";

  const D = window.UBIKA_DATOS;
  const CLAVE = "ubika.demo.v1";
  const EN_MARCO = window.parent !== window;
  const raizVista = document.getElementById("contenido");
  const vista = document.getElementById("pantallas");
  const app = document.querySelector(".app");
  const toast = document.getElementById("toast");

  if (EN_MARCO) document.documentElement.classList.add("en-marco");

  /* ---------- Iconos ---------- */

  const ICONOS = {
    inicio: '<path d="M3 11.2 12 4l9 7.2"/><path d="M5.4 9.6V20h13.2V9.6"/><path d="M9.6 20v-5.4h4.8V20"/>',
    buscar: '<circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.4 4.4"/>',
    visitas: '<rect x="3.6" y="5" width="16.8" height="15.4" rx="2.6"/><path d="M3.6 9.6h16.8M8 3v4M16 3v4M8.6 14.8l2.2 2.2 4.6-4.5"/>',
    guardados: '<path d="M7 4.4h10a1 1 0 0 1 1 1V20l-6-3.6L6 20V5.4a1 1 0 0 1 1-1z"/>',
    perfil: '<circle cx="12" cy="8.2" r="3.6"/><path d="M5 20c.6-3.6 3.4-5.4 7-5.4s6.4 1.8 7 5.4"/>',
    pin: '<path d="M12 21s6.5-5.3 6.5-10.3a6.5 6.5 0 0 0-13 0C5.5 15.7 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.4"/>',
    "chevron-der": '<path d="m9 6 6 6-6 6"/>',
    "flecha-izq": '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
    compartir: '<path d="M12 15V4"/><path d="M8.5 7.5 12 4l3.5 3.5"/><path d="M5.5 12.5v6a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-6"/>',
    estrella: '<path d="m12 3.6 2.5 5.1 5.6.8-4 4 .9 5.6-5-2.6-5 2.6.9-5.6-4-4 5.6-.8z"/>',
    telefono: '<path d="M6.9 3.9 9.5 3l1.8 4.1-1.7 1.6a12.3 12.3 0 0 0 5.7 5.7l1.6-1.7L21 14.5l-.9 2.6c-.3 1-1.3 1.7-2.3 1.5C10.6 17.5 6.5 13.4 5.4 6.2c-.2-1 .5-2 1.5-2.3z"/>',
    whatsapp: '<path d="M12 4.2a7.8 7.8 0 0 0-6.7 11.8L4.2 20l4.1-1.1A7.8 7.8 0 1 0 12 4.2z"/><path d="M9.1 8.7c-.4.2-.7.6-.6 1.2.2 1.5 1.6 3.6 3.3 4.4.9.5 1.7.4 2.2-.2l.3-.5-1.4-1-.6.5c-.7-.3-1.6-1.1-2-1.9l.5-.6-1-1.5z"/>',
    reloj: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3 2"/>',
    check: '<path d="m5.5 12.5 4 4 9-9"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    camara: '<path d="M4.5 8.5h3l1.5-2.3h6l1.5 2.3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.2"/>',
    bandera: '<path d="M6 21V4.4"/><path d="M6 5h11.6l-2 3.5 2 3.5H6"/>',
    campana: '<path d="M6.5 16.5h11L16.1 14v-4a4.1 4.1 0 0 0-8.2 0v4z"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
    escudo: '<path d="M12 3.5 5 6v5.6c0 4.3 2.9 7.4 7 8.9 4.1-1.5 7-4.6 7-8.9V6z"/><path d="m9 11.8 2.2 2.2 3.9-4"/>',
    ayuda: '<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8"/><path d="M12 16.6h.01"/>',
    tienda: '<path d="M4 9.5 5.6 4.5h12.8L20 9.5"/><path d="M5 9.5v10h14v-10"/><path d="M9.6 19.5V14h4.8v5.5"/>',
    herramientas: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/>',
    auto: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    comida: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
    bolsa: '<path d="M6 2 3 6v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    etiqueta: '<path d="M4 12.5 11.5 5H19v7.5L11.5 20z"/><circle cx="15" cy="9" r="1.2"/>',
    alerta: '<circle cx="12" cy="12" r="8.4"/><path d="M12 8v4.6M12 16.2h.01"/>',
    enlace: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
    ojo: '<path d="M2.6 12S6 5.8 12 5.8 21.4 12 21.4 12 18 18.2 12 18.2 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>',
  };

  function icono(nombre) {
    return '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONOS[nombre] || "") + "</svg>";
  }

  /* ---------- Utilidades ---------- */

  const MAPA_ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => MAPA_ESC[c]);
  const normalizar = (s) => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const gs = (n) => "Gs. " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const km = (m) => (m >= 1000 ? "a " + (m / 1000).toFixed(1).replace(".", ",") + " km" : "a " + m + " m");
  const uid = (prefijo) => prefijo + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const lugarPor = (id) => D.lugares.find((l) => l.id === id);
  const categoriaPor = (id) => D.categorias.find((c) => c.id === id);
  const RANGOS = { 1: "Económico ($)", 2: "Medio ($$)", 3: "Alto ($$$)" };
  const VALORACIONES = ["", "Muy malo", "Malo", "Regular", "Muy bueno", "¡Excelente!"];
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  function hora(n) {
    return n === 24 ? "24:00" : (n < 10 ? "0" + n : String(n)) + ":00";
  }

  function rangoDelDia(horario, dia) {
    return dia === 0 ? horario.dom : dia === 6 ? horario.sab : horario.sem;
  }

  function esTodoElDia(horario) {
    return [horario.sem, horario.sab, horario.dom].every((r) => r && r[0] === 0 && r[1] === 24);
  }

  function abiertoAhora(lugar) {
    const rango = rangoDelDia(lugar.horario, new Date().getDay());
    if (!rango) return false;
    const ahora = new Date();
    const t = ahora.getHours() + ahora.getMinutes() / 60;
    return t >= rango[0] && t < rango[1];
  }

  function proximaApertura(lugar) {
    if (esTodoElDia(lugar.horario)) return "";
    const hoy = new Date();
    for (let i = 0; i <= 7; i += 1) {
      const dia = (hoy.getDay() + i) % 7;
      const rango = rangoDelDia(lugar.horario, dia);
      if (!rango) continue;
      if (i === 0 && hoy.getHours() + hoy.getMinutes() / 60 >= rango[0]) continue;
      if (i === 0) return "abre hoy a las " + hora(rango[0]);
      if (i === 1) return "abre mañana a las " + hora(rango[0]);
      return "abre el " + DIAS[dia] + " a las " + hora(rango[0]);
    }
    return "";
  }

  function estadoAbierto(lugar) {
    if (esTodoElDia(lugar.horario)) return "Abierto las 24 horas";
    if (abiertoAhora(lugar)) {
      const rango = rangoDelDia(lugar.horario, new Date().getDay());
      return "Abierto · cierra a las " + hora(rango[1]);
    }
    return "Cerrado · " + proximaApertura(lugar);
  }

  function haceTexto(iso) {
    const dias = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (dias <= 0) return "hoy";
    if (dias === 1) return "ayer";
    if (dias < 7) return "hace " + dias + " días";
    if (dias < 30) return "hace " + Math.round(dias / 7) + " semanas";
    return "hace " + Math.round(dias / 30) + " meses";
  }

  /* ---------- Estado (solo en este dispositivo) ---------- */

  function vacio() {
    return { guardados: [], visitas: [], resenas: [], sitios: [], reportes: [], busquedas: [], avisos: true, borrador: null };
  }

  function inicial() {
    const e = vacio();
    const hace = (dias, horaDia) => {
      const d = new Date();
      d.setDate(d.getDate() - dias);
      d.setHours(horaDia, 0, 0, 0);
      return d.toISOString();
    };
    e.guardados = ["fruteria-a", "supermercado-bigotin"];
    e.visitas = [
      { id: "v-semilla-1", lugarId: "fruteria-a", fecha: hace(1, 11) },
      { id: "v-semilla-2", lugarId: "gomeria-aranda", fecha: hace(3, 9) },
    ];
    e.resenas = [
      { id: "r-semilla-1", lugarId: "gomeria-aranda", visitaId: "v-semilla-2", estrellas: 5, texto: "Me atendieron sin turno y me mostraron el problema antes de arreglarlo.", producto: "Reparación de pinchazo", fecha: hace(3, 10) },
    ];
    return e;
  }

  function cargar() {
    try {
      const crudo = localStorage.getItem(CLAVE);
      if (crudo) return Object.assign(vacio(), JSON.parse(crudo));
    } catch (e) {
      /* Si el navegador bloquea el almacenamiento, la demo sigue funcionando en memoria. */
    }
    return inicial();
  }

  let estado = cargar();

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch (e) {
      /* sin almacenamiento disponible */
    }
  }

  function calificacion(lugar) {
    const todas = lugar.resenas.concat(estado.resenas.filter((r) => r.lugarId === lugar.id));
    if (!todas.length) return { media: 0, n: 0 };
    const suma = todas.reduce((total, r) => total + r.estrellas, 0);
    return { media: suma / todas.length, n: todas.length };
  }

  function estrellasHTML(valor) {
    const llenas = Math.round(valor);
    let html = '<span class="estrellas" role="img" aria-label="' + llenas + " de 5 estrellas\">";
    for (let i = 1; i <= 5; i += 1) {
      html += '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true"' + (i <= llenas ? "" : ' style="fill:none;stroke:#9dbccb"') + ">" + ICONOS.estrella + "</svg>";
    }
    return html + "</span>";
  }

  /* ---------- Registro de eventos para la planilla de prueba ---------- */

  function registrar(evento, detalle) {
    if (!EN_MARCO) return;
    try {
      window.parent.postMessage({ origen: "ubika-demo", tipo: "evento", evento: evento, detalle: detalle || null, t: Date.now() }, location.origin);
    } catch (e) {
      /* la página contenedora no está disponible */
    }
  }

  /* ---------- Aviso flotante ---------- */

  let avisoTimer = null;
  let deshacerAccion = null;

  function spinnerHTML() {
    return '<span class="spinner" aria-hidden="true"></span>';
  }

  function avisar(mensaje, accion) {
    clearTimeout(avisoTimer);
    deshacerAccion = null;
    let extra = "";
    if (accion && accion.deshacer) {
      deshacerAccion = accion.deshacer;
      extra = '<button type="button" class="aviso-accion" data-accion="deshacer-aviso">' + esc(accion.texto || "Deshacer") + "</button>";
    } else if (accion && accion.ruta) {
      extra = '<a href="' + accion.ruta + '">' + esc(accion.texto) + "</a>";
    }
    toast.innerHTML = "<span>" + esc(mensaje) + "</span>" + extra;
    toast.classList.add("es-visible");
    avisoTimer = setTimeout(() => {
      toast.classList.remove("es-visible");
      deshacerAccion = null;
    }, accion ? 7000 : 4500);
  }

  function simularEnvio(boton, texto, tarea, demora) {
    if (!boton || boton.disabled) return;
    const token = tokenPeticion;
    boton.disabled = true;
    boton.setAttribute("aria-busy", "true");
    boton.innerHTML = spinnerHTML() + esc(texto);
    setTimeout(() => {
      if (token !== tokenPeticion) return;
      tarea();
    }, demora || 850);
  }

  /* ---------- Navegación ---------- */

  let historial = [];
  let trasPintar = null;
  let tokenPeticion = 0;

  function rutaActual() {
    const h = location.hash || "";
    if (!h.startsWith("#/")) return null;
    const partes = h.slice(2).split("?");
    return { partes: partes[0].split("/").filter(Boolean), params: new URLSearchParams(partes[1] || "") };
  }

  function ir(hash) {
    if (location.hash === hash) pintar(rutaActual());
    else location.hash = hash;
  }

  function volverA(ruta) {
    if (historial.length > 1) history.back();
    else location.replace("#/" + (ruta || "inicio"));
  }

  const NAV = {
    inicio: ["inicio"],
    buscar: ["buscar", "resultados"],
    visitas: ["visitas", "mis-resenas"],
    guardados: ["guardados"],
    perfil: ["perfil", "mis-sitios", "agregar", "sitio", "ajustes"],
  };
  const SIN_NAV = ["resena", "resena-lista", "reportar", "reporte-listo", "agregar", "sitio-enviado", "sitio", "agregar-visita"];

  function pintar(r, rapido) {
    tokenPeticion += 1;
    trasPintar = null;
    const partes = (r && r.partes) || [];
    const params = (r && r.params) || new URLSearchParams("");
    const raiz = partes[0] || "inicio";
    let html = "";
    try {
      switch (raiz) {
        case "inicio": html = vistaInicio(); break;
        case "buscar": html = vistaBuscar(params); break;
        case "resultados": html = vistaResultados(params, rapido); break;
        case "lugar": {
          const lugar = lugarPor(partes[1]);
          html = lugar ? vistaLugar(lugar, params) : vistaNoEncontrada();
          break;
        }
        case "resena": {
          const lugar = lugarPor(partes[1]);
          html = lugar ? vistaResena(lugar, params) : vistaNoEncontrada();
          break;
        }
        case "resena-lista": html = vistaResenaLista(partes[1]); break;
        case "reportar": {
          const lugar = lugarPor(partes[1]);
          html = lugar ? vistaReportar(lugar, params) : vistaNoEncontrada();
          break;
        }
        case "reporte-listo": html = vistaReporteListo(partes[1]); break;
        case "visitas": html = vistaVisitas(params); break;
        case "agregar-visita": html = vistaAgregarVisita(params); break;
        case "guardados": html = vistaGuardados(); break;
        case "perfil": html = vistaPerfil(); break;
        case "mis-resenas": html = vistaMisResenas(params); break;
        case "mis-sitios": html = vistaMisSitios(); break;
        case "agregar": html = vistaAgregar(partes[1] || "1", params); break;
        case "sitio-enviado": html = vistaSitioEnviado(partes[1]); break;
        case "sitio": html = vistaSitio(partes[1]); break;
        case "ajustes": html = vistaAjustes(partes[1]); break;
        case "ciudad": html = vistaCiudad(); break;
        default: html = vistaNoEncontrada();
      }
    } catch (error) {
      console.error(error);
      html = vistaNoEncontrada();
    }
    vista.innerHTML = html;
    app.classList.toggle("app--sin-nav", SIN_NAV.indexOf(raiz) !== -1);
    document.querySelectorAll("[data-nav]").forEach((enlace) => {
      const actual = NAV[enlace.dataset.nav] && NAV[enlace.dataset.nav].indexOf(raiz) !== -1;
      if (actual) enlace.setAttribute("aria-current", "page");
      else enlace.removeAttribute("aria-current");
    });
    registrar("vista", { ruta: partes.join("/") || "inicio" });
    vista.querySelectorAll(".opcion").forEach((o) => o.classList.toggle("es-activa", !!o.querySelector("input:checked")));
    sincronizarEstrellas();
    window.scrollTo(0, 0);
    const destino = vista.querySelector("[data-foco]");
    if (destino) destino.focus({ preventScroll: true });
    if (trasPintar) trasPintar();
  }

  window.addEventListener("hashchange", () => {
    const r = rutaActual();
    if (!r) return;
    const clave = location.hash;
    if (historial.length > 1 && historial[historial.length - 2] === clave) historial.pop();
    else historial.push(clave);
    pintar(r);
  });

  /* ---------- Acciones ---------- */

  function alternarGuardado(id) {
    const lugar = lugarPor(id);
    if (!lugar) return;
    const i = estado.guardados.indexOf(id);
    if (i === -1) {
      estado.guardados.push(id);
      registrar("guardar", { lugar: id });
      avisar("Guardaste " + lugar.nombre + ".", { texto: "Ver guardados", ruta: "#/guardados" });
    } else {
      estado.guardados.splice(i, 1);
      registrar("quitar-guardado", { lugar: id });
      avisar("Quitaste " + lugar.nombre + " de tus guardados.");
    }
    guardar();
    document.querySelectorAll('[data-accion="guardar"][data-lugar="' + id + '"]').forEach((boton) => {
      const activo = estado.guardados.indexOf(id) !== -1;
      boton.setAttribute("aria-pressed", String(activo));
      boton.setAttribute("aria-label", (activo ? "Quitar de guardados: " : "Guardar ") + lugar.nombre);
    });
    if (rutaActual().partes[0] === "guardados") pintar(rutaActual());
  }

  function marcarVisita(id) {
    const lugar = lugarPor(id);
    if (!lugar) return;
    const ya = estado.visitas.some((v) => v.lugarId === id && haceTexto(v.fecha) === "hoy");
    if (ya) {
      avisar("Ya habías marcado una visita de hoy.", { texto: "Ir a Mis visitas", ruta: "#/visitas" });
      return;
    }
    estado.visitas.push({ id: uid("v"), lugarId: id, fecha: new Date().toISOString() });
    registrar("visita", { lugar: id });
    guardar();
    avisar("Anotamos tu visita a " + lugar.nombre + ".", { texto: "Escribir una reseña", ruta: "#/resena/" + id });
    pintar(rutaActual());
  }

  function enlaceLugar(lugar) {
    return location.href.split("#")[0] + "#/lugar/" + lugar.id;
  }

  async function compartir(lugar) {
    registrar("compartir", { lugar: lugar.id });
    const datos = { title: lugar.nombre + " en Ubika", text: lugar.rubro + " · " + lugar.precioRef, url: enlaceLugar(lugar) };
    if (navigator.share) {
      try {
        await navigator.share(datos);
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(enlaceLugar(lugar));
      avisar("Copiamos el enlace del lugar para que lo compartas.");
    } catch (e) {
      window.prompt("Copiá este enlace para compartir el lugar:", enlaceLugar(lugar));
    }
  }

  function mapsUrl(lugar) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(lugar.nombre + ", Encarnación, Paraguay");
  }

  /* ---------- Búsqueda ---------- */

  function textoDe(lugar) {
    return normalizar([lugar.nombre, lugar.rubro, categoriaPor(lugar.categoria).nombre].concat(lugar.etiquetas, lugar.productos.map((p) => p.nombre)).join(" | "));
  }

  function buscarLugares(consulta) {
    const terminos = normalizar(consulta).split(/\s+/).filter((t) => t.length > 0);
    if (!terminos.length) return D.lugares.slice();
    const todos = D.lugares.filter((l) => terminos.every((t) => textoDe(l).indexOf(t) !== -1));
    if (todos.length) return todos;
    return D.lugares.filter((l) => terminos.some((t) => t.length >= 3 && textoDe(l).indexOf(t) !== -1));
  }

  function esNombreLugar(consulta) {
    const n = normalizar(consulta);
    return D.lugares.some((l) => normalizar(l.nombre).indexOf(n) !== -1);
  }

  function guardarBusqueda(consulta) {
    estado.busquedas = [consulta].concat(estado.busquedas.filter((b) => b !== consulta)).slice(0, 6);
    guardar();
  }

  /* ---------- Vistas: piezas ---------- */

  function cabecera(titulo, opciones) {
    const o = opciones || {};
    let botones = "";
    if (o.volver) botones += '<button type="button" class="boton-icono" data-accion="volver" data-ruta="' + (o.ruta || "") + '" aria-label="Volver atrás">' + icono("flecha-izq") + "</button>";
    if (o.cerrar) botones += '<a class="boton-icono" href="' + o.cerrar + '" data-accion="' + (o.cerrarAccion || "") + '" aria-label="Cerrar y volver al inicio">' + icono("cerrar") + "</a>";
    return '<header class="cabecera"><h1 class="cabecera-titulo" data-foco tabindex="-1">' + titulo + "</h1>" + botones + "</header>";
  }

  function vaciaHTML(iconoNombre, titulo, texto, botones) {
    return '<div class="vacia"><div class="vacia-icono">' + icono(iconoNombre) + '</div><h2>' + esc(titulo) + "</h2><p>" + esc(texto) + "</p>" + (botones || []) + "</div>";
  }

  function tarjetaResultado(lugar) {
    const guardado = estado.guardados.indexOf(lugar.id) !== -1;
    const abierto = abiertoAhora(lugar);
    return '<li><article class="resultado"><img class="resultado-foto" src="' + lugar.foto + '" alt="" width="104" height="112" loading="lazy">' +
      '<div class="resultado-cuerpo"><h2 class="resultado-nombre">' + esc(lugar.nombre) + '</h2>' +
      '<p class="resultado-rubro">' + esc(lugar.rubro) + '</p>' +
      '<p class="resultado-linea">' + icono("pin") + km(lugar.distancia) + ' <span class="' + (abierto ? "estado-abierto" : "estado-cerrado") + '">' + (abierto ? "Abierto" : "Cerrado") + "</span></p>" +
      '<p class="resultado-precio">' + esc(lugar.precioRef) + '</p>' +
      '<div class="resultado-pie"><a class="resultado-enlace" href="#/lugar/' + lugar.id + '">Ver lugar' + icono("chevron-der") + "</a>" +
      '<button type="button" class="boton-icono resultado-guardar" data-accion="guardar" data-lugar="' + lugar.id + '" aria-pressed="' + guardado + '" aria-label="' + (guardado ? "Quitar de guardados: " : "Guardar ") + esc(lugar.nombre) + '">' + icono("guardados") + "</button></div>" +
      "</div></article></li>";
  }

  function esqueletos(n) {
    let html = "";
    for (let i = 0; i < n; i += 1) {
      html += '<li class="esqueleto" aria-hidden="true"><div class="esqueleto-bloque esqueleto-foto"></div><div class="esqueleto-lineas"><span class="esqueleto-bloque"></span><span class="esqueleto-bloque"></span><span class="esqueleto-bloque"></span></div></li>';
    }
    return html;
  }

  function tarjetaVisita(visita) {
    const lugar = lugarPor(visita.lugarId);
    if (!lugar) return "";
    const resena = estado.resenas.find((r) => r.id === visita.resenaId || r.visitaId === visita.id);
    return '<article class="tarjeta-visita"><div class="tarjeta-visita-cabecera">' +
      '<img class="tarjeta-visita-foto" src="' + lugar.foto + '" alt="" width="64" height="64" loading="lazy">' +
      "<div><h2 class=\"tarjeta-visita-nombre\">" + esc(lugar.nombre) + '</h2><p class="tarjeta-visita-meta">' + esc(lugar.rubro) + "</p></div></div>" +
      '<div class="tarjeta-visita-pie"><span>Última visita: ' + haceTexto(visita.fecha) + "</span>" +
      (resena
        ? '<span class="estado-chip estado-chip--ok">' + icono("check") + "Reseña publicada</span>"
        : '<span class="estado-chip estado-chip--pendiente">Sin reseña</span>') +
      "</div>" +
      (resena
        ? '<a class="boton boton--secundario" href="#/mis-resenas?resena=' + resena.id + '">Ver mi reseña</a>'
        : '<a class="boton boton--primario" href="#/resena/' + lugar.id + '">Dejar una reseña</a>') +
      "</article>";
  }

  function botonEliminarResena(id) {
    return '<button type="button" class="boton boton--texto resena-eliminar" data-accion="pedir-eliminar-resena" data-resena="' + id + '">Eliminar reseña</button>';
  }

  function eliminarResena(id) {
    const resena = estado.resenas.find((r) => r.id === id);
    if (!resena) return;
    const lugar = lugarPor(resena.lugarId);
    const afectadas = estado.visitas.filter((v) => v.resenaId === id || v.id === resena.visitaId).map((v) => v.id);
    estado.resenas = estado.resenas.filter((r) => r.id !== id);
    estado.visitas.forEach((v) => {
      if (afectadas.indexOf(v.id) !== -1) v.resenaId = "";
    });
    guardar();
    registrar("eliminar-resena", { lugar: resena.lugarId });
    pintar(rutaActual());
    avisar("Eliminaste tu reseña de " + (lugar ? lugar.nombre : "este lugar") + ".", {
      texto: "Deshacer",
      deshacer: () => {
        estado.resenas.unshift(resena);
        afectadas.forEach((visitaId) => {
          const visita = estado.visitas.find((v) => v.id === visitaId);
          if (visita) visita.resenaId = resena.id;
        });
        guardar();
        pintar(rutaActual());
        avisar("Recuperaste tu reseña de " + (lugar ? lugar.nombre : "este lugar") + ".");
      }
    });
  }

  /* ---------- Vistas ---------- */

  function vistaInicio() {
    const destacados = D.categorias.map((c) => D.lugares.filter((l) => l.categoria === c.id).sort((a, b) => calificacion(b).media - calificacion(a).media || a.distancia - b.distancia)[0]);
    return '<header class="cabecera cabecera--limpia">' +
      '<button type="button" class="ubicacion" data-accion="navegar" data-ruta="#/ciudad">' + icono("pin") + "<span>Encarnación</span>" + icono("chevron-der") + "</button>" +
      '<a class="boton-icono" href="#/perfil" aria-label="Abrir mi perfil">' + icono("perfil") + "</a></header>" +
      '<div class="contenido"><h1 class="titulo-inicio" data-foco tabindex="-1">Lo que buscás,<br>más cerca.</h1>' +
      '<button type="button" class="campo-busqueda" data-accion="navegar" data-ruta="#/buscar">' + icono("buscar") + "<span>Productos, servicios y lugares</span></button>" +
      '<nav class="categorias" aria-label="Buscar por categoría">' +
      D.categorias.map((c) => '<a href="#/resultados?categoria=' + c.id + '"><span class="categoria-icono">' + icono(c.icono) + "</span><span>" + c.nombre + "</span></a>").join("") +
      "</nav>" +
      '<div class="fila-titulo"><h2>Descubrí cerca de vos</h2><a class="accion-enlace" href="#/resultados">Ver todo</a></div>' +
      '<ul class="rejilla-tarjetas">' + destacados.map((l) =>
        '<li><a class="tarjeta-lugar" href="#/lugar/' + l.id + '"><img src="' + l.foto + '" alt="" width="360" height="270"><span class="tarjeta-lugar-nombre">' + esc(l.nombre) + '</span><span class="tarjeta-lugar-meta">' + esc(l.rubro) + "<br>" + km(l.distancia) + "</span></a></li>").join("") + "</ul>" +
      '<a class="tarjeta-prompt" href="#/visitas">' + icono("visitas") + '<span class="tarjeta-prompt-cuerpo"><span class="tarjeta-prompt-titulo">¿Cómo fue tu última visita?</span><span class="tarjeta-prompt-texto">Contá tu experiencia en Mis visitas</span></span>' + icono("chevron-der") + "</a>" +
      "</div>";
  }

  function vistaBuscar(params) {
    const recientes = estado.busquedas;
    const inicial = params.get("q") || "";
    const listaRecientes = recientes.length
      ? '<ul class="lista-recientes">' + recientes.map((q) =>
        '<li><button type="button" class="reciente" data-accion="buscar-reciente" data-consulta="' + esc(q) + '">' +
        '<span class="reciente-icono">' + icono("reloj") + '</span><span class="reciente-cuerpo"><span class="reciente-consulta">' + esc(q) + '</span><span class="reciente-tipo">' + (esNombreLugar(q) ? "Nombre de lugar" : "Palabra clave") + "</span></span>" + icono("chevron-der") + "</button></li>").join("") + "</ul>"
      : vaciaHTML("reloj", "Todavía no hiciste búsquedas", "Acá van a aparecer para que las repitas más rápido.", []);
    return cabecera("Buscar") +
      '<div class="contenido"><form role="search" data-formulario="buscar" novalidate><div class="campo">' +
      '<label class="campo-etiqueta" for="consulta">¿Qué estás buscando?</label>' +
      '<div class="campo-entrada">' + icono("buscar") +
      '<input id="consulta" name="consulta" type="text" autocomplete="off" enterkeyhint="search" placeholder="Nombre, producto o palabra clave" value="' + esc(inicial) + '" aria-describedby="ayuda-consulta error-consulta">' +
      '<button type="button" class="boton-icono" data-accion="limpiar-consulta" aria-label="Borrar el texto escrito"' + (inicial ? "" : " hidden") + ">" + icono("cerrar") + "</button></div>" +
      '<p class="error-campo" id="error-consulta"></p><p class="ayuda" id="ayuda-consulta">Por ejemplo «frutas», «lomito» o «Gomería Aranda».</p></div>' +
      '<button class="boton boton--primario" type="submit">' + icono("buscar") + "Buscar</button></form>" +
      '<a class="tarjeta-prompt" href="#/agregar/1">' + icono("tienda") + '<span class="tarjeta-prompt-cuerpo"><span class="tarjeta-prompt-titulo">¿No encontrás el sitio que buscás?</span><span class="tarjeta-prompt-texto">Añadilo ahora mismo y lo revisamos para publicarlo.</span></span>' + icono("chevron-der") + "</a>" +
      '<div class="fila-titulo" style="margin-top:30px"><h2>Búsquedas recientes</h2>' +
      (recientes.length ? '<button type="button" class="boton boton--texto" data-accion="borrar-recientes" style="font-size:14px">Borrar todo</button>' : "") + "</div>" + listaRecientes +
      '<h2 class="titulo-seccion" style="margin-top:30px">Explorá por categoría</h2>' +
      '<div class="chips">' + D.categorias.map((c) => '<a class="chip" href="#/resultados?categoria=' + c.id + '">' + icono(c.icono) + c.nombre + "</a>").join("") + "</div>" +
      "</div>";
  }

  const FILTROS = [
    { id: "abierto", nombre: "Abierto ahora" },
    { id: "descuentos", nombre: "Con descuentos" },
    { id: "reintegros", nombre: "Con reintegros" },
    { id: "cerca", nombre: "A menos de 1 km" },
  ];

  function vistaResultados(params, rapido) {
    const consulta = (params.get("q") || "").trim();
    const categoria = params.get("categoria");
    const orden = params.get("orden") === "precio" ? "precio" : "cercano";
    const activos = (params.get("f") || "").split(",").filter((f) => FILTROS.some((x) => x.id === f));
    const titulo = consulta ? "Resultados para «" + esc(consulta) + "»" : categoria && categoriaPor(categoria) ? categoriaPor(categoria).nombre : "Todos los lugares";

    const enlaces = (cambio) => {
      const p = new URLSearchParams(params);
      Object.keys(cambio).forEach((k) => {
        if (cambio[k]) p.set(k, cambio[k]);
        else p.delete(k);
      });
      const texto = p.toString();
      return "#/resultados" + (texto ? "?" + texto : "");
    };

    const html = cabecera(titulo, { volver: true }) +
      '<div class="contenido">' +
      '<p class="ayuda" style="margin:0 0 4px">' + (consulta ? '<a class="accion-enlace" href="#/buscar?q=' + encodeURIComponent(consulta) + '">Cambiar la búsqueda</a>' : '<a class="accion-enlace" href="#/buscar">Buscar por nombre o producto</a>') + "</p>" +
      '<div class="fila-orden"><div class="segmento" role="group" aria-label="Ordenar los resultados">' +
      '<button type="button" data-accion="orden" data-valor="cercano" aria-pressed="' + (orden === "cercano") + '">Más cercano</button>' +
      '<button type="button" data-accion="orden" data-valor="precio" aria-pressed="' + (orden === "precio") + '">El mejor precio</button></div></div>' +
      '<div class="chips" role="group" aria-label="Filtrar los resultados">' + FILTROS.map((f) =>
        '<button type="button" class="chip" data-accion="filtro" data-valor="' + f.id + '" aria-pressed="' + (activos.indexOf(f.id) !== -1) + '">' + (activos.indexOf(f.id) !== -1 ? icono("check") : "") + f.nombre + "</button>").join("") + "</div>" +
      '<p class="ayuda">Podés combinar varios filtros.' + (activos.length ? ' <button type="button" class="accion-enlace" data-accion="limpiar-filtros" style="font-size:14px">Quitar los filtros</button>' : "") + "</p>" +
      '<p class="cantidad-resultados" id="cantidad" aria-live="polite">' + (rapido ? "" : spinnerHTML() + "Buscando lugares en Encarnación…") + "</p>" +
      '<ul class="lista-resultados" id="resultados-lista"' + (rapido ? "" : ' aria-busy="true"') + ">" + (rapido ? "" : esqueletos(3)) + "</ul>" +
      "</div>";

    trasPintar = () => {
      const lista = document.getElementById("resultados-lista");
      const cantidad = document.getElementById("cantidad");
      if (!lista) return;
      const llenar = () => {
        let lugares = consulta ? buscarLugares(consulta) : D.lugares.slice();
        if (categoria) lugares = lugares.filter((l) => l.categoria === categoria);
        if (activos.indexOf("abierto") !== -1) lugares = lugares.filter(abiertoAhora);
        if (activos.indexOf("descuentos") !== -1) lugares = lugares.filter((l) => l.beneficios.indexOf("descuento") !== -1);
        if (activos.indexOf("reintegros") !== -1) lugares = lugares.filter((l) => l.beneficios.indexOf("reintegro") !== -1);
        if (activos.indexOf("cerca") !== -1) lugares = lugares.filter((l) => l.distancia <= 1000);
        lugares.sort((a, b) => (orden === "precio" ? a.rango - b.rango || a.distancia - b.distancia : a.distancia - b.distancia));
        lista.removeAttribute("aria-busy");
        if (cantidad) cantidad.textContent = lugares.length === 1 ? "1 lugar en Encarnación" : lugares.length + " lugares en Encarnación";
        if (!lugares.length) {
          lista.innerHTML = '<li>' + vaciaHTML("buscar", consulta ? "No encontramos lugares para «" + consulta + "»" : "No hay lugares con esos filtros",
            "Revisá la ortografía o probá con una palabra más general, como «frutas» o «servicio». También podés quitar algunos filtros.",
            consulta
              ? ['<a class="boton boton--primario" href="#/buscar?q=' + encodeURIComponent(consulta) + '">Cambiar la búsqueda</a>', '<a class="boton boton--secundario" href="#/agregar/1?nombre=' + encodeURIComponent(consulta) + '">¿El lugar existe? Añadilo a Ubika</a>']
              : ['<button type="button" class="boton boton--primario" data-accion="limpiar-filtros">Quitar los filtros</button>', '<a class="boton boton--secundario" href="#/resultados">Ver todos los lugares</a>']) + "</li>";
          registrar("sin-resultados", { consulta: consulta, filtros: activos.join(",") });
          return;
        }
        lista.innerHTML = lugares.map(tarjetaResultado).join("");
      };
      if (rapido) llenar();
      else {
        const token = tokenPeticion;
        setTimeout(() => {
          if (token === tokenPeticion) llenar();
        }, 650);
      }
    };
    return html;
  }

  function panelInfo(lugar) {
    const avisos = estado.reportes.filter((r) => r.lugarId === lugar.id).length;
    const filas = esTodoElDia(lugar.horario)
      ? '<tr><th scope="row">Todos los días</th><td>Abierto las 24 horas</td></tr>'
      : '<tr><th scope="row">Lunes a viernes</th><td>' + hora(lugar.horario.sem[0]) + " – " + hora(lugar.horario.sem[1]) + "</td></tr>" +
        '<tr><th scope="row">Sábado</th><td>' + (lugar.horario.sab ? hora(lugar.horario.sab[0]) + " – " + hora(lugar.horario.sab[1]) : "Cerrado") + "</td></tr>" +
        '<tr><th scope="row">Domingo</th><td>' + (lugar.horario.dom ? hora(lugar.horario.dom[0]) + " – " + hora(lugar.horario.dom[1]) : "Cerrado") + "</td></tr>";
    return '<section class="panel">' +
      '<h2 class="subtitulo" data-foco tabindex="-1">Qué vas a encontrar</h2><p class="parrafo">' + esc(lugar.descripcion) + "</p>" +
      '<div class="chips ajustar">' + lugar.claves.map((c) => '<a class="chip" href="#/resultados?q=' + encodeURIComponent(c) + '">' + esc(c) + "</a>").join("") + "</div>" +
      '<h2 class="subtitulo">Horario</h2><table class="horario"><tbody>' + filas + "</tbody></table>" +
      '<h2 class="subtitulo">Precios</h2><p class="parrafo">Rango de precios: <strong>' + RANGOS[lugar.rango] + "</strong></p>" +
      '<p class="parrafo parrafo--suave">Precio de referencia: ' + esc(lugar.precioRef) + '.</p><a class="accion-enlace" href="#/lugar/' + lugar.id + '?pestana=productos&foco=panel">Ver todos los productos con su precio' + icono("chevron-der") + "</a>" +
      '<h2 class="subtitulo">Contacto y ubicación</h2><p class="parrafo">' + esc(lugar.direccion) + ", Encarnación.</p>" +
      '<div class="contacto-botones">' +
      '<a href="tel:' + lugar.telefono + '" data-accion="llamar" data-lugar="' + lugar.id + '">' + icono("telefono") + "Llamar</a>" +
      (lugar.whatsapp ? '<a href="https://wa.me/' + lugar.whatsapp.replace(/\D/g, "") + '" target="_blank" rel="noopener" data-accion="whatsapp" data-lugar="' + lugar.id + '">' + icono("whatsapp") + "WhatsApp</a>" : "") +
      "</div>" +
      (lugar.instagram ? '<p class="parrafo parrafo--suave" style="margin-top:12px">Instagram: ' + esc(lugar.instagram) + "</p>" : "") +
      '<h2 class="subtitulo">Sobre estos datos</h2>' +
      '<div class="nota-datos">' + icono("check") + "<div><p>Actualizado por " + esc(lugar.actualizado.origen) + " " + esc(lugar.actualizado.hace) + ".</p>" +
      '<p><a href="#/reportar/' + lugar.id + '">¿Algún dato está mal? Avisanos para revisarlo</a></p></div></div>' +
      (avisos ? '<div class="aviso-revision">' + icono("alerta") + "<div><strong>" + avisos + (avisos === 1 ? " aviso de datos desactualizados" : " avisos de datos desactualizados") + " en revisión.</strong><br>Recibimos un reporte sobre este lugar y estamos verificándolo con el local.</div></div>" : "") +
      "</section>";
  }

  function panelProductos(lugar) {
    return '<section class="panel">' +
      '<h2 class="subtitulo" data-foco tabindex="-1">Productos y precios</h2>' +
      '<p class="parrafo parrafo--suave" style="margin-bottom:6px">Precios de referencia informados por ' + esc(lugar.actualizado.origen) + " " + esc(lugar.actualizado.hace) + ".</p>" +
      '<ul class="lista-precios">' + lugar.productos.map((p) => "<li><span>" + esc(p.nombre) + "</span><strong>" + gs(p.precio) + "</strong></li>").join("") + "</ul>" +
      '<a class="accion-enlace" href="#/reportar/' + lugar.id + '?motivo=precio">' + icono("bandera") + "¿Un precio no coincide con el del local?</a>" +
      "</section>";
  }

  function panelOfertas(lugar) {
    return '<section class="panel"><h2 class="subtitulo" data-foco tabindex="-1">Ofertas vigentes</h2>' +
      (lugar.ofertas.length
        ? lugar.ofertas.map((o) => '<div class="tarjeta-ficha"><div class="tarjeta-ficha-cabecera"><span class="tarjeta-ficha-autor">' + icono("etiqueta") + " " + esc(o.titulo) + '</span></div><p class="tarjeta-ficha-texto" style="margin-top:0">' + esc(o.detalle) + "</p></div>").join("")
        : '<p class="parrafo parrafo--suave">Este lugar no tiene ofertas publicadas ahora. Las que sume van a aparecer acá.</p>') +
      '<p class="ayuda" style="margin-top:14px">' + (lugar.beneficios.indexOf("descuento") !== -1 ? "Además, este lugar ofrece descuentos." : "") +
      (lugar.beneficios.indexOf("reintegro") !== -1 ? " Además, este lugar ofrece reintegros." : "") + "</p></section>";
  }

  function vistaLugar(lugar, params) {
    const pestannas = ["info", "productos", "ofertas", "resenas"];
    const pestana = pestannas.indexOf(params.get("pestana")) !== -1 ? params.get("pestana") : "info";
    const guardado = estado.guardados.indexOf(lugar.id) !== -1;
    const visitado = estado.visitas.some((v) => v.lugarId === lugar.id);
    const cal = calificacion(lugar);
    const abierto = abiertoAhora(lugar);
    const propia = estado.resenas.filter((r) => r.lugarId === lugar.id).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    const destacada = params.get("propia");

    const listaResenas = propia.map((r) =>
      '<article class="tarjeta-ficha tarjeta-ficha--propia' + (r.id === destacada ? " resena-destacada" : "") + '"' + (r.id === destacada ? ' data-foco tabindex="-1"' : "") + ">" +
      '<div class="tarjeta-ficha-cabecera"><span class="tarjeta-ficha-autor">Tu reseña</span><span class="tarjeta-ficha-fecha">' + haceTexto(r.fecha) + "</span></div>" +
      estrellasHTML(r.estrellas) + '<p class="tarjeta-ficha-texto">' + esc(r.texto) + "</p>" +
      (r.producto ? '<p class="tarjeta-ficha-producto">Producto o servicio: ' + esc(r.producto) + "</p>" : "") +
      '<div class="resena-acciones">' + botonEliminarResena(r.id) + "</div></article>").join("") +
      lugar.resenas.map((r) =>
        '<article class="tarjeta-ficha"><div class="tarjeta-ficha-cabecera"><span class="tarjeta-ficha-autor">' + esc(r.autor) + '</span><span class="tarjeta-ficha-fecha">' + esc(r.hace) + "</span></div>" +
        estrellasHTML(r.estrellas) + '<p class="tarjeta-ficha-texto">' + esc(r.texto) + "</p></article>").join("");

    const paneles = {
      info: panelInfo(lugar),
      productos: panelProductos(lugar),
      ofertas: panelOfertas(lugar),
      resenas: '<section class="panel"><h2 class="subtitulo" data-foco tabindex="-1">Reseñas del lugar</h2>' +
        '<div class="resena-resumen"><strong>' + cal.media.toFixed(1).replace(".", ",") + "</strong>" + estrellasHTML(cal.media) + "<span>" + cal.n + (cal.n === 1 ? " reseña" : " reseñas") + "</span></div>" +
        '<p class="parrafo parrafo--suave" style="margin-bottom:14px">¿Ya probaste algo de acá? Tu experiencia ayuda a otras personas a elegir mejor.</p>' +
        '<a class="boton boton--primario" href="#/resena/' + lugar.id + '">Escribir una reseña</a>' +
        (listaResenas ? '<div style="margin-top:18px">' + listaResenas + "</div>" : vaciaHTML("estrella", "Todavía no hay reseñas", "Después de aprobar el lugar, las personas van a poder contar cómo fue su experiencia.", [])) +
        "</section>",
    };

    const enlaces = pestannas.map((p) => '<a href="#/lugar/' + lugar.id + "?pestana=" + p + "&foco=panel" + '"' + (p === pestana ? ' aria-current="page"' : "") + ">" +
      (p === "resenas" ? "Reseñas (" + cal.n + ")" : p === "info" ? "Info" : p === "productos" ? "Productos" : "Ofertas") + "</a>").join("");

    return "<article>" +
      '<figure class="portada"><img src="' + lugar.foto + '" alt="' + esc(lugar.alt) + '" width="720" height="450">' +
      '<div class="portada-acciones">' +
      '<button type="button" class="boton-icono boton-flotante" data-accion="volver" aria-label="Volver atrás">' + icono("flecha-izq") + "</button>" +
      '<button type="button" class="boton-icono boton-flotante" data-accion="guardar" data-lugar="' + lugar.id + '" aria-pressed="' + guardado + '" aria-label="' + (guardado ? "Quitar de guardados: " : "Guardar ") + esc(lugar.nombre) + '">' + icono("guardados") + "</button>" +
      "</div></figure>" +
      '<div class="ficha-cuerpo"><h1 class="ficha-nombre"' + (pestana === "info" ? ' data-foco tabindex="-1"' : "") + ">" + esc(lugar.nombre) + "</h1>" +
      '<p class="ficha-rubro">' + esc(lugar.rubro) + '</p>' +
      '<p class="ficha-ubicacion">' + icono("pin") + "Encarnación · " + km(lugar.distancia) + " de vos</p>" +
      '<ul class="datos-clave">' +
      '<li class="dato-clave">' + icono("reloj") + "<span><span class=\"" + (abierto || esTodoElDia(lugar.horario) ? "estado-abierto" : "estado-cerrado") + '">' + estadoAbierto(lugar) + "</span></span></li>" +
      '<li class="dato-clave">' + icono("etiqueta") + "<span><strong>Precio de referencia</strong><br>" + esc(lugar.precioRef) + "</span></li>" +
      '<li class="dato-clave">' + icono("estrella") + "<span><strong>" + (cal.n ? cal.media.toFixed(1).replace(".", ",") + " de 5" : "Sin reseñas todavía") + "</strong><br>" + cal.n + (cal.n === 1 ? " reseña" : " reseñas") + "</span></li>" +
      '<li class="dato-clave dato-clave--aviso"><a class="enlace-dato" href="#/reportar/' + lugar.id + '">' + icono("bandera") + "<span>¿Algún dato está mal? Avisanos</span></a></li>" +
      "</ul>" +
      '<div class="acciones-rapidas">' +
      '<a href="' + mapsUrl(lugar) + '" target="_blank" rel="noopener" data-accion="como-llegar" data-lugar="' + lugar.id + '">' + icono("pin") + "Cómo llegar</a>" +
      '<button type="button" data-accion="visita" data-lugar="' + lugar.id + '" aria-pressed="' + visitado + '">' + icono("check") + (visitado ? "Ya fuiste" : "Ya fui") + "</button>" +
      '<button type="button" data-accion="compartir" data-lugar="' + lugar.id + '">' + icono("compartir") + "Compartir</button>" +
      "</div>" +
      '<nav class="pestannas" aria-label="Secciones del lugar">' + enlaces + "</nav>" + paneles[pestana] +
      "</div></article>";
  }

  function vistaResena(lugar, params) {
    const visita = estado.visitas.filter((v) => v.lugarId === lugar.id).sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0];
    const productoElegido = params.get("producto") || "";
    return cabecera("Escribir reseña", { volver: true, cerrar: "#/visitas" }) +
      '<div class="contenido">' +
      '<div class="resumen-lugar"><img src="' + lugar.foto + '" alt="" width="60" height="60"><div><p class="resumen-lugar-nombre">' + esc(lugar.nombre) + '</p><p class="resumen-lugar-meta">' + esc(lugar.rubro) + (visita ? " · visita de " + haceTexto(visita.fecha) : "") + '</p></div></div>' +
      '<form data-formulario="resena" data-lugar="' + lugar.id + '" novalidate>' +
      '<fieldset style="border:0;padding:0;margin:0 0 6px"><legend class="campo-etiqueta">¿Cómo fue tu visita?</legend>' +
      '<p class="ayuda" id="ayuda-estrellas" style="margin:-4px 0 8px;text-align:center">Tocá una estrella para calificar. La calificación es obligatoria.</p>' +
      '<div class="estrellas-grupo" id="estrellas-grupo" role="radiogroup" aria-label="Calificación de 1 a 5 estrellas" aria-describedby="ayuda-estrellas error-estrellas">' +
      [1, 2, 3, 4, 5].map((n) => '<label class="estrella"><input class="sr-only" type="radio" name="estrellas" value="' + n + '"><span class="sr-only">' + n + " de 5 estrellas</span>" + icono("estrella") + "</label>").join("") +
      "</div><p class=\"valoracion-texto\" id=\"valoracion-texto\" aria-hidden=\"true\"></p></fieldset>" +
      '<p class="error-campo" id="error-estrellas"></p>' +
      '<div class="campo"><label class="campo-etiqueta" for="texto">Tu experiencia</label>' +
      '<textarea id="texto" name="texto" maxlength="400" aria-describedby="ayuda-texto contador-texto error-texto" placeholder="Contá qué te gustó o qué podría mejorar."></textarea>' +
      '<p class="contador" id="contador-texto">0 de 400 caracteres</p>' +
      '<p class="error-campo" id="error-texto"></p><p class="ayuda" id="ayuda-texto">Escribí al menos 20 caracteres. No incluyas datos personales.</p></div>' +
      '<div class="campo"><label class="campo-etiqueta" for="producto">¿Qué probaste? <span class="parrafo--suave" style="font-weight:400">(opcional)</span></label>' +
      '<div class="campo-entrada campo-entrada--select"><select id="producto" name="producto"><option value="">Elegí un producto o servicio</option>' +
      lugar.productos.map((p) => '<option value="' + esc(p.nombre) + '"' + (p.nombre === productoElegido ? " selected" : "") + ">" + esc(p.nombre) + "</option>").join("") + "</select>" + icono("chevron-der") + "</div>" +
      '<p class="ayuda">Ayuda a otras personas a saber qué pedir.</p></div>' +
      '<div class="campo"><span class="campo-etiqueta">Foto <span class="parrafo--suave" style="font-weight:400">(opcional)</span></span>' +
      '<div class="zona-fotos" id="zona-fotos"><label class="entrada-fotos">' + icono("camara") + "<span>Agregar una foto</span>" +
      '<input type="file" accept="image/*" id="foto" aria-describedby="ayuda-foto"></label></div>' +
      '<p class="ayuda" id="ayuda-foto">En esta demo la foto solo se muestra como vista previa y no se guarda.</p></div>' +
      '<p class="ayuda" style="margin-bottom:16px">Tu reseña se publica en la ficha de ' + esc(lugar.nombre) + ".</p>" +
      '<button class="boton boton--primario" type="submit">Publicar reseña</button></form></div>';
  }

  function vistaResenaLista(id) {
    const resena = estado.resenas.find((r) => r.id === id);
    if (!resena) return vistaNoEncontrada();
    const lugar = lugarPor(resena.lugarId);
    return cabecera("Reseña publicada", { volver: true, cerrar: "#/visitas" }) +
      '<div class="contenido confirmacion"><div class="confirmacion-icono">' + icono("check") + "</div>" +
      '<h1 data-foco tabindex="-1">¡Gracias por tu reseña!</h1><p class="confirmacion-sub">Ya está publicada en la ficha de ' + esc(lugar.nombre) + '.</p>' +
      '<div class="confirmacion-cuerpo"><article class="tarjeta-ficha tarjeta-ficha--propia"><div class="tarjeta-ficha-cabecera"><span class="tarjeta-ficha-autor">' + esc(lugar.nombre) + '</span><span class="tarjeta-ficha-fecha">Recién publicado</span></div>' +
      estrellasHTML(resena.estrellas) + '<p class="tarjeta-ficha-texto">' + esc(resena.texto) + '</p>' +
      (resena.producto ? '<p class="tarjeta-ficha-producto">Producto o servicio: ' + esc(resena.producto) + "</p>" : "") + "</article>" +
      '<p class="ayuda" style="margin-top:14px">Podés leerla y compartirla desde la ficha del lugar. El lugar sigue en Mis visitas para que lo vuelvas a encontrar.</p></div>' +
      '<div class="confirmacion-acciones"><a class="boton boton--secundario" href="#/lugar/' + lugar.id + "?pestana=resenas&propia=" + resena.id + '">Ver la reseña en la ficha</a>' +
      '<a class="boton boton--primario" href="#/visitas">Volver a Mis visitas</a></div></div>';
  }

  const MOTIVOS = [
    { id: "precio", nombre: "Un precio no coincide" },
    { id: "horario", nombre: "El horario no coincide" },
    { id: "cerrado", nombre: "El lugar cerró o no existe más" },
    { id: "contacto", nombre: "El teléfono o el contacto cambió" },
    { id: "direccion", nombre: "La dirección está mal" },
    { id: "otro", nombre: "Otro dato" },
  ];

  function vistaReportar(lugar, params) {
    const elegido = MOTIVOS.some((m) => m.id === params.get("motivo")) ? params.get("motivo") : "";
    return cabecera("Avisar sobre un dato", { volver: true, cerrar: "#/lugar/" + lugar.id }) +
      '<div class="contenido"><div class="resumen-lugar"><img src="' + lugar.foto + '" alt="" width="60" height="60"><div><p class="resumen-lugar-nombre">' + esc(lugar.nombre) + '</p><p class="resumen-lugar-meta">' + esc(lugar.rubro) + "</p></div></div>" +
      '<p class="parrafo" style="margin-bottom:18px">Contanos qué dato no coincide con lo que pasó cuando fuiste. Lo revisamos con el local y, mientras tanto, avisamos a otras personas.</p>' +
      '<form data-formulario="reportar" data-lugar="' + lugar.id + '" novalidate>' +
      '<fieldset style="border:0;padding:0;margin:0"><legend class="campo-etiqueta">¿Qué dato está mal?</legend>' +
      '<div class="grupo-opciones">' + MOTIVOS.map((m) =>
        '<label class="opcion"><input class="sr-only" type="radio" name="motivo" value="' + m.id + '"' + (m.id === elegido ? " checked" : "") + '><span>' + m.nombre + "</span>" + icono("check") + "</label>").join("") +
      '</div><p class="error-campo" id="error-motivo"></p></fieldset>' +
      '<div class="campo" style="margin-top:20px"><label class="campo-etiqueta" for="comentario">¿Qué pasó exactamente? <span class="parrafo--suave" style="font-weight:400">(opcional)</span></label>' +
      '<textarea id="comentario" name="comentario" maxlength="300" aria-describedby="contador-comentario error-comentario" placeholder="Por ejemplo: «En la app figura Gs. 8.000 y me cobraron Gs. 11.000»." style="min-height:104px"></textarea>' +
      '<p class="contador" id="contador-comentario">0 de 300 caracteres</p><p class="error-campo" id="error-comentario"></p></div>' +
      '<button class="boton boton--primario" type="submit">' + icono("bandera") + "Enviar aviso</button>" +
      '<p class="ayuda" style="margin-top:12px">No hace falta que dejes tus datos. El aviso se revisa antes de cambiar la información del lugar.</p></form></div>';
  }

  function vistaReporteListo(id) {
    const reporte = estado.reportes.find((r) => r.id === id);
    if (!reporte) return vistaNoEncontrada();
    const lugar = lugarPor(reporte.lugarId);
    const motivo = MOTIVOS.find((m) => m.id === reporte.motivo);
    return cabecera("Aviso enviado", { volver: true, cerrar: "#/lugar/" + lugar.id }) +
      '<div class="contenido confirmacion"><div class="confirmacion-icono">' + icono("bandera") + "</div>" +
      '<h1 data-foco tabindex="-1">Gracias por avisar</h1><p class="confirmacion-sub">Recibimos tu aviso sobre ' + esc(lugar.nombre) + ".</p>" +
      '<div class="confirmacion-cuerpo"><article class="tarjeta-ficha"><div class="tarjeta-ficha-cabecera"><span class="tarjeta-ficha-autor">Lo que avisaste</span><span class="tarjeta-ficha-fecha">Recién enviado</span></div>' +
      '<p class="tarjeta-ficha-texto" style="margin-top:0">' + esc(motivo ? motivo.nombre : "Otro dato") + (reporte.comentario ? "<br>«" + esc(reporte.comentario) + "»" : "") + "</p></article>" +
      '<h2 class="subtitulo">¿Qué pasa ahora?</h2><ul class="cronologia">' +
      "<li>" + cronologiaIcono("check") + "<div><strong>Recibimos tu aviso.</strong><span>La información se envió correctamente.</span></div></li>" +
      "<li>" + cronologiaIcono("reloj") + "<div><strong>Lo revisamos con el local.</strong><span>Comprobamos el dato que no coincide.</span></div></li>" +
      "<li>" + cronologiaIcono("alerta") + "<div><strong>Avisamos mientras tanto.</strong><span>La ficha del lugar muestra que hay un aviso en revisión.</span></div></li></ul></div>" +
      '<div class="confirmacion-acciones"><a class="boton boton--primario" href="#/lugar/' + lugar.id + '">Volver al lugar</a><a class="boton boton--secundario" href="#/inicio">Volver al inicio</a></div></div>';
  }

  function vistaVisitas(params) {
    const filtro = params.get("f") === "sin" ? "sin" : "todas";
    const visitas = estado.visitas.slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    const visibles = visitas.filter((v) => filtro === "todas" || !estado.resenas.some((r) => r.id === v.resenaId));
    const enlaces = '<div class="segmento" role="group" aria-label="Filtrar las visitas">' +
      '<a href="#/visitas" aria-current="' + (filtro === "todas") + '">Todas</a><a href="#/visitas?f=sin" aria-current="' + (filtro === "sin") + '">Sin reseña</a></div>';
    const cuerpo = visitas.length
      ? (visibles.length ? visibles.map(tarjetaVisita).join("") : vaciaHTML("check", "No te quedan visitas sin reseña", "Ya contaste todas tus visitas. Cuando vayas a un lugar nuevo, marcá «Ya fui» en su ficha.", []))
      : vaciaHTML("visitas", "Todavía no registraste visitas", "Cuando vayas a un lugar, marcá «Ya fui» en su ficha para acordarte después y contar cómo fue.",
        ['<a class="boton boton--primario" href="#/resultados">Buscar lugares</a>', '<button type="button" class="boton boton--secundario" data-accion="navegar" data-ruta="#/agregar-visita">Agregar una visita</button>']);
    return '<header class="cabecera cabecera--limpia"><h1 class="cabecera-titulo" data-foco tabindex="-1">Mis visitas</h1>' +
      '<button type="button" class="boton-icono" data-accion="navegar" data-ruta="#/agregar-visita" aria-label="Agregar una visita" style="background:var(--claro);color:var(--oscuro)">' + icono("mas") + "</button></header>" +
      '<div class="contenido"><p class="ayuda" style="margin:0 0 16px">Tus experiencias, en un solo lugar.</p>' + enlaces +
      '<h2 class="titulo-seccion">' + (filtro === "sin" ? "Visitas sin reseña" : visitas.some((v) => haceTexto(v.fecha) === "hoy" || haceTexto(v.fecha) === "ayer") ? "Últimas visitas" : "Visitas") + "</h2>" +
      cuerpo + "</div>";
  }

  function vistaAgregarVisita() {
    return cabecera("Agregar una visita", { volver: true, cerrar: "#/visitas" }) +
      '<div class="contenido"><p class="ayuda" style="margin:0 0 14px">¿A cuál de estos lugares fuiste?</p>' +
      '<div class="campo"><div class="campo-entrada">' + icono("buscar") + '<input id="filtrar-visita" type="text" autocomplete="off" placeholder="Buscar el lugar" aria-label="Buscar el lugar que visitaste"></div></div>' +
      '<ul class="lista-resultados" id="lista-visitas">' + D.lugares.slice().sort((a, b) => a.distancia - b.distancia).map((l) =>
        '<li><article class="resultado"><img class="resultado-foto" src="' + l.foto + '" alt="" width="104" height="112" loading="lazy"><div class="resultado-cuerpo">' +
        '<h2 class="resultado-nombre">' + esc(l.nombre) + '</h2><p class="resultado-rubro">' + esc(l.rubro) + " · " + km(l.distancia) + '</p>' +
        '<div class="resultado-pie"><button type="button" class="boton boton--secundario" style="min-height:44px" data-accion="visita" data-lugar="' + l.id + '">' + icono("check") + "Ya fui</button></div></div></article></li>").join("") + "</ul></div>";
  }

  function vistaGuardados() {
    const lugares = estado.guardados.map(lugarPor).filter(Boolean);
    const cuerpo = lugares.length
      ? lugares.map((l) => '<article class="tarjeta-item"><img class="tarjeta-item-foto" src="' + l.foto + '" alt="" width="720" height="405">' +
        '<button type="button" class="boton-icono boton-flotante tarjeta-item-guardar" data-accion="guardar" data-lugar="' + l.id + '" aria-pressed="true" aria-label="Quitar de guardados: ' + esc(l.nombre) + '" style="color:var(--primario)">' + icono("guardados") + "</button>" +
        '<div class="tarjeta-item-cuerpo tarjeta-item-cuerpo--con-icono"><a class="tarjeta-item-enlace" href="#/lugar/' + l.id + '"><span class="tarjeta-item-nombre">' + esc(l.nombre) + '</span></a>' +
        '<span class="tarjeta-item-meta" style="display:block">' + esc(l.rubro) + " · " + km(l.distancia) + "</span>" + icono("chevron-der") + "</div></article>").join("")
      : vaciaHTML("guardados", "Todavía no guardaste lugares", "Cuando encuentres un lugar que te interese, tocá el marcador para tenerlo a mano después.",
        ['<a class="boton boton--primario" href="#/resultados">Explorar lugares</a>']);
    return '<header class="cabecera cabecera--limpia"><h1 class="cabecera-titulo" data-foco tabindex="-1">Guardados</h1></header>' +
      '<div class="contenido"><p class="ayuda" style="margin:0 0 6px">Tus próximos descubrimientos.</p><h2 class="titulo-seccion">' + lugares.length + (lugares.length === 1 ? " lugar" : " lugares") + "</h2>" + cuerpo +
      '<p class="ayuda" style="margin-top:22px">¿Buscás algo más? <a class="accion-enlace" href="#/resultados" style="font-size:14px">Explorar productos y servicios cerca de vos</a></p></div>';
  }

  function fila(href, iconoNombre, titulo, texto) {
    return '<a class="fila" href="' + href + '"><span class="fila-icono">' + icono(iconoNombre) + "</span><span><strong>" + titulo + "</strong><span>" + texto + "</span></span>" + icono("chevron-der") + "</a>";
  }

  function vistaPerfil() {
    return '<header class="cabecera cabecera--limpia"><h1 class="cabecera-titulo" data-foco tabindex="-1">Mi perfil</h1></header>' +
      '<div class="contenido"><p class="ayuda" style="margin:0 0 16px">Tu ciudad, a tu manera.</p>' +
      '<div class="tarjeta-ciudad">' + icono("pin") + "<div><span>Explorando en</span><strong>Encarnación</strong></div></div>" +
      '<div class="filas">' +
      fila("#/visitas", "visitas", "Mis visitas", estado.visitas.length + (estado.visitas.length === 1 ? " lugar que ya conocés" : " lugares que ya conocés")) +
      fila("#/mis-resenas", "estrella", "Mis reseñas", estado.resenas.length + (estado.resenas.length === 1 ? " experiencia compartida" : " experiencias compartidas")) +
      fila("#/guardados", "guardados", "Guardados", "Lugares para descubrir después") +
      fila("#/mis-sitios", "tienda", "Mis sitios", "Los que sumaste y su estado de revisión") +
      "</div>" +
      '<h2 class="titulo-seccion">Preferencias y ayuda</h2><div class="filas">' +
      fila("#/ajustes/notificaciones", "campana", "Notificaciones", "Qué avisos querés recibir") +
      fila("#/ajustes/privacidad", "escudo", "Privacidad", "Qué se guarda en tu dispositivo") +
      fila("#/ajustes/ayuda", "ayuda", "Ayuda y soporte", "Preguntas frecuentes sobre Ubika") +
      "</div></div>";
  }

  function vistaMisResenas(params) {
    const resenas = estado.resenas.slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    const destacada = params ? params.get("resena") : "";
    const cuerpo = resenas.length
      ? resenas.map((r) => {
        const l = lugarPor(r.lugarId);
        return '<article class="tarjeta-ficha' + (r.id === destacada ? " resena-destacada" : "") + '" id="r-' + r.id + '"' + (r.id === destacada ? ' data-foco tabindex="-1"' : "") + '><div class="tarjeta-ficha-cabecera"><a class="tarjeta-ficha-autor" href="#/lugar/' + l.id + '?pestana=resenas&propia=' + r.id + '">' + esc(l.nombre) + '</a><span class="tarjeta-ficha-fecha">' + haceTexto(r.fecha) + "</span></div>" +
          estrellasHTML(r.estrellas) + '<p class="tarjeta-ficha-texto">' + esc(r.texto) + "</p>" +
          '<div class="resena-acciones">' + botonEliminarResena(r.id) + "</div></article>";
      }).join("")
      : vaciaHTML("estrella", "Todavía no escribiste reseñas", "Contá cómo fue tu visita a un lugar: ayuda a otras personas a elegir mejor.",
        ['<a class="boton boton--primario" href="#/visitas">Ir a Mis visitas</a>']);
    return cabecera("Mis reseñas", { volver: true, cerrar: "#/perfil" }) +
      '<div class="contenido"><p class="ayuda" style="margin:0 0 16px">Las experiencias que compartiste.</p>' + cuerpo + "</div>";
  }

  function vistaMisSitios() {
    const sitios = estado.sitios.slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    const cuerpo = sitios.length
      ? sitios.map((s) => '<a class="tarjeta-item" href="#/sitio/' + s.id + '"><div class="tarjeta-item-cuerpo tarjeta-item-cuerpo--con-icono"><span class="tarjeta-item-nombre">' + esc(s.nombre) + '</span>' +
        '<span class="tarjeta-item-meta" style="display:block">' + esc(categoriaPor(s.categoria).nombre) + " · " + esc(s.direccion) + '</span>' +
        '<span class="estado-chip estado-chip--revision" style="margin-top:10px">' + icono("reloj") + "En revisión · " + haceTexto(s.fecha) + "</span></div>" + icono("chevron-der") + "</a>").join("")
      : vaciaHTML("tienda", "Todavía no sumaste sitios", "¿Conocés un comercio que no aparece en Ubika? Sumalo con sus datos de contacto para que otras personas lo encuentren.",
        ['<a class="boton boton--primario" href="#/agregar/1">Añadir un sitio</a>']);
    return '<header class="cabecera"><h1 class="cabecera-titulo" data-foco tabindex="-1">Mis sitios</h1>' +
      '<a class="boton-icono" href="#/agregar/1" aria-label="Añadir un sitio" style="background:var(--claro);color:var(--oscuro)">' + icono("mas") + "</a></header>" +
      '<div class="contenido"><p class="ayuda" style="margin:0 0 16px">Los sitios que sumaste y en qué está cada uno.</p>' + cuerpo +
      '<p class="ayuda" style="margin-top:22px">Los sitios nuevos se revisan antes de publicarse. En esta demo no se aprueban de forma automática.</p></div>';
  }

  /* ---------- Añadir sitio ---------- */

  let fotosPrevias = [];

  function nuevoBorrador(params) {
    return { nombre: (params && params.get("nombre")) || "", categoria: "", ofrece: "", rango: "", telefono: "", whatsapp: "", direccion: "", maps: "", instagram: "", facebook: "", confirmo: false };
  }

  function pasosHTML(activo) {
    const nombres = ["Datos del sitio", "Contacto y ubicación", "Fotos"];
    return '<div class="pasos">' + nombres.map((n, i) => '<div class="paso' + (i + 1 === activo ? " paso--activo" : i + 1 < activo ? " paso--hecho" : "") + '">Paso ' + (i + 1) + " de 3 · " + n + "</div>").join("") + "</div>" +
      '<p class="sr-only" aria-live="polite">Paso ' + activo + " de 3: " + nombres[activo - 1] + "</p>";
  }

  function campoTexto(id, etiqueta, valor, opciones) {
    const o = opciones || {};
    return '<div class="campo"><label class="campo-etiqueta" for="' + id + '">' + etiqueta + (o.opcional ? ' <span class="parrafo--suave" style="font-weight:400">(opcional)</span>' : "") + "</label>" +
      '<input id="' + id + '" name="' + id + '" type="' + (o.tipo || "text") + '" value="' + esc(valor) + '"' + (o.placeholder ? ' placeholder="' + o.placeholder + '"' : "") + (o.autocomplete ? ' autocomplete="' + o.autocomplete + '"' : "") +
      ' aria-describedby="ayuda-' + id + ' error-' + id + '"' + (o.entrada ? "" : "") + ">" +
      '<p class="error-campo" id="error-' + id + '"></p>' + (o.ayuda ? '<p class="ayuda" id="ayuda-' + id + '">' + o.ayuda + "</p>" : "") + "</div>";
  }

  function vistaAgregar(paso, params) {
    if (paso !== "revisar" && (Number(paso) < 1 || Number(paso) > 3)) return vistaNoEncontrada();
    if (!estado.borrador) {
      estado.borrador = nuevoBorrador(params);
      guardar();
    }
    const b = estado.borrador;
    if (paso === "revisar") {
      return vistaRevisar(b);
    }
    const n = Number(paso);
    let cuerpo = "";
    if (n === 1) {
      cuerpo = '<form data-formulario="paso" data-paso="1" novalidate>' +
        campoTexto("nombre", "Nombre del sitio", b.nombre, { ayuda: "Tal como lo conocen tus clientes.", autocomplete: "off" }) +
        '<div class="campo"><span class="campo-etiqueta" id="etiqueta-categoria">Categoría del sitio</span>' +
        '<div class="grupo-opciones" role="radiogroup" aria-labelledby="etiqueta-categoria" aria-describedby="error-categoria">' +
        D.categorias.map((c) => '<label class="opcion"><input class="sr-only" type="radio" name="categoria" value="' + c.id + '"' + (b.categoria === c.id ? " checked" : "") + "><span>" + c.nombre + "</span>" + icono("check") + "</label>").join("") +
        "</div><p class=\"error-campo\" id=\"error-categoria\"></p><p class=\"ayuda\">Según la categoría, la ficha muestra distintos datos.</p></div>" +
        campoTexto("ofrece", "Qué ofrece", b.ofrece, { ayuda: "Productos o servicios en una línea.", placeholder: "Por ejemplo: frutas, verduras y pedidos por WhatsApp" }) +
        '<div class="campo"><span class="campo-etiqueta" id="etiqueta-rango">Rango de precios <span class="parrafo--suave" style="font-weight:400">(opcional)</span></span>' +
        '<div class="grupo-opciones grupo-opciones--tres" role="radiogroup" aria-labelledby="etiqueta-rango">' +
        [[1, "Económico ($)"], [2, "Medio ($$)"], [3, "Alto ($$$)"]].map((r) => '<label class="opcion"><input class="sr-only" type="radio" name="rango" value="' + r[0] + '"' + (String(b.rango) === String(r[0]) ? " checked" : "") + "><span>" + r[1] + "</span>" + icono("check") + "</label>").join("") +
        "</div></div>" +
        '<button class="boton boton--primario" type="submit">Continuar</button></form>';
    } else if (n === 2) {
      cuerpo = '<form data-formulario="paso" data-paso="2" novalidate>' +
        campoTexto("telefono", "Teléfono", b.telefono, { ayuda: "Incluí el código de país, por ejemplo +595 971 000 000.", tipo: "tel", autocomplete: "tel" }) +
        campoTexto("whatsapp", "WhatsApp", b.whatsapp, { ayuda: "Puede ser el mismo número que el teléfono.", tipo: "tel", opcional: true, autocomplete: "tel" }) +
        campoTexto("direccion", "Dirección o referencia", b.direccion, { ayuda: "Indicá la calle o un punto de referencia.", placeholder: "Zona centro, Encarnación" }) +
        campoTexto("maps", "Enlace de Google Maps", b.maps, { ayuda: "Podés pegar el enlace que compartes desde la app de Maps.", tipo: "url", opcional: true, autocomplete: "off", placeholder: "https://maps.app.goo.gl/…", entrada: true }) +
        campoTexto("instagram", "Instagram", b.instagram, { tipo: "text", opcional: true, autocomplete: "off", placeholder: "@nombredellocal" }) +
        campoTexto("facebook", "Facebook", b.facebook, { tipo: "text", opcional: true, autocomplete: "off", placeholder: "facebook.com/nombredellocal" }) +
        '<button class="boton boton--primario" type="submit">Continuar</button></form>';
    } else {
      cuerpo = '<form data-formulario="paso" data-paso="3" novalidate>' +
        '<div class="campo"><span class="campo-etiqueta" id="etiqueta-fotos">Fotos del lugar <span class="parrafo--suave" style="font-weight:400">(opcional)</span></span>' +
        '<div class="zona-fotos" id="zona-fotos"><label class="entrada-fotos">' + icono("camara") + "<span>Agregar hasta 3 fotos</span>" +
        '<input type="file" accept="image/*" id="foto" multiple aria-labelledby="etiqueta-fotos" aria-describedby="ayuda-foto"></label></div>' +
        '<p class="ayuda" id="ayuda-foto">En esta demo las fotos solo se muestran como vista previa y no se guardan. También podés sumarlas después.</p></div>' +
        '<label class="casilla"><input type="checkbox" id="confirmo" aria-describedby="error-confirmo"><span>Confirmo que el lugar existe y que esta información es correcta.</span></label>' +
        '<p class="error-campo" id="error-confirmo"></p>' +
        '<button class="boton boton--primario" type="submit" style="margin-top:20px">Revisar los datos</button></form>';
    }
    return cabecera("Añadir sitio", { volver: true, cerrar: "#/inicio", cerrarAccion: "descartar-borrador" }) + '<div class="contenido">' + pasosHTML(n) + cuerpo + "</div>";
  }

  function fotoSitio(sitio) {
    const c = categoriaPor(sitio.categoria);
    return '<div class="icono-casilla" style="width:96px;height:96px">' + icono(c.icono) + "</div>";
  }

  function cronologiaIcono(nombre) {
    return '<span class="cronologia-icono">' + icono(nombre) + "</span>";
  }

  function vistaRevisar(b) {
    const categoria = categoriaPor(b.categoria);
    const rango = b.rango ? RANGOS[b.rango] : "No informado";
    return cabecera("Revisar datos", { volver: true, cerrar: "#/inicio", cerrarAccion: "descartar-borrador" }) + '<div class="contenido">' + pasosHTML(4) +
      "<h2 class=\"titulo-pagina\" data-foco tabindex=\"-1\" style=\"margin-bottom:6px\">Todo listo para enviar</h2>" +
      '<p class="parrafo parrafo--suave" style="margin-bottom:18px">Revisá la información antes de añadir tu sitio.</p>' +
      '<div class="revision-bloque"><div class="revision-bloque-cabecera"><h2>' + esc(b.nombre || "Tu sitio") + "</h2>" +
      '<button type="button" class="accion-enlace" data-accion="navegar" data-ruta="#/agregar/1" style="font-size:14px">Editar</button></div>' +
      '<ul class="revision-lista"><li><span>Categoría:</span> ' + (categoria ? categoria.nombre : "Sin elegir") + "</li><li><span>Qué ofrece:</span> " + esc(b.ofrece) + "</li><li><span>Rango de precios:</span> " + rango + "</li></ul>" +
      (fotosPrevias.length ? '<div class="minifotos">' + fotosPrevias.map((u) => "<figure class=\"foto-previa\"><img src=\"" + u + "\" alt=\"Vista previa de una foto del lugar\"></figure>").join("") + "</div>" : "") +
      "</div>" +
      '<div class="revision-bloque"><div class="revision-bloque-cabecera"><h2>Contacto y redes</h2><button type="button" class="accion-enlace" data-accion="navegar" data-ruta="#/agregar/2" style="font-size:14px">Editar</button></div>' +
      '<ul class="revision-lista"><li><span>Dirección:</span> ' + esc(b.direccion) + "</li><li><span>Teléfono:</span> " + esc(b.telefono) + "</li>" +
      (b.whatsapp ? "<li><span>WhatsApp:</span> " + esc(b.whatsapp) + "</li>" : "") + (b.instagram ? "<li><span>Instagram:</span> " + esc(b.instagram) + "</li>" : "") +
      (b.facebook ? "<li><span>Facebook:</span> " + esc(b.facebook) + "</li>" : "") + (b.maps ? "<li><span>Maps:</span> " + esc(b.maps) + "</li>" : "") + "</ul></div>" +
      '<div class="nota-datos">' + icono("reloj") + "<div><p><strong>El sitio se revisa antes de aparecer en la app.</strong></p><p>Verificamos los datos y las fotos. Hasta entonces, queda en «Mis sitios» como en revisión.</p></div></div>" +
      '<button type="button" class="boton boton--primario" style="margin-top:20px" data-accion="enviar-sitio">Añadir sitio</button></div>';
  }

  function vistaSitioEnviado(id) {
    const sitio = estado.sitios.find((s) => s.id === id);
    if (!sitio) return vistaNoEncontrada();
    return cabecera("Sitio enviado", { volver: true, cerrar: "#/inicio" }) +
      '<div class="contenido confirmacion"><div class="confirmacion-icono">' + icono("reloj") + "</div>" +
      '<h1 data-foco tabindex="-1">¡Gracias por sumar tu sitio!</h1><p class="confirmacion-sub">Lo enviaste y está en revisión.</p>' +
      '<div class="confirmacion-cuerpo"><div class="resumen-lugar">' + fotoSitio(sitio) + "<div><p class=\"resumen-lugar-nombre\">" + esc(sitio.nombre) + '</p><p class="resumen-lugar-meta">' + esc(categoriaPor(sitio.categoria).nombre) + " · Encarnación</p></div></div>" +
      '<h2 class="subtitulo">¿Qué pasa ahora?</h2><ul class="cronologia">' +
      "<li>" + cronologiaIcono("check") + "<div><strong>Recibimos tus datos.</strong><span>La información se envió correctamente.</span></div></li>" +
      "<li>" + cronologiaIcono("reloj") + "<div><strong>Revisamos el sitio.</strong><span>Comprobamos los datos y las fotos.</span></div></li>" +
      "<li>" + cronologiaIcono("tienda") + "<div><strong>Aparece en la app.</strong><span>Cuando se apruebe, otras personas van a poder encontrarlo y dejar reseñas.</span></div></li></ul></div>" +
      '<div class="confirmacion-acciones"><a class="boton boton--primario" href="#/sitio/' + sitio.id + '">Ver vista previa</a><a class="boton boton--secundario" href="#/inicio">Volver al inicio</a></div></div>';
  }

  function vistaSitio(id) {
    const sitio = estado.sitios.find((s) => s.id === id);
    if (!sitio) return vistaNoEncontrada();
    const c = categoriaPor(sitio.categoria);
    return cabecera("Vista previa", { volver: true, cerrar: "#/mis-sitios" }) +
      '<div class="contenido">' +
      '<div class="aviso-revision">' + icono("ojo") + "<div><strong>Así se va a ver tu sitio cuando sea aprobado.</strong><br>Todavía no está publicado.</div></div>" +
      '<div style="margin-top:16px">' + fotoSitio(sitio) + "</div>" +
      "<h2 class=\"titulo-pagina\" data-foco tabindex=\"-1\" style=\"margin-top:14px\">" + esc(sitio.nombre) + "</h2>" +
      '<p class="ficha-rubro">' + c.nombre + " · Encarnación</p>" +
      '<p class="ficha-ubicacion">' + icono("pin") + esc(sitio.direccion) + "</p>" +
      '<div class="contacto-botones"><a href="tel:' + esc(sitio.telefono.replace(/\D/g, "")) + '">' + icono("telefono") + "Llamar</a>" +
      (sitio.whatsapp ? '<a href="https://wa.me/' + esc(sitio.whatsapp.replace(/\D/g, "")) + '" target="_blank" rel="noopener">' + icono("whatsapp") + "WhatsApp</a>" : "") +
      (sitio.maps ? '<a href="' + esc(sitio.maps) + '" target="_blank" rel="noopener">' + icono("pin") + "Cómo llegar</a>" : "") +
      (sitio.instagram ? "<span>" + icono("enlace") + esc(sitio.instagram) + "</span>" : "") + "</div>" +
      '<h2 class="subtitulo">Qué ofrece</h2><p class="parrafo parrafo--suave">' + esc(sitio.ofrece) + "</p>" +
      '<div class="tarjeta-ficha" style="margin-top:14px"><div class="tarjeta-ficha-cabecera"><span class="tarjeta-ficha-autor">' + icono("estrella") + " Todavía no hay reseñas</span></div>" +
      '<p class="tarjeta-ficha-texto" style="margin-top:0">Después de la aprobación, las personas van a poder contar cómo fue su experiencia.</p></div>' +
      '<div class="confirmacion-acciones"><a class="boton boton--primario" href="#/inicio">Volver al inicio</a><a class="boton boton--secundario" href="#/mis-sitios">Ver Mis sitios</a></div></div>';
  }

  /* ---------- Ajustes y páginas auxiliares ---------- */

  function vistaAjustes(pagina) {
    if (pagina === "notificaciones") {
      return cabecera("Notificaciones", { volver: true, cerrar: "#/perfil" }) +
        '<div class="contenido"><div class="fila-interruptor" style="margin-top:10px"><div><label for="aviso-guardados"><strong>Cambios en tus lugares guardados</strong></label><p>Avisarte cuando un lugar que guardaste cambia su horario o sus precios.</p></div>' +
        '<input class="interruptor" type="checkbox" id="aviso-guardados"' + (estado.avisos ? " checked" : "") + "></div>" +
        '<p class="ayuda" style="margin-top:16px">Esta es una demo: la preferencia se guarda en tu dispositivo, pero no se envían notificaciones reales.</p></div>';
    }
    if (pagina === "privacidad") {
      return cabecera("Privacidad", { volver: true, cerrar: "#/perfil" }) +
        '<div class="contenido" style="padding-top:16px"><h2 class="titulo-seccion" data-foco tabindex="-1" style="margin-top:0">Qué se guarda y dónde</h2>' +
        '<p class="parrafo">Ubika guarda tus lugares guardados, tus visitas, tus reseñas y los sitios que sumás <strong>solo en este dispositivo</strong>, en el almacenamiento local del navegador. No hay cuenta de usuario ni servidor: nada viaja a otro lugar.</p>' +
        '<p class="parrafo" style="margin-top:12px">Si borrás los datos del navegador o abrís la demo en otro dispositivo, empezás de cero.</p>' +
        '<h2 class="titulo-seccion">Borrar mis datos</h2><p class="parrafo">Volvés al estado inicial de la demo: se borran tus guardados, visitas, reseñas, reportes y sitios.</p>' +
        '<div id="zona-borrado"><button type="button" class="boton boton--peligro" style="margin-top:16px" data-accion="pedir-borrado">Borrar mis datos</button></div></div>';
    }
    if (pagina === "ayuda") {
      return cabecera("Ayuda y soporte", { volver: true, cerrar: "#/perfil" }) +
        '<div class="contenido" style="padding-top:16px"><h2 class="titulo-seccion" data-foco tabindex="-1" style="margin-top:0">Preguntas frecuentes</h2><div class="preguntas">' +
        "<details><summary>¿De dónde salen los datos de los lugares?</summary><p>Los comercios pueden actualizar su información y cualquier persona puede avisar si un dato no coincide. En cada ficha se indica quién actualizó los datos y cuándo.</p></details>" +
        "<details><summary>¿Qué significa «En revisión»?</summary><p>Los sitios nuevos y los avisos sobre datos se revisan antes de publicarse o de cambiar una ficha. Es para evitar información falsa o desactualizada.</p></details>" +
        "<details><summary>¿Cómo aviso que un dato está mal?</summary><p>Entrá a la ficha del lugar y tocá «¿Algún dato está mal?». Elegí qué dato no coincide y, si querés, contá qué pasó.</p></details>" +
        "<details><summary>¿Ubika tiene otras ciudades?</summary><p>Por ahora solo Encarnación. Si querés que llegue a tu ciudad, contános desde la pantalla de ciudad.</p></details>" +
        "</div></div>";
    }
    return vistaNoEncontrada();
  }

  function vistaCiudad() {
    return cabecera("Ciudad", { volver: true }) +
      '<div class="contenido" style="padding-top:14px"><h2 class="titulo-seccion" data-foco tabindex="-1" style="margin-top:0">¿En qué ciudad estás?</h2>' +
      '<p class="parrafo parrafo--suave" style="margin-bottom:16px">Ubika muestra los lugares y los precios de una ciudad a la vez.</p>' +
      '<div class="ciudad-opcion">' + '<span class="fila-icono">' + icono("pin") + "</span><div><strong>Encarnación</strong><span>Estás viendo lugares de acá</span></div>" + icono("check") + "</div>" +
      '<div class="ciudad-opcion ciudad-opcion--pronto"><span class="fila-icono">' + icono("pin") + "</span><div><strong>Posadas</strong><span>Próximamente</span></div></div>" +
      '<div class="ciudad-opcion ciudad-opcion--pronto"><span class="fila-icono">' + icono("pin") + "</span><div><strong>Ciudad del Este</strong><span>Próximamente</span></div></div>" +
      '<p class="ayuda" style="margin-top:18px">En esta demo solo Encarnación está disponible. <a href="#/ajustes/ayuda">Más información en Ayuda</a>.</p></div>';
  }

  function vistaNoEncontrada() {
    return cabecera("No encontramos esta página", { volver: true, cerrar: "#/inicio" }) +
      '<div class="contenido" style="padding-top:20px">' + vaciaHTML("buscar", "Esta página no existe", "Puede que el enlace esté incompleto o que el contenido haya cambiado.",
        ['<a class="boton boton--primario" href="#/inicio">Volver al inicio</a>', '<a class="boton boton--secundario" href="#/resultados">Ver todos los lugares</a>']) + "</div>";
  }

  /* ---------- Validación ---------- */

  function ponerError(id, mensaje) {
    const zona = document.getElementById("error-" + id);
    const campo = document.getElementById(id) || document.querySelector('[name="' + id + '"]');
    if (zona) zona.innerHTML = mensaje ? icono("alerta") + "<span>" + esc(mensaje) + "</span>" : "";
    if (campo && campo.setAttribute) {
      if (mensaje) campo.setAttribute("aria-invalid", "true");
      else campo.removeAttribute("aria-invalid");
    }
    if (mensaje) {
      registrar("validacion", { campo: id, mensaje: mensaje });
      const primero = vista.querySelector('[aria-invalid="true"]');
      if (primero && primero.focus) primero.focus();
    }
    return !mensaje;
  }

  function enfocarError(raiz) {
    const ambito = raiz || vista;
    const campo = ambito.querySelector('[aria-invalid="true"]');
    if (!campo) return;
    const zona = campo.closest(".campo") || campo;
    if (zona.scrollIntoView) zona.scrollIntoView({ block: "center", behavior: "smooth" });
    if (campo.focus) campo.focus({ preventScroll: true });
  }

  function validarTelefono(valor) {
    return /^\+?\d{8,13}$/.test(valor.replace(/[\s().-]/g, ""));
  }

  function validarPaso(n) {
    const b = estado.borrador;
    const f = document.querySelector('form[data-formulario="paso"][data-paso="' + n + '"]');
    const valor = (id) => (f.elements[id] ? f.elements[id].value.trim() : "");
    let ok = true;
    if (n === 1) {
      b.nombre = valor("nombre");
      b.categoria = f.querySelector('input[name="categoria"]:checked') ? f.querySelector('input[name="categoria"]:checked').value : "";
      b.ofrece = valor("ofrece");
      b.rango = f.querySelector('input[name="rango"]:checked') ? f.querySelector('input[name="rango"]:checked').value : "";
      ok = ponerError("nombre", b.nombre.length >= 2 ? "" : "Escribí el nombre del sitio. Nos ayuda a saber cómo llamarlo.") && ok;
      ok = ponerError("categoria", b.categoria ? "" : "Elegí una categoría para mostrar los datos correctos en la ficha.") && ok;
      ok = ponerError("ofrece", b.ofrece.length >= 3 ? "" : "Contá en una línea qué se consigue en este lugar.") && ok;
    } else if (n === 2) {
      b.telefono = valor("telefono");
      b.whatsapp = valor("whatsapp");
      b.direccion = valor("direccion");
      b.maps = valor("maps");
      b.instagram = valor("instagram");
      b.facebook = valor("facebook");
      ok = ponerError("telefono", validarTelefono(b.telefono) ? "" : "Escribí un teléfono válido, con código de país. Ejemplo: +595 971 000 000.") && ok;
      ok = ponerError("whatsapp", !b.whatsapp || validarTelefono(b.whatsapp) ? "" : "Este número no parece válido. Revisalo o dejalo vacío.") && ok;
      ok = ponerError("direccion", b.direccion.length >= 5 ? "" : "Indicá una dirección o una referencia para encontrar el lugar.") && ok;
      ok = ponerError("maps", !b.maps || /^https?:\/\/\S+$/i.test(b.maps) ? "" : "El enlace tiene que empezar con http:// o https://. Si no lo tenés, dejalo vacío.") && ok;
    }
    guardar();
    return ok;
  }

  /* ---------- Eventos ---------- */

  function sincronizarEstrellas() {
    const grupo = document.getElementById("estrellas-grupo");
    if (!grupo) return;
    const elegido = grupo.querySelector("input:checked");
    const valor = elegido ? Number(elegido.value) : 0;
    grupo.querySelectorAll(".estrella").forEach((etiqueta, i) => etiqueta.classList.toggle("llena", i < valor));
    const texto = document.getElementById("valoracion-texto");
    if (texto) texto.textContent = valor ? valor + " de 5 · " + VALORACIONES[valor] : "";
    if (valor) ponerError("estrellas", "");
  }

  function mostrarFotos(input, contenedor, max) {
    const archivos = Array.from(input.files || []).slice(0, max - fotosPrevias.length);
    archivos.forEach((archivo) => {
      const url = URL.createObjectURL(archivo);
      fotosPrevias.push(url);
      const figura = document.createElement("figure");
      figura.className = "foto-previa";
      figura.innerHTML = '<img src="' + url + '" alt="Vista previa de la foto elegida"><button type="button" class="boton-icono" data-accion="quitar-foto" aria-label="Quitar esta foto">' + icono("cerrar") + "</button>";
      contenedor.insertBefore(figura, contenedor.querySelector(".entrada-fotos"));
    });
    const entrada = contenedor.querySelector(".entrada-fotos");
    if (entrada) entrada.hidden = fotosPrevias.length >= max;
  }

  document.addEventListener("click", (e) => {
    const enlacePestana = e.target.closest(".pestannas a");
    if (enlacePestana) {
      e.preventDefault();
      history.replaceState(null, "", enlacePestana.getAttribute("href"));
      historial[historial.length - 1] = location.hash;
      registrar("pestana", { ruta: enlacePestana.textContent.trim() });
      pintar(rutaActual());
      return;
    }
    const el = e.target.closest("[data-accion]");
    if (!el) return;
    const accion = el.dataset.accion;
    const id = el.dataset.lugar;
    const lugar = id ? lugarPor(id) : null;
    switch (accion) {
      case "saltar": e.preventDefault(); raizVista.focus(); break;
      case "descartar-borrador":
        estado.borrador = null;
        fotosPrevias.forEach((u) => URL.revokeObjectURL(u));
        fotosPrevias = [];
        guardar();
        break;
      case "navegar": ir(el.dataset.ruta); break;
      case "volver": e.preventDefault(); volverA(el.dataset.ruta); break;
      case "guardar": alternarGuardado(id); break;
      case "visita": if (lugar) marcarVisita(id); break;
      case "compartir": if (lugar) compartir(lugar); break;
      case "como-llegar": if (lugar) registrar("como-llegar", { lugar: id }); break;
      case "llamar": case "whatsapp": registrar(accion, { lugar: id }); break;
      case "orden": {
        const p = new URLSearchParams(rutaActual().params);
        if (el.dataset.valor === "precio") p.set("orden", "precio"); else p.delete("orden");
        history.replaceState(null, "", "#/resultados?" + p.toString());
        registrar("orden", { valor: el.dataset.valor });
        pintar(rutaActual(), true);
        break;
      }
      case "filtro": {
        const p = new URLSearchParams(rutaActual().params);
        const activos = (p.get("f") || "").split(",").filter(Boolean);
        const i = activos.indexOf(el.dataset.valor);
        if (i === -1) activos.push(el.dataset.valor); else activos.splice(i, 1);
        if (activos.length) p.set("f", activos.join(",")); else p.delete("f");
        history.replaceState(null, "", "#/resultados?" + p.toString());
        registrar("filtro", { valor: el.dataset.valor });
        pintar(rutaActual(), true);
        break;
      }
      case "limpiar-filtros": {
        const p = new URLSearchParams(rutaActual().params);
        p.delete("f");
        history.replaceState(null, "", "#/resultados?" + p.toString());
        pintar(rutaActual(), true);
        break;
      }
      case "buscar-reciente": guardarBusqueda(el.dataset.consulta); ir("#/resultados?q=" + encodeURIComponent(el.dataset.consulta)); break;
      case "borrar-recientes": estado.busquedas = []; guardar(); pintar(rutaActual()); avisar("Borraste tus búsquedas recientes."); break;
      case "limpiar-consulta": {
        const entrada = document.getElementById("consulta");
        if (entrada) { entrada.value = ""; el.hidden = true; entrada.focus(); ponerError("consulta", ""); }
        break;
      }
      case "quitar-foto": {
        const figura = el.closest(".foto-previa");
        if (figura) {
          const imagenes = Array.from(figura.parentElement.querySelectorAll(".foto-previa"));
          const i = imagenes.indexOf(figura);
          if (fotosPrevias[i]) URL.revokeObjectURL(fotosPrevias[i]);
          fotosPrevias.splice(i, 1);
          figura.remove();
          const entrada = document.getElementById("zona-fotos").querySelector(".entrada-fotos");
          if (entrada) entrada.hidden = false;
        }
        break;
      }
      case "enviar-sitio": {
        const b = estado.borrador;
        if (!b) { ir("#/agregar/1"); break; }
        simularEnvio(el, "Enviando…", () => {
          const borrador = Object.assign({}, b);
          const sitio = { id: uid("s"), fecha: new Date().toISOString() };
          ["nombre", "categoria", "ofrece", "rango", "telefono", "whatsapp", "direccion", "maps", "instagram", "facebook"].forEach((k) => { sitio[k] = b[k]; });
          estado.sitios.unshift(sitio);
          estado.borrador = null;
          fotosPrevias.forEach((u) => URL.revokeObjectURL(u));
          fotosPrevias = [];
          guardar();
          registrar("sitio", { nombre: sitio.nombre });
          avisar("Enviamos «" + sitio.nombre + "» a revisión.", {
            texto: "Deshacer",
            deshacer: () => {
              estado.sitios = estado.sitios.filter((s) => s.id !== sitio.id);
              estado.borrador = borrador;
              guardar();
              ir("#/agregar/revisar");
              avisar("Quitamos «" + sitio.nombre + "» del envío. Podés revisar los datos y enviarlo de nuevo.");
            }
          });
          ir("#/sitio-enviado/" + sitio.id);
        }, 900);
        break;
      }
      case "pedir-eliminar-resena": {
        const zona = el.closest(".resena-acciones");
        const resena = estado.resenas.find((r) => r.id === el.dataset.resena);
        if (!zona || !resena) break;
        const lugar = lugarPor(resena.lugarId);
        zona.classList.add("resena-acciones--confirmar");
        zona.innerHTML = '<p>¿Eliminar tu reseña de ' + esc(lugar ? lugar.nombre : "este lugar") + '?</p>' +
          '<div class="resena-botones"><button type="button" class="boton boton--peligro" data-accion="confirmar-eliminar-resena" data-resena="' + resena.id + '">Sí, eliminar</button>' +
          '<button type="button" class="boton boton--secundario" data-accion="cancelar-eliminar-resena" data-resena="' + resena.id + '">Cancelar</button></div>';
        const primero = zona.querySelector('[data-accion="confirmar-eliminar-resena"]');
        if (primero) primero.focus();
        break;
      }
      case "cancelar-eliminar-resena": {
        const zona = el.closest(".resena-acciones");
        if (!zona) break;
        zona.classList.remove("resena-acciones--confirmar");
        zona.innerHTML = botonEliminarResena(el.dataset.resena);
        const primero = zona.querySelector('[data-accion="pedir-eliminar-resena"]');
        if (primero) primero.focus();
        break;
      }
      case "confirmar-eliminar-resena": eliminarResena(el.dataset.resena); break;
      case "deshacer-aviso": {
        const accion = deshacerAccion;
        deshacerAccion = null;
        clearTimeout(avisoTimer);
        toast.classList.remove("es-visible");
        if (accion) accion();
        break;
      }
      case "pedir-borrado": {
        document.getElementById("zona-borrado").innerHTML = '<div class="confirmacion-inline"><p>¿Borrar todos tus datos de esta demo? No se puede deshacer.</p><button type="button" class="boton boton--peligro" data-accion="confirmar-borrado">Sí, borrar mis datos</button><button type="button" class="boton boton--secundario" data-accion="cancelar-borrado">Cancelar</button></div>';
        const primero = document.querySelector('[data-accion="confirmar-borrado"]');
        if (primero) primero.focus();
        break;
      }
      case "cancelar-borrado": pintar(rutaActual()); break;
      case "confirmar-borrado": estado = inicial(); guardar(); pintar(rutaActual()); avisar("Borramos tus datos. La demo volvió a su estado inicial."); break;
      default: break;
    }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.matches && el.matches('input[name="estrellas"]')) sincronizarEstrellas();
    if (el.matches && el.matches('input[name="categoria"], input[name="rango"], input[name="motivo"]')) {
      el.closest(".grupo-opciones").querySelectorAll(".opcion").forEach((o) => o.classList.toggle("es-activa", !!o.querySelector("input:checked")));
      const nombre = el.name;
      ponerError(nombre, "");
    }
    if (el.id === "aviso-guardados") {
      estado.avisos = el.checked;
      guardar();
      avisar(el.checked ? "Activaste los avisos de tus lugares guardados." : "Desactivaste los avisos de tus lugares guardados.");
    }
    if (el.id === "foto") {
      const zona = document.getElementById("zona-fotos");
      if (zona) mostrarFotos(el, zona, 3);
    }
  });

  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.id === "consulta") {
      const boton = document.querySelector('[data-accion="limpiar-consulta"]');
      if (boton) boton.hidden = !el.value;
      ponerError("consulta", "");
    }
    if (el.id === "texto") {
      const c = document.getElementById("contador-texto");
      if (c) c.textContent = el.value.length + " de 400 caracteres";
    }
    if (el.id === "comentario") {
      const c = document.getElementById("contador-comentario");
      if (c) c.textContent = el.value.length + " de 300 caracteres";
    }
    if (el.id === "filtrar-visita") {
      const n = normalizar(el.value);
      document.querySelectorAll("#lista-visitas .resultado").forEach((tarjeta) => {
        tarjeta.hidden = normalizar(tarjeta.textContent).indexOf(n) === -1;
      });
    }
  });

  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-formulario]");
    if (!f) return;
    e.preventDefault();
    const nombre = f.dataset.formulario;
    if (nombre === "buscar") {
      const consulta = f.elements.consulta.value.trim();
      if (!ponerError("consulta", consulta ? "" : "Escribí qué estás buscando para empezar. Por ejemplo: frutas.")) return;
      guardarBusqueda(consulta);
      registrar("buscar", { consulta: consulta });
      ir("#/resultados?q=" + encodeURIComponent(consulta));
    } else if (nombre === "paso") {
      const paso = Number(f.dataset.paso);
      if (!validarPaso(paso)) { enfocarError(f); return; }
      ir(paso < 3 ? "#/agregar/" + (paso + 1) : "#/agregar/revisar");
    } else if (nombre === "resena") {
      const lugar = lugarPor(f.dataset.lugar);
      const elegida = f.querySelector('input[name="estrellas"]:checked');
      const texto = f.elements.texto.value.trim();
      let ok = true;
      ok = ponerError("estrellas", elegida ? "" : "Elegí una calificación de 1 a 5 estrellas.") && ok;
      ok = ponerError("texto", texto.length >= 20 ? "" : "Contá un poco más: necesitamos al menos 20 caracteres.") && ok;
      if (!ok) {
        enfocarError(f);
        return;
      }
      const boton = f.querySelector('button[type="submit"]');
      simularEnvio(boton, "Publicando…", () => {
        const visita = estado.visitas.filter((v) => v.lugarId === lugar.id).sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0];
        const resenaAnterior = visita ? visita.resenaId || "" : "";
        const resena = { id: uid("r"), lugarId: lugar.id, visitaId: visita ? visita.id : "", estrellas: Number(elegida.value), texto: texto, producto: f.elements.producto.value, fecha: new Date().toISOString() };
        let visitaCreada = null;
        if (visita) visita.resenaId = resena.id;
        else {
          const nueva = { id: uid("v"), lugarId: lugar.id, fecha: new Date().toISOString(), resenaId: "" };
          nueva.resenaId = resena.id;
          resena.visitaId = nueva.id;
          estado.visitas.unshift(nueva);
          visitaCreada = nueva;
        }
        estado.resenas.unshift(resena);
        guardar();
        registrar("reseña", { lugar: lugar.id, estrellas: resena.estrellas });
        avisar("Publicaste tu reseña en " + lugar.nombre + ".", {
          texto: "Deshacer",
          deshacer: () => {
            estado.resenas = estado.resenas.filter((r) => r.id !== resena.id);
            if (visitaCreada) estado.visitas = estado.visitas.filter((v) => v.id !== visitaCreada.id);
            else if (visita) visita.resenaId = resenaAnterior;
            guardar();
            ir("#/resena/" + lugar.id);
            avisar("Quitamos tu reseña. Podés volver a escribirla.");
          }
        });
        ir("#/resena-lista/" + resena.id);
      }, 800);
    } else if (nombre === "reportar") {
      const lugar = lugarPor(f.dataset.lugar);
      const motivo = f.querySelector('input[name="motivo"]:checked');
      if (!ponerError("motivo", motivo ? "" : "Elegí qué dato es el que no coincide.")) {
        enfocarError(f);
        return;
      }
      const boton = f.querySelector('button[type="submit"]');
      simularEnvio(boton, "Enviando aviso…", () => {
        const reporte = { id: uid("a"), lugarId: lugar.id, motivo: motivo.value, comentario: f.elements.comentario.value.trim(), fecha: new Date().toISOString() };
        estado.reportes.unshift(reporte);
        guardar();
        registrar("reporte", { lugar: lugar.id, motivo: reporte.motivo });
        ir("#/reporte-listo/" + reporte.id);
      }, 700);
    }
  });

  /* ---------- Conexión y reinicio desde la planilla ---------- */

  function avisoConexion(mostrar) {
    let aviso = vista.querySelector(".aviso-conexion");
    if (mostrar && !aviso) {
      aviso = document.createElement("p");
      aviso.className = "aviso-conexion";
      aviso.setAttribute("role", "status");
      aviso.textContent = "Sin conexión. Seguís viendo los lugares guardados en tu dispositivo.";
      vista.insertBefore(aviso, vista.firstChild);
    } else if (!mostrar && aviso) {
      aviso.remove();
    }
  }

  window.addEventListener("offline", () => avisoConexion(true));
  window.addEventListener("online", () => avisoConexion(false));

  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data || e.data.tipo !== "ubika-reiniciar") return;
    estado = inicial();
    guardar();
    historial = [];
    if (location.hash && location.hash !== "#/inicio") location.replace("#/inicio");
    else pintar(rutaActual());
    try {
      window.parent.postMessage({ origen: "ubika-demo", tipo: "listo", version: D.version }, location.origin);
    } catch (err) {
      /* sin página contenedora */
    }
  });

  /* ---------- Arranque ---------- */

  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" || e.key === "ArrowUp" || e.key === "ArrowDown") document.documentElement.classList.add("navega-teclado");
  }, true);
  document.addEventListener("pointerdown", () => document.documentElement.classList.remove("navega-teclado"), true);

  if (!rutaActual()) location.replace("#/inicio");
  const primera = rutaActual();
  historial = [location.hash];
  pintar(primera);
  if (EN_MARCO) {
    try {
      window.parent.postMessage({ origen: "ubika-demo", tipo: "listo", version: D.version }, location.origin);
    } catch (e) {
      /* sin página contenedora */
    }
  }
})();
