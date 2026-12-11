/* =====================================================================
   EDICIONES DISPONIBLES
   «activa» es la que abre el juego por defecto. Para abrir otra, se agrega
   al enlace #id-de-la-edición (p. ej. ...#amistades).
   Para sumar una edición: crear su archivo en /ediciones y agregarla acá.
   ===================================================================== */
window.CONVIVE_INDICE = {
  activa: "fin-de-ano",
  ediciones: [
    { id: "fin-de-ano", nombre: "Versión fin de año", archivo: "ediciones/fin-de-ano.js" }
    // { id: "amistades", nombre: "Amistades y vínculos sanos", archivo: "ediciones/amistades.js" }
  ]
};
