export interface PlanEmpresa {
  id: string;
  nombre: string;
  adherentes: string;
  destacado?: boolean;
  incluye: string[];
}

// Decisión del 09/12/2026: la landing no publica montos ni porcentajes por plan.
// Solo el titular "hasta 50% de descuento" (hero, barra y planes). El detalle se
// cierra en la reunión. Ver campanas/empresas/empresas.md §4.

export const PLANES_EMPRESA: PlanEmpresa[] = [
  {
    id: 'equipo',
    nombre: 'RC Equipo',
    adherentes: 'Desde 15 miembros del equipo',
    incluye: [
      'Las 6 sedes, cada miembro del equipo elige la suya',
      'Musculación, funcional y clases grupales',
      'Una pausa activa guiada por mes, en tu oficina',
      'Informe de altas y uso al mes 1 y al mes 3',
    ],
  },
  {
    id: 'empresa',
    nombre: 'RC Empresa',
    adherentes: 'Desde 25 miembros del equipo',
    destacado: true,
    incluye: [
      'Todo lo de RC Equipo',
      'Una charla de bienestar o nutrición por semestre',
      'Informe de adhesión trimestral',
      'Pase de invitado para un familiar, una vez por trimestre',
    ],
  },
  {
    id: 'corporativo',
    nombre: 'RC Corporativo',
    adherentes: 'Desde 50 miembros del equipo',
    incluye: [
      'Todo lo de RC Empresa',
      'Dos pausas activas guiadas por mes',
      'Una charla de bienestar o nutrición por trimestre',
      'Informe de adhesión mensual y cupos en eventos de RC',
    ],
  },
];

export const CANTIDAD_EMPLEADOS = [
  { id: '15-24', label: '15 a 24 miembros del equipo' },
  { id: '25-49', label: '25 a 49 miembros del equipo' },
  { id: '50+', label: '50 o más miembros del equipo' },
] as const;

export const FAQ_EMPRESAS = [
  {
    q: '¿Qué pasa si un miembro del equipo deja la empresa?',
    a: 'Nos avisás y lo damos de baja del convenio. El resto del equipo sigue igual.',
  },
  {
    q: '¿Sirve para familiares?',
    a: 'Los planes RC Empresa y RC Corporativo incluyen pases de invitado para familiares o amigos. Fuera de eso, el convenio es para el equipo de la empresa.',
  },
  {
    q: '¿Hay permanencia mínima para el miembro del equipo?',
    a: 'No. Entrena mientras el convenio de su empresa esté vigente.',
  },
  {
    q: '¿Qué pasa si la empresa da de baja el convenio?',
    a: 'Cada miembro del equipo que ya entrenaba puede seguir como socio individual y conserva su antigüedad.',
  },
  {
    q: '¿En qué sedes puede entrenar mi gente?',
    a: 'En las 6: Tafí Viejo, Barrio Sur, Barrio Norte, Terrazas, Aconquija y Épico. Cada miembro del equipo elige la que le queda cerca.',
  },
] as const;

export function buildWhatsappLinkEmpresas(empresa?: string) {
  const base = 'https://api.whatsapp.com/send/?phone=5493815145550&type=phone_number&app_absent=0';
  const text = empresa
    ? `Hola, te escribo de ${empresa} por el convenio de empresas de RC Gym.`
    : 'Hola, quiero información sobre el convenio de empresas de RC Gym.';
  return `${base}&text=${encodeURIComponent(text)}`;
}
