# 🛒 Tienda Online - Angular

Aplicación web de gestión de productos (CRUD completo) desarrollada con **Angular** moderno en modo **Zoneless**, utilizando **Signals** para la reactividad, enrutamiento protegido con **Route Guards**, interceptores HTTP y persistencia de datos mediante una API REST.

Este proyecto fue desarrollado como práctica integral de arquitectura Frontend, aplicando estándares actuales del ecosistema Angular y buenas prácticas de consumo de APIs.

---

## 💡 ¿Por qué MockAPI.io en lugar de Firebase?

Aunque muchos cursos tradicionales de Angular utilizan **Firebase Realtime Database** para simplificar la persistencia, en este proyecto se decidió reemplazarlo por **MockAPI.io** por las siguientes razones técnicas:

* **Estándar REST real:** Firebase devuelve objetos anidados con claves autogeneradas y requiere sufijos propietarios (`.json`). MockAPI expone endpoints REST limpios que devuelven arrays JSON estándar, replicando exactamente el comportamiento de un backend profesional (Node.js/Express, Spring Boot, etc.).
* **Desacoplamiento total (Sin *Vendor Lock-in*):** Al consumir una API REST estándar con `HttpClient`, el frontend queda completamente independiente del proveedor. Migrar esta aplicación a un backend propio en el futuro solo requiere cambiar la URL base en `ProductoService`.
* **Autenticación y envío de tokens realista:** En lugar de pasar credenciales como parámetros en la URL (`?auth=token`), se implementó un **Interceptor funcional (`HttpInterceptorFn`)** que adjunta automáticamente el encabezado `Authorization: Bearer <token>` en cada petición saliente.
* **Enfoque 100% Frontend:** Permite concentrar el desarrollo en la arquitectura de Angular (componentes, servicios, *Observables*, *Signals*, rutas y seguridad) sin depender de configuraciones de infraestructura ni sufrir pausas automáticas por inactividad.

---

## 🚀 Funcionalidades principales

* **CRUD completo de productos:** Listado, creación (`POST`), edición (`PUT`) y eliminación (`DELETE`) persistidos en la nube.
* **Arquitectura Zoneless + Signals:** Detección de cambios optimizada sin `Zone.js`, actualizando la interfaz de forma reactiva al recibir respuestas asíncronas.
* **Routing y manejo de errores:** Navegación SPA con rutas dinámicas (`/editar/:id`) y página de error 404 (`PaginaError`) para rutas inexistentes.
* **Seguridad y Route Guards:** Protección de rutas sensibles (`/agregar` y `/editar/:id`) mediante `CanActivateFn` (`authGuard`), redirigiendo automáticamente al login si no existe una sesión activa.
* **Interceptor HTTP:** Inyección automática de token JWT simulado en los headers de las peticiones.
* **Deploy listo para SPA:** Configuración de redireccionamiento (`public/_redirects`) para soporte de rutas en **Netlify**.

---

## 🛠️ Stack Tecnológico

* **Framework:** Angular (Standalone Components, Zoneless, Signals)
* **Lenguaje:** TypeScript
* **Estilos:** CSS3 (Diseño responsive con Flexbox)
* **Peticiones HTTP:** `HttpClient` & RxJS (`Observables`)
* **API / Persistencia:** MockAPI.io
* **Hosting:** Netlify

---

## 🔐 Credenciales de prueba

Para acceder a las rutas protegidas de creación, edición y eliminación de productos, iniciar sesión en `/login` con:

* **Email:** `admin@tienda.com`
* **Contraseña:** `123456`

---

## ⚙️ Instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/Tomas2439/tienda-online.git](https://github.com/Tomas2439/tienda-online.git)
   cd tienda-online
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo:**
   ```bash
   ng serve -o
   ```
   La aplicación estará disponible en `http://localhost:4200/`.

4. **Compilar para producción:**
   ```bash
   ng build
   ```
   Los archivos compilados se generarán en `dist/tienda-online/browser`.