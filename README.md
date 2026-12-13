# veterinaria-san-marcos
Proyecto Full Stack 2
Nombre del equipo: Team Rocket

## Examen Final Transversal (EFT)

- **Documentación del proyecto:** PENDIENTE-LINK-CARPETA-DRIVE
- **Video de presentación EFT:** PENDIENTE-LINK-DIRECTO-MP4
- **Repositorio del backend:** https://github.com/Rvslam025/backend


Integrantes: 
Matías Araya Venegas, mata.araya@duocuc.cl
Natanael Valenzuela, na.valenzuelap@duocuc.cl
Esteban Acuña, este.acuna@duocuc.cl


Caso: Veterinaria San Marcos


Descripción del caso: La Veterinaria San Marcos hace todo a mano, todo a papel, tanto el ingreso y la agenda de clientes , la ficha de los pacientes, las facturas, básicamente todo el papeleo. Incluso, la venta de productos era solo presencial. Por eso haremos una página web donde se  todo lo antes mencionado, para llegar a más clientes además de agilizar y digitalizar el sistema actual.


Estructura del proyecto: atoms, molecules, organisms, templates, pages, services, utils.


Tecnologías utilizadas: React Bootstrap, Vite


Cómo ejecutar el proyecto:npm install y npm run dev.


Material complementario: https://drive.google.com/drive/folders/14uv288wBqot90gsA3A5HgwN1aOmsDZ9a?usp=drive_link



## Conexión con el backend (Parcial 3)

El frontend ya no guarda datos en `localStorage`: consume la API REST de Spring Boot, que tiene dos microservicios.

- **Repositorio del backend:** PENDIENTE-LINK-REPO-BACKEND
- **Swagger:** http://PENDIENTE-IP:8081/swagger-ui.html (auth) y http://PENDIENTE-IP:8082/swagger-ui.html (clínica)

| Variable (`.env`) | Para qué | Valor local |
|---|---|---|
| `VITE_AUTH_URL` | auth-service: registro, inicio de sesión y JWT | `http://localhost:8081/api` |
| `VITE_CLINICA_URL` | clinica-service: servicios y citas | `http://localhost:8082/api` |

Cómo ejecutar: `cp .env.example .env`, luego `npm install` y `npm run dev`. Si el backend está en la EC2, en el `.env` cambia `localhost` por la IP pública de la EC2. En el backend, `CORS_ORIGINS` debe incluir `http://localhost:5173`.

Dónde está cada pieza (Guía 20):

| Pieza | Archivo | Qué hace |
|---|---|---|
| Instancias de Axios | `src/services/api.js` | `baseURL`, `timeout`, el token en el encabezado `Authorization` y el aviso de sesión vencida (401) |
| Services | `src/services/autenticacionService.js`, `categoriaService.js`, `usuarioService.js`, `servicioService.js`, `citaService.js` | Una función por endpoint. Solo aquí se usa Axios |
| DTO de entrada | `src/dto/` | Arman el cuerpo exacto que pide la API (el precio de una cita NO viaja: lo calcula el servidor) |
| Estado compartido | `src/context/AutenticacionContext.jsx`, `CategoriasContext.jsx`, `ServiciosContext.jsx`, `CitasContext.jsx` | Llaman a los services y guardan la respuesta en el estado |
| Rutas por rol | `src/routes/RutaProtegida.jsx` | Solo mejora la experiencia: la seguridad real está en el backend |

Qué puede hacer cada rol:

| Rol | Pantallas |
|---|---|
| Visitante (sin sesión) | Inicio (con destacados), servicios, categorías, búsqueda, detalle de servicio, nosotros, blog, contacto con mapa, inicio de sesión y registro |
| CLIENTE | Lo anterior + `/perfil`, solicitar cita, mis citas (ver y cancelar) |
| RECEPCIONISTA | Lo del visitante + `/perfil` y `/admin/citas` (ver la agenda, filtrar por estado, confirmar, proponer otro horario y rechazar) |
| ADMIN | Lo de recepcionista + `/admin/servicios` (CRUD del catálogo), `/admin/categorias` (CRUD de categorías) y `/admin/usuarios` (crear cuentas con rol, editar, desactivar) |

Renovación de la sesión: el token dura 60 minutos. Dos minutos antes de que venza, `AutenticacionContext` llama a `POST /auth/renovar` y guarda el token nuevo. Si la cuenta fue desactivada, el backend no lo renueva y la sesión se cierra.

Si alguien entra a una ruta sin sesión, va a la página de inicio de sesión. Si entra con un rol que no corresponde, ve el aviso "No tienes permiso para ver esta página".

Pruebas (`npm run test:run`): formularios, validaciones, precios, el service de servicios con Axios simulado, el guardado del token en `sessionStorage`, el DTO de usuarios y `RutaProtegida` (sin sesión, rol sin permiso, rol permitido y mientras se verifica la sesión). Una prueba de `precios.test.js` falla a propósito, para mostrar cómo se ve un error.

Decisiones:

- **La sesión sobrevive a la recarga:** el token se guarda en `sessionStorage`, que se borra al cerrar la pestaña. Al abrir la página, si hay un token guardado se llama a `GET /auth/perfil` para recuperar el usuario y su rol. Mientras tanto, las rutas protegidas muestran "Cargando sesión..." en vez de mandar a iniciar sesión. Si el token venció, se borra y se pide iniciar sesión otra vez. El usuario no se guarda en el navegador: el rol siempre lo confirma el backend.
- **Cerrar sesión** borra el token del navegador, pero el token sigue siendo válido en el servidor hasta que vence (60 min).
- Las validaciones de los formularios solo ayudan al usuario: el backend vuelve a validar todo.
- Los archivos `src/data/servicios.js` y `src/data/citas.json` ya no se usan. Los servicios pasaron a ser datos iniciales de la base (migración `V1__crear_servicios.sql` del backend).
