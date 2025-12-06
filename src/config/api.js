// ========================================
// CONFIGURACIÓN CENTRALIZADA DEL API
// ========================================
// Este archivo centraliza la URL base del API para toda la aplicación
// Cambia aquí una vez y afecta todos los módulos

// OPCIÓN 1: Usar variable de entorno (Recomendado)
// Crear archivo .env en la raíz con: VITE_API_URL=https://tu-url-azure.com
// export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5219";

// OPCIÓN 2: Hardcoded (más simple, pero menos flexible)
export const API_BASE_URL = "https://kairos-api-deleon-cwffh5augvctfyb7.westus-01.azurewebsites.net";

// URLs completas de cada endpoint
export const API_ENDPOINTS = {
    AUTH: `${API_BASE_URL}/api/Auth`,
    USUARIOS: `${API_BASE_URL}/api/Usuarios`,
    ACTIVIDADES: `${API_BASE_URL}/api/Actividades`,
    CATEGORIAS: `${API_BASE_URL}/api/Categorias`,
    INTERESES: `${API_BASE_URL}/api/Intereses`,
    LUGARES: `${API_BASE_URL}/api/Lugares`,
    MENSAJES: `${API_BASE_URL}/api/MensajesContacto`,
    NOTIFICACIONES: `${API_BASE_URL}/api/Notificaciones`,
    PROMOCIONES: `${API_BASE_URL}/api/Promociones`,
    PUNTOS_INTERES: `${API_BASE_URL}/api/PuntosInteres`,
    ROLES: `${API_BASE_URL}/api/Roles`,
    RUTAS: `${API_BASE_URL}/api/Rutas`,
    SOCIOS: `${API_BASE_URL}/api/SociosAfiliados`,
    TOKENS: `${API_BASE_URL}/api/Tokens`,
    USO_DIGITAL: `${API_BASE_URL}/api/UsoDigital`,
    FAQ: `${API_BASE_URL}/api/PreguntasFrecuentes`,
};

export default API_ENDPOINTS;
