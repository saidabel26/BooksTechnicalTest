# Aplicación Web de Gestión de Libros

Una aplicación web full-stack completa para gestionar un catálogo de libros. Consiste en una API backend robusta construida con ASP.NET Core y un frontend moderno y responsivo construido con Angular y Bootstrap.

## Características

- **Listar Libros**: Ver una lista completa de libros con sus títulos, número de páginas y fechas de publicación.
- **Ver Detalles**: Ver la descripción completa, extracto y detalles de un libro específico.
- **Crear Libros**: Añadir nuevos libros al catálogo a través de un formulario fácil de usar.
- **Editar Libros**: Actualizar la información de los libros existentes.
- **Buscar por ID**: Ir rápidamente a los detalles de un libro específico introduciendo su identificador único.
- **Eliminar Libros**: Eliminar libros del catálogo.

## Stack Tecnológico

### Backend
- **Framework**: ASP.NET Core Web API (.NET 8)
- **Arquitectura**: Patrón orientado a servicios con una clara separación de responsabilidades.
- **Documentación**: Interfaz de usuario de Swagger integrada para probar y explorar la API fácilmente.

### Frontend
- **Framework**: Angular 22 (Standalone Components)
- **Estilos**: Bootstrap 5 para un diseño limpio y responsivo.
- **Enrutamiento**: Rutas con carga diferida (lazy-loading) para un rendimiento óptimo.

## Notas de Implementación y Arquitectura

- **IHttpClientFactory (Backend)**: Se utilizó para gestionar eficientemente las conexiones HTTP al comunicarse con la API de datos externa (FakeAPI), evitando problemas comunes como el agotamiento de sockets.
- **Standalone Components (Frontend)**: Se utilizó la arquitectura moderna de Angular (sin `NgModule`) ya que es el estándar actual y recomendado para nuevos proyectos.
- **zone.js y ChangeDetectorRef (Frontend)**: Dado que Angular 22 utiliza nativamente la API *Fetch* para las peticiones HTTP (la cual no es interceptada automáticamente por `zone.js` de la misma forma que XHR), se configuró `zone.js` en los polyfills y se utilizó `ChangeDetectorRef.detectChanges()` de forma manual. Esto garantiza que la interfaz de usuario se actualice correctamente de forma reactiva tras recibir las respuestas asíncronas de la API.
