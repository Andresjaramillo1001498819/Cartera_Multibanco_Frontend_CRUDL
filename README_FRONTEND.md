# Cartera Multibanco Frontend

Frontend independiente para consumir el backend de Cartera Multibanco.

## Requisitos

1. Backend corriendo en `http://localhost:8080`.
2. MySQL/XAMPP encendido.
3. CORS habilitado en el backend para `http://localhost:5500`.

## Ejecutar frontend

Desde esta carpeta:

```powershell
python -m http.server 5500
```

Abrir:

```text
http://localhost:5500
```

También puede abrirse con Live Server de VS Code.

## Módulos

- Dashboard: `index.html`
- Usuarios: `usuarios.html`
- Bancos: `bancos.html`
- Carteras: `carteras.html`
- Cuentas bancarias: `cuentas.html`
- Transferencias: `transferencias.html`

## Nota

El backend actual no tiene endpoint para listar todas las carteras ni todas las cuentas; por eso esos módulos consultan por cédula.
