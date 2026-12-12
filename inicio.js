// Contadores de horas: los totales del último mes, leídos de la app de estudiantes (solo números, nunca nombres).
// Los números escritos en index.html se ven mientras llega la respuesta.
// Si la dirección no responde, o un número es menor que 20, ese contador se oculta.
// Para que un dominio nuevo pueda leerla, se agrega a ORIGENES en src/contadores.js del repo laboratorio-escenico.
{
  const FUENTE = 'https://laboratorio-escenico.arivera-utpmp.workers.dev/publico/contadores';
  const MIN = 20;
  if (FUENTE) {
    const ocultar = clave => { const el = document.querySelector(`[data-c="${clave}"]`); if (el) el.hidden = true; };
    fetch(FUENTE, {cache: 'no-store'})
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => {
        const poner = (clave, valor) => {
          const el = document.querySelector(`[data-c="${clave}"]`);
          if (!el) return;
          if (typeof valor !== 'number' || valor < MIN) { el.hidden = true; return; }
          el.querySelector('.n').textContent = Math.round(valor);
          if (typeof d.nombreMes === 'string') el.querySelector('.mes').textContent = d.nombreMes;
        };
        poner('aire', d.danza && d.danza.horasEnElAire);
        poner('teatro', d.teatro && d.teatro.horasDeImprovisacion);
      })
      .catch(() => { ocultar('aire'); ocultar('teatro'); });
  }
}
