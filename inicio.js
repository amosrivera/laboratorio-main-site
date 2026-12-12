// Contadores de horas. Mientras FUENTE esté vacía, se ven los números de noviembre escritos en index.html.
// Cuando laboescenico.com esté en la lista de orígenes permitidos de la app, poné aquí:
// https://laboratorio-escenico.arivera-utpmp.workers.dev/publico/contadores
// Si la dirección no responde, o un número es menor que 20, ese contador se oculta.
{
  const FUENTE = '';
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
