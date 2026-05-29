// actions.js — las 7 acciones del menú "Acción" (siempre visibles).
// La "correcta" se decide comparando action.id === mask.conceptoCorrecto.
// El jugador ve el nombre de la máscara (p. ej. "amae"), nunca el concepto.

export const actions = [
  { id: "dependencia", label: "Dependencia" },
  { id: "rendirse", label: "Rendirse" },
  { id: "problema", label: "Problema" },
  { id: "soledad", label: "Soledad" },
  { id: "dialogo", label: "Diálogo" },
  { id: "culpa", label: "Culpa" },
  { id: "muerte", label: "Muerte" },
];
