// 🔧 MÁQUINAS DE CADA GIMNASIO — lo apunta la gente y lo REVISA UNA PERSONA antes de entrar (fase 1, sin servidor).
// Pliego: _pliegos/2026-11-26-gimnasios-cercanos/PLIEGO-GIMNASIOS-CERCANOS.md
//
// NO se edita a mano: el usuario manda desde la app un texto que acaba en «GIM1|…», y se mete con
//   node tools/gimnasios/apuntar.mjs "GIM1|n123|rack=1,prensa=0|kg=40"
// Forma: { "<id OSM>": { f: "AAAA-MM-DD" (último aporte), p: { <pieza>: 1 hay | 0 no hay }, kg: 20|30|40|50|null } }
// Las piezas válidas son las de GIM_PIEZAS en el bloque [GIM-PURE] de app/jv-fitness-mvp.html.
export const MAQ = {};
