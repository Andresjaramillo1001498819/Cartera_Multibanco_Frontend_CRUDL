setActiveNav('usuarios.html');

const form = byId('formUsuario');
const formTitle = byId('formTitle');
const btnGuardar = byId('btnGuardar');
const btnCancelar = byId('btnCancelar');
const cedula = byId('cedula');
const nombreCompleto = byId('nombreCompleto');
const username = byId('username');
const clave = byId('clave');
const buscarCedula = byId('buscarCedula');
const btnBuscar = byId('btnBuscar');
const btnListar = byId('btnListar');
const tabla = byId('tabla');
const mensajeForm = byId('mensajeForm');
const mensajeTabla = byId('mensajeTabla');

let editando = false;
let cedulaOriginal = '';

document.addEventListener('DOMContentLoaded', listarUsuarios);
btnListar.addEventListener('click', listarUsuarios);
btnBuscar.addEventListener('click', buscarUsuario);
btnCancelar.addEventListener('click', limpiarForm);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const usuario = {
    cedula: cedula.value.trim(),
    nombre_completo: nombreCompleto.value.trim(),
    username: username.value.trim(),
    clave: clave.value.trim()
  };

  try {
    const res = editando
      ? await apiPut(`/usuarios/${cedulaOriginal}`, usuario)
      : await apiPost('/usuarios', usuario);
    showMessage(mensajeForm, typeof res === 'string' ? res : 'Operación realizada.', 'success');
    limpiarForm();
    await listarUsuarios();
  } catch (e) {
    showMessage(mensajeForm, `Error: ${e.message}`, 'error');
  }
});

async function listarUsuarios() {
  tabla.innerHTML = '<tr><td colspan="5" class="center muted">Cargando...</td></tr>';
  try {
    const usuarios = await apiGet('/usuarios');
    render(usuarios);
    showMessage(mensajeTabla, 'Usuarios cargados correctamente.', 'success');
  } catch (e) {
    tabla.innerHTML = '<tr><td colspan="5" class="center muted">No se pudieron cargar usuarios.</td></tr>';
    showMessage(mensajeTabla, 'No se pudieron cargar usuarios. Revisa backend y CORS.', 'error');
  }
}

async function buscarUsuario() {
  const id = buscarCedula.value.trim();
  if (!id) return showMessage(mensajeTabla, 'Ingresa una cédula.', 'error');
  try {
    const usuario = await apiGet(`/usuarios/${id}`);
    if (!usuario) throw new Error('Usuario no encontrado');
    render([usuario]);
    showMessage(mensajeTabla, 'Usuario encontrado.', 'success');
  } catch (e) {
    tabla.innerHTML = '<tr><td colspan="5" class="center muted">Usuario no encontrado.</td></tr>';
    showMessage(mensajeTabla, 'Usuario no encontrado.', 'error');
  }
}

function render(usuarios) {
  if (!usuarios || usuarios.length === 0) {
    tabla.innerHTML = '<tr><td colspan="5" class="center muted">No hay usuarios.</td></tr>';
    return;
  }
  tabla.innerHTML = usuarios.map(u => `
    <tr>
      <td>${safe(u.cedula)}</td>
      <td>${safe(getNombreCompleto(u))}</td>
      <td>${safe(u.username)}</td>
      <td>${safe(u.clave)}</td>
      <td class="actions">
        <button class="small" onclick='editar(${JSON.stringify(u)})'>Editar</button>
        <button class="small danger" onclick="eliminar('${u.cedula}')">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function editar(u) {
  editando = true;
  cedulaOriginal = u.cedula;
  cedula.value = u.cedula;
  nombreCompleto.value = getNombreCompleto(u);
  username.value = u.username || '';
  clave.value = u.clave || '';
  cedula.disabled = true;
  formTitle.textContent = 'Editar usuario';
  btnGuardar.textContent = 'Actualizar';
  btnCancelar.classList.remove('hidden');
}

async function eliminar(id) {
  if (!confirm(`¿Eliminar usuario ${id}?`)) return;
  try {
    const res = await apiDelete(`/usuarios/${id}`);
    showMessage(mensajeTabla, typeof res === 'string' ? res : 'Usuario eliminado.', 'success');
    await listarUsuarios();
  } catch (e) {
    showMessage(mensajeTabla, `No se pudo eliminar: ${e.message}`, 'error');
  }
}

function limpiarForm() {
  editando = false;
  cedulaOriginal = '';
  form.reset();
  cedula.disabled = false;
  formTitle.textContent = 'Crear usuario';
  btnGuardar.textContent = 'Guardar';
  btnCancelar.classList.add('hidden');
}
