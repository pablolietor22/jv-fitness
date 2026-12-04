// 🔧 MÁQUINAS DE CADA GIMNASIO — lo apunta la gente y lo REVISA UNA PERSONA antes de entrar (fase 1, sin servidor).
// Pliego: _pliegos/2026-11-26-gimnasios-cercanos/PLIEGO-GIMNASIOS-CERCANOS.md
//
// NO se edita a mano: el usuario manda desde la app un texto que acaba en «GIM1|…», y se mete con
//   node tools/gimnasios/apuntar.mjs "GIM1|n123|rack=1,prensa=0|kg=40"
// Forma (desde el 03-12): { "<id OSM>": { f: "AAAA-MM-DD" (último aporte), p: { <pieza>: [votos HAY, votos NO HAY] },
//   kg: 20|30|40|50|null (el mayor visto), n: nº de aportes, s: cuántos se hicieron estando en el gimnasio } }
// Cada aporte SUMA votos: una pieza sale «✅ confirmada» con 2 o más «hay» que ganen a los «no hay».
// Las piezas válidas son las de GIM_PIEZAS en el bloque [GIM-PURE] de app/jv-fitness-mvp.html.
export const MAQ = {};
