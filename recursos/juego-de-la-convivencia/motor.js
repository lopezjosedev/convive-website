/* =====================================================================
   MOTOR DEL JUEGO — lógica pura, sin textos ni interfaz.
   Estado solo en memoria. Sin cookies, localStorage ni red.
   ===================================================================== */
(function (raiz) {
  "use strict";

  // Entero uniforme en [0, n). Usa crypto si existe (con rechazo para evitar sesgo).
  function enteroUniforme(n) {
    var c = raiz.crypto || (typeof globalThis !== "undefined" && globalThis.crypto);
    if (c && c.getRandomValues) {
      var max = Math.floor(4294967296 / n) * n, b = new Uint32Array(1);
      do { c.getRandomValues(b); } while (b[0] >= max);
      return b[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function barajar(lista, azar) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = azar(i + 1), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function crearMotor(contenido, azar) {
    azar = azar || enteroUniforme;
    var dims = contenido.dimensiones.map(function (d) { return d.id; });
    var s;

    function reiniciar() {
      s = {
        dado: null,            // último valor del dado (1–6)
        tarjeta: null,         // tarjeta actual
        vistos: {},            // ids de tarjetas ya mostradas
        propuestas: {},        // dimensiones propuestas (no "respondidas")
        cola: [],              // dimensiones pendientes del ciclo actual
        ciclo: 0,
        turnos: 0,
        sorpresa: null,        // acción especial de la tirada actual (o null)
        bolsaSorpresas: [],
        bolsaDesafios: [],
        desafio: null
      };
    }

    function esCentral(t) { return (t.prioridad || "central") === "central"; }
    function disponibles(dim, prioridad) {
      return contenido.tarjetas.filter(function (t) {
        return t.dimension === dim && !s.vistos[t.id] &&
          (!prioridad || (prioridad === "central") === esCentral(t));
      });
    }
    function quedanTarjetas() {
      return contenido.tarjetas.some(function (t) { return !s.vistos[t.id]; });
    }
    // Bloque (criterio v0.7): primero una CENTRAL de cada dimensión en orden
    // aleatorio; luego 2 COMPLEMENTARIAS de dimensiones distintas. Sin repetir IDs.
    function nuevoBloque() {
      s.ciclo++;
      var bloque = [], elegir = function (lista) { return lista.length ? lista[azar(lista.length)] : null; };
      barajar(dims, azar).forEach(function (d) {
        var t = elegir(disponibles(d, "central")); if (t) bloque.push(t);
      });
      // Complementarias: primero las dimensiones con más pendientes, así
      // hasta el último bloque salen de dimensiones distintas.
      var orden = barajar(dims, azar).sort(function (x, y) {
        return disponibles(y, "complementaria").length - disponibles(x, "complementaria").length;
      });
      var comp = 0;
      orden.forEach(function (d) {
        if (comp >= 2) return;
        var t = elegir(disponibles(d, "complementaria")); if (t) { bloque.push(t); comp++; }
      });
      if (!bloque.length) {   // resto del banco, si quedara algo fuera de la regla
        var resto = contenido.tarjetas.filter(function (t) { return !s.vistos[t.id]; });
        if (resto.length) bloque.push(elegir(resto));
      }
      s.cola = bloque; s.tamCiclo = bloque.length;
    }

    // Bolsa: saca sin repetir hasta vaciarse; luego se vuelve a mezclar.
    function sacarBolsa(nombre, lista) {
      if (!lista || !lista.length) return null;
      if (!s[nombre].length) s[nombre] = barajar(lista, azar);
      return s[nombre].shift();
    }
    function probabilidad(p) { return azar(1000) < Math.round((p || 0) * 1000); }

    // Una tirada = un número + una tarjeta (+ a veces una sorpresa). Devuelve null si el banco se agotó.
    function tirar() {
      if (!quedanTarjetas()) return null;
      var t = null;
      while (!t) {
        if (!s.cola.length) nuevoBloque();
        var c = s.cola.shift();
        if (c && !s.vistos[c.id]) t = c;
      }
      s.vistos[t.id] = true;
      s.dado = azar(6) + 1;
      s.tarjeta = t;
      s.turnos++;
      s.propuestas[t.dimension] = true;
      s.sorpresa = probabilidad(contenido.probabilidadSorpresa) ? sacarBolsa("bolsaSorpresas", contenido.sorpresas) : null;
      return { dado: s.dado, tarjeta: t, sorpresa: s.sorpresa };
    }

    // Casillero de la buena convivencia: desafío grupal.
    function desafio() {
      var cc = contenido.casilleroConvivencia;
      s.desafio = sacarBolsa("bolsaDesafios", cc && cc.desafios);
      return s.desafio;
    }

    reiniciar();
    return {
      desafio: desafio,
      tirar: tirar,
      reiniciar: reiniciar,
      quedanTarjetas: quedanTarjetas,
      // true justo después de la última tarjeta de un ciclo
      vueltaCompleta: function () { return s.turnos > 0 && s.cola.length === 0; },
      estado: function () {
        return {
          dado: s.dado, tarjeta: s.tarjeta, sorpresa: s.sorpresa, ciclo: s.ciclo, turnos: s.turnos,
          propuestas: Object.keys(s.propuestas).length,
          pendientesCiclo: s.cola.length, tamCiclo: s.tamCiclo || 0,
          vistos: Object.keys(s.vistos).length,
          total: contenido.tarjetas.length
        };
      }
    };
  }

  raiz.ConviveMotor = { crearMotor: crearMotor, enteroUniforme: enteroUniforme };
})(typeof window !== "undefined" ? window : globalThis);
