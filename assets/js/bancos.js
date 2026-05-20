setActiveNav('bancos.html');

const form = byId('formBanco');
const formTitle = byId('formTitle');
const id = byId('id');
const nombre = byId('nombre');
const buscarId = byId('buscarId');
const btnBuscar = byId('btnBuscar');
const btnListar = byId('btnListar');
const btnGuardar = byId('btnGuardar');
const btnCancelar = byId('btnCancelar');
const tabla = byId('tabla');
const mensajeForm = byId('mensajeForm');
const mensajeTabla = byId('mensajeTabla');
let editando = false;
let idActual = null;

document.addEventListener('DOMContentLoaded', listar);
btnListar.addEventListener('click', listar);
btnBuscar.addEventListener('click', buscar);
btnCancelar.addEventListener('click', limpiar);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const banco = { nombre: nombre.value.trim() };
  try {
    const res = editando ? await apiPut(`/bancos/${idActual}`, banco) : await apiPost('/bancos', banco);
    showMessage(mensajeForm, editando ? 'Banco actualizado.' : 'Banco creado.', 'success');
    limpiar();
    await listar();
  } catch (e) {
    showMessage(mensajeForm, `Error: ${e.message}`, 'error');
  }
});

async function listar() {
  tabla.innerHTML = '<tr><td colspan="3" class="center muted">Cargando...</td></tr>';
  try {
    const bancos = await apiGet('/bancos');
    render(bancos);
    showMessage(mensajeTabla, 'Bancos cargados correctamente.', 'success');
  } catch (e) {
    tabla.innerHTML = '<tr><td colspan="3" class="center muted">No se pudieron cargar bancos.</td></tr>';
    showMessage(mensajeTabla, 'No se pudieron cargar bancos. Revisa backend y CORS.', 'error');
  }
}

async function buscar() {
  const value = buscarId.value.trim();
  if (!value) return showMessage(mensajeTabla, 'Ingresa un ID.', 'error');
  try {
    const banco = await apiGet(`/bancos/${value}`);
    render([banco]);
    showMessage(mensajeTabla, 'Banco encontrado.', 'success');
  } catch (e) {
    tabla.innerHTML = '<tr><td colspan="3" class="center muted">Banco no encontrado.</td></tr>';
    showMessage(mensajeTabla, 'Banco no encontrado.', 'error');
  }
}

function render(bancos) {
  if (!bancos || bancos.length === 0) {
    tabla.innerHTML = '<tr><td colspan="3" class="center muted">No hay bancos.</td></tr>';
    return;
  }
  tabla.innerHTML = bancos.map(b => `
    <tr>
      <td>${safe(b.id)}</td>
      <td>${safe(b.nombre)}</td>
      <td class="actions">
        <button class="small" onclick='editar(${JSON.stringify(b)})'>Editar</button>
        <button class="small danger" onclick="eliminar('${b.id}')">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function editar(b) {
  editando = true;
  idActual = b.id;
  id.value = b.id;
  nombre.value = b.nombre || '';
  formTitle.textContent = 'Editar banco';
  btnGuardar.textContent = 'Actualizar';
  btnCancelar.classList.remove('hidden');
}

async function eliminar(idBanco) {
  if (!confirm(`¿Eliminar banco ${idBanco}?`)) return;
  try {
    const res = await apiDelete(`/bancos/${idBanco}`);
    showMessage(mensajeTabla, typeof res === 'string' ? res : 'Banco eliminado.', 'success');
    await listar();
  } catch (e) {
    showMessage(mensajeTabla, `No se pudo eliminar: ${e.message}`, 'error');
  }
}

function limpiar() {
  editando = false;
  idActual = null;
  form.reset();
  id.value = '';
  formTitle.textContent = 'Crear banco';
  btnGuardar.textContent = 'Guardar';
  btnCancelar.classList.add('hidden');
}
