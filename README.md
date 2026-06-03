To Do List API
Descripción

Este proyecto corresponde al backend de una aplicación de gestión de tareas y metas personales (To Do List), desarrollado utilizando Node.js y Express. La API permite crear, consultar, actualizar y eliminar tareas, facilitando el seguimiento de actividades y objetivos personales.

Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

Node.js v18 o superior
npm v9 o superior

Para verificar las versiones instaladas:

node -v
npm -v
Instalación
Clonar el repositorio:
git clone <url-del-repositorio>
Ingresar al directorio del proyecto:
cd nombre-del-proyecto
Instalar las dependencias:
npm install
Configuración

Si el proyecto utiliza variables de entorno, crear un archivo .env en la raíz del proyecto con los valores correspondientes.

Ejemplo:

PORT=3000
NODE_ENV=development
Ejecución del Proyecto
Ambiente de Desarrollo

Ejecutar el siguiente comando:

npm run dev
Ambiente de Producción

Ejecutar el siguiente comando:

npm start
Acceso a la Aplicación

Una vez iniciado el servidor, la API estará disponible en:

http://localhost:3000
Estructura del Proyecto
├── bin/
│   └── www
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── app.js
├── package.json
└── README.md
Scripts Disponibles
Iniciar aplicación
npm start

Inicia el servidor en modo producción.

Ejecutar en modo desarrollo
npm run dev

Inicia el servidor utilizando recarga automática mediante Nodemon.

Ejecutar pruebas
npm test

Ejecuta las pruebas automatizadas del proyecto, si se encuentran configuradas.

Endpoints Principales
Obtener todas las tareas
GET /tasks
Obtener una tarea por ID
GET /tasks/:id
Crear una nueva tarea
POST /tasks

Ejemplo de cuerpo de la petición:

{
  "title": "Completar proyecto",
  "description": "Finalizar desarrollo del backend",
  "dueDate": "2026-06-30",
  "status": "pending"
}
Actualizar una tarea
PUT /tasks/:id
Eliminar una tarea
DELETE /tasks/:id
Tecnologías Utilizadas
Node.js
Express.js
JavaScript (ES6+)
Nodemon
Express Generator
Autor

Proyecto desarrollado como parte de la implementación de una API REST para la gestión de tareas y metas personales.
