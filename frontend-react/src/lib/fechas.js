export function funcionVigente(funcion) {
  if (!funcion) return false;
  if (funcion.estado === 'CANCELADA' || funcion.estado === 'FINALIZADA') return false;
  const inicio = new Date(funcion.fechaHoraInicio);
  if (Number.isNaN(inicio.getTime())) return false;
  if (inicio <= new Date()) return false;
  return true;
}

export function fechaCorta(fechaIso) {
  const d = new Date(fechaIso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) {
    const d2 = new Date(fechaIso);
    return d2.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' });
  }
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' });
}

export function horaCorta(fechaIso) {
  const d = new Date(fechaIso);
  return d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
}

export function fechaHoraCorta(fechaIso) {
  const d = new Date(fechaIso);
  return d.toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
}

export function hoyISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function sumarDiasISO(iso, dias) {
  const base = iso.includes('T') ? iso.split('T')[0] : iso;
  const d = new Date(base + 'T00:00:00');
  d.setDate(d.getDate() + dias);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function diaSemanaCorto(iso) {
  const base = iso.includes('T') ? iso.split('T')[0] : iso;
  const d = new Date(base + 'T00:00:00');
  return ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][d.getDay()];
}

export function etiquetaFecha(iso) {
  const hoy = hoyISO();
  const man = sumarDiasISO(hoy, 1);
  if (iso === hoy) return `Hoy · ${fechaCorta(iso)}`;
  if (iso === man) return `Mañana · ${fechaCorta(iso)}`;
  return `${diaSemanaCorto(iso)} · ${fechaCorta(iso)}`;
}

const MESES_CORTOS = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

export function diaYFechaCortos(iso) {
  const d = new Date(iso + 'T00:00:00');
  return { dia: diaSemanaCorto(iso).toUpperCase(), fecha: `${d.getDate()}/${MESES_CORTOS[d.getMonth()]}` };
}

export function fechaLarga(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function fechaDeFuncion(funcion) {
  if (!funcion || !funcion.fechaHoraInicio) return '';
  return funcion.fechaHoraInicio.split('T')[0];
}

export function diaRelativo(fechaIso) {
  const fecha = fechaIso.split('T')[0];
  const hoy = hoyISO();
  if (fecha === hoy) return 'Hoy';
  if (fecha === sumarDiasISO(hoy, 1)) return 'Mañana';
  return `${diaSemanaCorto(fecha)} ${fechaCorta(fecha)}`;
}

export function fechaDiaMes(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'long' });
}

const DIAS_LARGOS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export function fechaFuncionCorta(fechaIso) {
  const fecha = fechaIso.split('T')[0];
  return `${diaSemanaCorto(fecha)} ${fechaCorta(fecha)} · ${horaCorta(fechaIso)}`;
}

export function fechaFuncionLarga(fechaIso) {
  const fecha = fechaIso.split('T')[0];
  const d = new Date(fecha + 'T00:00:00');
  return `${DIAS_LARGOS[d.getDay()]} ${fechaDiaMes(fecha)} · ${horaCorta(fechaIso)}`;
}

export function fechaHoraBreve(fechaIso) {
  return `${fechaCorta(fechaIso.split('T')[0])} ${horaCorta(fechaIso)}`;
}

export function diasHasta(fechaIso) {
  const desde = new Date(hoyISO() + 'T00:00:00');
  const hasta = new Date(fechaIso.split('T')[0] + 'T00:00:00');
  return Math.round((hasta - desde) / 86400000);
}

export function cuandoFalta(fechaIso) {
  const dias = diasHasta(fechaIso);
  if (dias <= 0) return 'Hoy';
  if (dias === 1) return 'Mañana';
  return `En ${dias} días`;
}

export function ahoraParaInput(fecha = new Date()) {
  const dos = (n) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}T${dos(fecha.getHours())}:${dos(fecha.getMinutes())}`;
}

// Cinco meses calendario; ajusta el día si el mes de destino es más corto.
export function fechaMaximaEstreno(hoy = new Date()) {
  const limite = new Date(hoy.getFullYear(), hoy.getMonth() + 5, 1);
  const ultimoDia = new Date(limite.getFullYear(), limite.getMonth() + 1, 0).getDate();
  limite.setDate(Math.min(hoy.getDate(), ultimoDia));
  const mes = String(limite.getMonth() + 1).padStart(2, '0');
  const dia = String(limite.getDate()).padStart(2, '0');
  return `${limite.getFullYear()}-${mes}-${dia}`;
}

export function validarFechaEstreno(fecha, hoy = new Date()) {
  if (!fecha) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || !Number.isFinite(Date.parse(fecha)) || new Date(fecha).toISOString().slice(0, 10) !== fecha) {
    return 'Ingresá una fecha válida.';
  }
  if (fecha > fechaMaximaEstreno(hoy)) return 'El estreno no puede superar los 5 meses desde hoy.';
  return '';
}

// Valida el inicio real, incluida la trasnoche del día siguiente.
export function validarFechaFuncion(fecha, inicio, hoy = new Date()) {
  if (!fecha) return 'Elegí la fecha';
  const errorFecha = validarFechaEstreno(fecha, hoy);
  if (errorFecha === 'Ingresá una fecha válida.') return errorFecha;
  const maxima = fechaMaximaEstreno(hoy);
  if (fecha > maxima || (inicio && inicio.split('T')[0] > maxima)) {
    return 'La función no puede superar los 5 meses desde hoy.';
  }
  if (inicio && !Number.isFinite(new Date(inicio).getTime())) return 'Ingresá una fecha válida.';
  return '';
}
