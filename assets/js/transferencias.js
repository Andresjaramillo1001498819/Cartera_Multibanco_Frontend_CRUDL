setActiveNav('transferencias.html');
const form = byId('formTransferencia');
const origen = byId('origen');
const destino = byId('destino');
const monto = byId('monto');
const mensaje = byId('mensaje');
const cedulaConsulta = byId('cedulaConsulta');
const btnConsultarCuentas = byId('btnConsultarCuentas');
const tablaCuentas = byId('tablaCuentas');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const params = new URLSearchParams({
    origen: origen.value.trim(),
    destino: destino.value.trim(),
    monto: monto.value
  });
  try {
    const res = await apiRequest(`/transferencias?${params.toString()}`, { method: 'POST', headers: {} });
    const ok = typeof res === 'string' && res.toLowerCase().includes('exitosa');
    showMessage(mensaje, typeof res === 'string' ? res : 'Transferencia realizada.', ok ? 'success' : 'warning');
  } catch (e) {
    showMessage(mensaje, `Error: ${e.message}`, 'error');
  }
});

btnConsultarCuentas.addEventListener('click', async () => {
  const cedula = cedulaConsulta.value.trim();
  if (!cedula) return showMessage(mensaje, 'Ingresa una cédula para consultar cuentas.', 'error');
  try {
    const cuentas = await apiGet(`/cuentas/${cedula}`);
    if (!cuentas || cuentas.length === 0) {
      tablaCuentas.innerHTML = '<tr><td colspan="4" class="center muted">No hay cuentas para esta cédula.</td></tr>';
      return;
    }
    tablaCuentas.innerHTML = cuentas.map(c => `
      <tr><td>${safe(c.cuenta)}</td><td>${safe(c.cedula)}</td><td>${safe(c.bancoId)}</td><td>$ ${asMoney(c.saldo)}</td></tr>
    `).join('');
  } catch (e) {
    tablaCuentas.innerHTML = '<tr><td colspan="4" class="center muted">No se pudieron consultar cuentas.</td></tr>';
    showMessage(mensaje, 'No se pudieron consultar cuentas.', 'error');
  }
});
