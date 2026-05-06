# Sistema de Gestión de Superhéroes - MERN Stack

Proyecto desarrollado como Trabajo Práctico de programación. Consiste en una Single Page Application (SPA) para la visualización y gestión de un catálogo de superhéroes de Marvel y DC Comics. 

El sistema está construido bajo la pila MERN (MongoDB, Express, React, Node.js) e incluye la contenerización de la base de datos mediante Docker.

## Arquitectura del Proyecto

El proyecto está dividido en dos directorios principales:
- `/backend`: API RESTful desarrollada con Node.js y Express.
- `/frontend`: Interfaz de usuario desarrollada con React y Vite.

## Requisitos Previos

Para ejecutar este proyecto es necesario contar con:
- Node.js (v14 o superior)
- Docker y Docker Compose
- Git

## Instrucciones de Instalación y Ejecución

El proyecto utiliza un contenedor de MongoDB. Desde la raíz del proyecto, ejecutar:
docker-compose up -d

Configuración del Backend
Abrir una terminal, ingresar al directorio del backend e instalar las dependencias:
cd backend
npm install

Para inicializar la base de datos con los 40 personajes por defecto, ejecutar el script de siembra:
node seed.js

Iniciar el servidor de desarrollo:
node app.js

La API quedará escuchando en http://localhost:3000.

Configuración del Frontend
Abrir una nueva terminal, ingresar al directorio del frontend e instalar las dependencias:
cd frontend
npm install

Iniciar la aplicación de React:
npm run dev

El cliente estará disponible en http://localhost:5173.

Funcionalidades Implementadas
Catálogo y Filtrado: Visualización de personajes con filtros por casa (Marvel / DC) y barra de búsqueda en tiempo real.

Vista de Detalle: Ruta dinámica que muestra información técnica, biografía y un carrusel de imágenes interactivo por cada personaje.

Panel de Administración (CRUD): Interfaz para dar de alta, modificar y eliminar personajes de la base de datos.

Notificaciones: Implementación de alertas de estado para operaciones de base de datos exitosas o fallidas.