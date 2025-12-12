
# API REST Versionada - Node.js

API REST versionada construida con Node.js que proporciona endpoints organizados por versiones con características avanzadas de seguridad, monitoreo y notificaciones.

## Características

- **API Versionada**: Soporte para múltiples versiones de API
- **Autenticación JWT**: Seguridad con tokens JWT
- **Rate Limiting**: Control de límite de solicitudes por usuario/IP
- **Logging de Operaciones**: Registro detallado de actividades
- **Documentación OpenAPI**: Generación automática de documentación Swagger/OpenAPI
- **Webhooks**: Sistema de notificaciones para cambios en productos
- **Gestión de Productos**: CRUD completo de productos

## Requisitos

- Node.js >= 14
- npm o yarn

## Instalación

```bash
npm install
```

## Configuración

Crear archivo `.env`:

```
PORT=3000
JWT_SECRET=secreto_aqui
DB_URL=tu_url_base_datos
```

## Uso

```bash
npm start
```

La API estará disponible en `http://localhost:3000`

Documentación OpenAPI: `http://localhost:3000/api-docs`

