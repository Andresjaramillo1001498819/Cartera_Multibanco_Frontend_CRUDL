setActiveNav('carteras.html');
const form = byId('formCartera');
const formTitle = byId('formTitle');
const cedula = byId('cedula');
const saldo = byId('saldo');
const buscarCedula = byId('buscarCedula');
const btnBuscar = byId('btnBuscar');
const btnGuardar = byId('btnGuardar');
const btnCancelar = byId('btnCancelar');
const tabla = byId('tabla');
const mensajeForm = byId('mensajeForm');
const mensajeTabla = byId('mensajeTabla');
let editando = false;
let cedulaActual = '';

btnBuscar.addEventListener('click', buscar);
btnCancelar.addEventListener('click', limpiar);
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const cartera = { cedula: cedula.value.trim(), saldo: Number(saldo.value) };
  try {
    const res = editando ? await apiPut(`/cartera/${cedulaActual}`, cartera) : await apiPost('/cartera', cartera);
    showMessage(mensajeForm, editando ? 'Cartera actualizada.' : 'Cartera creada.', 'success');
    render([res && typeof res === 'object' ? res : cartera]);
    limpiar(false);
  } catch (e) {
    showMessage(mensajeForm, `Error: ${e.message}`, 'error');
  }
});

async function buscar() {
  const id = buscarCedula.value.trim();
  if (!id) return showMessage(mensajeTabla, 'Ingresa una cédula.', 'error');
  try {
    const cartera = await apiGet(`/cartera/${id}`);
    render([cartera]);
    showMessage(mensajeTabla, 'Cartera encontrada.', 'success');
  } catch (e) {
    tabla.innerHTML = '<tr><td colspan="3" class="center muted">Cartera no encontrada.</td></tr>';
    showMessage(mensajeTabla, 'Cartera no encontrada.', 'error');
  }
}

function render(carteras) {
  tabla.innerHTML = carteras.map(c => `
    <tr>
      <td>${safe(c.cedula)}</td>
      <td>$ ${asMoney(c.saldo)}</td>
      <td class="actions">
        <button class="small" onclick='editar(${JSON.stringify(c)})'>Editar saldo</button>
        <button class="small danger" onclick="eliminar('${c.cedula}')">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function editar(c) {
  editando = true;
  cedulaActual = c.cedula;
  cedula.value = c.cedula;
  saldo.value = c.saldo;
  cedula.disabled = true;
  formTitle.textContent = 'Editar cartera';
  btnGuardar.textContent = 'Actualizar saldo';
  btnCancelar.classList.remove('hidden');
}

async function eliminar(id) {
  if (!confirm(`¿Eliminar cartera de ${id}?`)) return;
  try {
    const res = await apiDelete(`/cartera/${id}`);
    showMessage(mensajeTabla, typeof res === 'string' ? res : 'Cartera eliminada.', 'success');
    tabla.innerHTML = '<tr><td colspan="3" class="center muted">Busca una cartera por cédula.</td></tr>';
    limpiar();
  } catch (e) {
    showMessage(mensajeTabla, `No se pudo eliminar: ${e.message}`, 'error');
  }
}

function limpiar(resetTable = true) {
  editando = false;
  cedulaActual = '';
  form.reset();
  cedula.disabled = false;
  formTitle.textContent = 'Crear cartera';
  btnGuardar.textContent = 'Guardar';
  btnCancelar.classList.add('hidden');
}
