setActiveNav('cuentas.html');
const form = byId('formCuenta');
const formTitle = byId('formTitle');
const cuenta = byId('cuenta');
const cedula = byId('cedula');
const bancoId = byId('bancoId');
const saldo = byId('saldo');
const buscarCedula = byId('buscarCedula');
const btnBuscar = byId('btnBuscar');
const btnGuardar = byId('btnGuardar');
const btnCancelar = byId('btnCancelar');
const tabla = byId('tabla');
const mensajeForm = byId('mensajeForm');
const mensajeTabla = byId('mensajeTabla');
let editando = false;
let cuentaActual = '';

btnBuscar.addEventListener('click', listarPorCedula);
btnCancelar.addEventListener('click', limpiar);
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = { cuenta: cuenta.value.trim(), cedula: cedula.value.trim(), bancoId: Number(bancoId.value), saldo: Number(saldo.value) };
  try {
    const res = editando ? await apiPut(`/cuentas/${cuentaActual}`, data) : await apiPost('/cuentas', data);
    showMessage(mensajeForm, editando ? 'Cuenta actualizada.' : 'Cuenta creada.', 'success');
    buscarCedula.value = data.cedula;
    limpiar(false);
    await listarPorCedula();
  } catch (e) {
    showMessage(mensajeForm, `Error: ${e.message}`, 'error');
  }
});

async function listarPorCedula() {
  const id = buscarCedula.value.trim();
  if (!id) return showMessage(mensajeTabla, 'Ingresa una cédula.', 'error');
  tabla.innerHTML = '<tr><td colspan="5" class="center muted">Cargando...</td></tr>';
  try {
    const cuentas = await apiGet(`/cuentas/${id}`);
    render(cuentas);
    showMessage(mensajeTabla, 'Cuentas cargadas.', 'success');
  } catch (e) {
    tabla.innerHTML = '<tr><td colspan="5" class="center muted">No se encontraron cuentas.</td></tr>';
    showMessage(mensajeTabla, 'No se pudieron consultar cuentas.', 'error');
  }
}

function render(cuentas) {
  if (!cuentas || cuentas.length === 0) {
    tabla.innerHTML = '<tr><td colspan="5" class="center muted">Este usuario no tiene cuentas.</td></tr>';
    return;
  }
  tabla.innerHTML = cuentas.map(c => `
    <tr>
      <td>${safe(c.cuenta)}</td>
      <td>${safe(c.cedula)}</td>
      <td>${safe(c.bancoId)}</td>
      <td>$ ${asMoney(c.saldo)}</td>
      <td class="actions">
        <button class="small" onclick='editar(${JSON.stringify(c)})'>Editar saldo</button>
        <button class="small danger" onclick="eliminar('${c.cuenta}')">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function editar(c) {
  editando = true;
  cuentaActual = c.cuenta;
  cuenta.value = c.cuenta;
  cedula.value = c.cedula;
  bancoId.value = c.bancoId;
  saldo.value = c.saldo;
  cuenta.disabled = true;
  formTitle.textContent = 'Editar cuenta bancaria';
  btnGuardar.textContent = 'Actualizar saldo';
  btnCancelar.classList.remove('hidden');
}

async function eliminar(numCuenta) {
  if (!confirm(`¿Eliminar cuenta ${numCuenta}?`)) return;
  try {
    const res = await apiDelete(`/cuentas/${numCuenta}`);
    showMessage(mensajeTabla, typeof res === 'string' ? res : 'Cuenta eliminada.', 'success');
    await listarPorCedula();
  } catch (e) {
    showMessage(mensajeTabla, `No se pudo eliminar: ${e.message}`, 'error');
  }
}

function limpiar() {
  editando = false;
  cuentaActual = '';
  form.reset();
  cuenta.disabled = false;
  formTitle.textContent = 'Crear cuenta bancaria';
  btnGuardar.textContent = 'Guardar';
  btnCancelar.classList.add('hidden');
}
