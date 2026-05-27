(() => {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true' && !window.location.href.includes('login.html')) {
        window.location.href = 'login.html';
    }
})();
function showMessage(element, text, type = 'success') {
  element.textContent = text;
  element.className = `message ${type}`;
}

function clearMessage(element) {
  element.textContent = '';
  element.className = 'message hidden';
}

function asMoney(value) {
  if (value === null || value === undefined || value === '') return '0';
  return Number(value).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function byId(id) {
  return document.getElementById(id);
}

function safe(value) {
  return value === null || value === undefined ? '' : String(value);
}

function getNombreCompleto(usuario) {
  return usuario.nombre_completo || usuario.nombreCompleto || '';
}

function setActiveNav(pageName) {
  document.querySelectorAll('.navbar a').forEach(a => {
    if (a.getAttribute('href') === pageName) a.classList.add('active');
  });
}
