# VendoYo CRM

**La app con la que una inmobiliaria gestiona sus clientes y trámites desde el móvil.** Para iPhone y Android.

<p align="center">
  <img src="capturas/acceso.jpg" width="160" alt="Inicio de sesión">
  <img src="capturas/clientes.jpg" width="160" alt="Lista de clientes">
  <img src="capturas/tramites.jpg" width="160" alt="Lista de trámites">
  <img src="capturas/reportes.jpg" width="160" alt="Reportes con filtros">
  <img src="capturas/historial.jpg" width="160" alt="Historial de actividad">
</p>

_Capturas con datos inventados._

## Mi papel

Desarrollé el **frontend**: las pantallas, el diseño y la conexión con el servidor. El servidor no forma parte de mi trabajo.

## Qué puede hacer una persona

- **Clientes:** buscar, filtrar, crear, editar y eliminar.
- **Trámites:** seguir cada operación por estado: pendiente, en proceso o completado.
- **Reportes:** filtrar por cliente, estado y fechas, y exportar a CSV.
- **Historial:** ver quién cambió qué, con el antes y el después.
- **Perfil y ajustes:** foto, datos, contraseña y modo claro u oscuro.

## Retos y cómo los resolví

**El servidor no estaba terminado.** Preparé la app para funcionar con datos de prueba y pasar al servidor real cambiando una sola variable. Así se pudo avanzar con el diseño sin esperar.

**Un solo sitio para hablar con el servidor.** Todas las peticiones pasan por [`http.js`](src/services/http.js), que añade la sesión, limita el tiempo de espera y devuelve errores claros.

**Proteger la sesión.** Se guarda en el almacén seguro del teléfono, no en texto normal. Está en [`storage.js`](src/services/storage.js).

**Mantener la calidad.** El código se revisa solo antes de cada commit y otra vez en [GitHub Actions](ci/ci.yml).

## Tecnologías

React Native, Expo, Expo Router, JavaScript, Formik y Yup para los formularios, ESLint y GitHub Actions.

## Por dónde empezar a leer

- [`app/(app)`](<app/(app)>): las pantallas principales.
- [`app/(auth)`](<app/(auth)>): entrar, registrarse y recuperar la contraseña.
- [`src/components`](src/components): piezas que se reutilizan.
- [`src/services`](src/services): la conexión con el servidor.
- [`src/style/theme.js`](src/style/theme.js): colores del modo claro y oscuro.

## Sobre este repositorio

Es una muestra de mi trabajo para mi portafolio. El código pertenece a la empresa y se publica con su permiso, solo para consulta: no se puede copiar ni reutilizar. He quitado las claves, los datos reales y los recursos de marca, así que el proyecto se puede leer, pero no ejecutar tal cual. Los nombres y direcciones del código son inventados.

**Contacto:** [DdoTrip en GitHub](https://github.com/DdoTrip)
