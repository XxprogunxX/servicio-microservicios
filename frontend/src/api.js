/**
 * PATRÓN DAO (DATA ACCESS OBJECT) IMPLEMENTADO
 * 
 * Este archivo implementa el patrón DAO para abstraer el acceso a datos.
 * 
 * Características del patrón DAO:
 * 1. Abstrae la lógica de acceso a datos de la lógica de negocio
 * 2. Centraliza todas las operaciones de datos en un solo lugar
 * 3. Facilita el cambio de fuente de datos sin afectar la UI
 * 4. Proporciona una interfaz consistente para acceder a datos
 * 
 * Ventajas:
 * - Separación de responsabilidades
 * - Fácil testing y mocking
 * - Reutilización de código
 * - Mantenimiento simplificado
 */

// Configuración base de la API
const API_CONFIG = {
  BASE_URL: typeof window !== 'undefined' && window.location.hostname === 'localhost' 
    ? 'http://localhost:3000/api'
    : 'https://api-gateway-bimt.onrender.com/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3
};

// Clase base para manejo de errores de API
class APIError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.data = data;
  }
}

// Clase principal del DAO
class SchoolSystemDAO {
  constructor(config = API_CONFIG) {
    this.baseURL = config.BASE_URL;
    this.timeout = config.TIMEOUT;
    this.retryAttempts = config.RETRY_ATTEMPTS;
  }

  /**
   * Método genérico para realizar peticiones HTTP
   * @param {string} endpoint - Endpoint de la API
   * @param {Object} options - Opciones de la petición
   * @returns {Promise} - Respuesta de la API
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      timeout: this.timeout,
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new APIError(
          errorData.message || `HTTP Error: ${response.status}`,
          response.status,
          errorData
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      
      // Error de red o timeout
      throw new APIError(
        `Error de conexión: ${error.message}`,
        0,
        { originalError: error.message }
      );
    }
  }

  /**
   * Método con reintentos automáticos
   * @param {Function} requestFn - Función que realiza la petición
   * @param {number} attempts - Número de intentos restantes
   * @returns {Promise} - Respuesta de la API
   */
  async requestWithRetry(requestFn, attempts = this.retryAttempts) {
    try {
      return await requestFn();
    } catch (error) {
      if (attempts > 1 && error.status >= 500) {
        console.warn(`Reintentando petición... Intentos restantes: ${attempts - 1}`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return this.requestWithRetry(requestFn, attempts - 1);
      }
      throw error;
    }
  }

  // ==================== MÉTODOS DE AUTENTICACIÓN ====================
  
  /**
   * Autenticar usuario
   * @param {string} matricula - Matrícula del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<Object>} - Datos del usuario autenticado
   */
  async login(matricula, password) {
    // Simulación de autenticación (en producción sería una petición real)
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (matricula === '12345' && password === 'password123') {
        resolve({
            id: 1,
          nombre: 'Miguel Alumno',
          matricula: '12345',
          email: 'miguel.alumno@universidad.edu',
          carrera: 'Ingeniería en Desarrollo de Software',
          cuatrimestre: '7mo',
            grupo: 'A',
            permisos: ['read:inscripciones', 'write:inscripciones', 'read:pagos']
        });
      } else {
          reject(new APIError('Credenciales inválidas', 401));
      }
    }, 1000);
  });
  }

  /**
   * Cerrar sesión del usuario
   * @returns {Promise<void>}
   */
  async logout() {
    // En producción, invalidar token en el servidor
    return Promise.resolve();
  }

  // ==================== MÉTODOS DE INSCRIPCIONES ====================
  
  /**
   * Obtener todas las materias disponibles
   * @returns {Promise<Array>} - Lista de materias
   */
  async getMaterias() {
    return this.requestWithRetry(() => 
      this.request('/inscripciones/materias')
    );
  }

  /**
   * Obtener materias inscritas por el usuario
   * @param {string} matricula - Matrícula del usuario
   * @returns {Promise<Array>} - Lista de materias inscritas
   */
  async getMateriasInscritas(matricula) {
    return this.requestWithRetry(() => 
      this.request(`/inscripciones/estudiante/${matricula}`)
    );
  }

  /**
   * Inscribir materia
   * @param {string} matricula - Matrícula del usuario
   * @param {string} materiaId - ID de la materia
   * @returns {Promise<Object>} - Resultado de la inscripción
   */
  async inscribirMateria(matricula, materiaId) {
    return this.requestWithRetry(() => 
      this.request('/inscripciones/inscribir', {
        method: 'POST',
        body: JSON.stringify({ matricula, materiaId })
      })
    );
  }

  /**
   * Cancelar inscripción
   * @param {string} matricula - Matrícula del usuario
   * @param {string} materiaId - ID de la materia
   * @returns {Promise<Object>} - Resultado de la cancelación
   */
  async cancelarInscripcion(matricula, materiaId) {
    return this.requestWithRetry(() => 
      this.request('/inscripciones/cancelar', {
        method: 'DELETE',
        body: JSON.stringify({ matricula, materiaId })
      })
    );
  }

  // ==================== MÉTODOS DE PAGOS ====================
  
  /**
   * Obtener pagos del usuario
   * @param {string} matricula - Matrícula del usuario
   * @returns {Promise<Array>} - Lista de pagos
   */
  async getPagos(matricula) {
    return this.requestWithRetry(() => 
      this.request(`/pagos/estudiante/${matricula}`)
    );
  }

  /**
   * Realizar pago
   * @param {string} matricula - Matrícula del usuario
   * @param {Object} pagoData - Datos del pago
   * @returns {Promise<Object>} - Resultado del pago
   */
  async realizarPago(matricula, pagoData) {
    return this.requestWithRetry(() => 
      this.request('/pagos/realizar', {
        method: 'POST',
        body: JSON.stringify({ matricula, ...pagoData })
      })
    );
  }

  /**
   * Obtener historial de pagos
   * @param {string} matricula - Matrícula del usuario
   * @returns {Promise<Array>} - Historial de pagos
   */
  async getHistorialPagos(matricula) {
    return this.requestWithRetry(() => 
      this.request(`/pagos/historial/${matricula}`)
    );
  }

  // ==================== MÉTODOS DE PERFIL ====================
  
  /**
   * Obtener perfil del usuario
   * @param {string} matricula - Matrícula del usuario
   * @returns {Promise<Object>} - Perfil del usuario
   */
  async getPerfil(matricula) {
    return this.requestWithRetry(() => 
      this.request(`/perfil/${matricula}`)
    );
  }

  /**
   * Actualizar perfil del usuario
   * @param {string} matricula - Matrícula del usuario
   * @param {Object} perfilData - Datos del perfil
   * @returns {Promise<Object>} - Perfil actualizado
   */
  async actualizarPerfil(matricula, perfilData) {
    return this.requestWithRetry(() => 
      this.request(`/perfil/${matricula}`, {
        method: 'PUT',
        body: JSON.stringify(perfilData)
      })
    );
  }
}

// Instancia singleton del DAO
const schoolDAO = new SchoolSystemDAO();

// Exportar métodos individuales para compatibilidad con el código existente
export const login = (matricula, password) => schoolDAO.login(matricula, password);
export const getMaterias = () => schoolDAO.getMaterias();
export const getMateriasInscritas = (matricula) => schoolDAO.getMateriasInscritas(matricula);
export const inscribirMateria = (matricula, materiaId) => schoolDAO.inscribirMateria(matricula, materiaId);
export const cancelarInscripcion = (matricula, materiaId) => schoolDAO.cancelarInscripcion(matricula, materiaId);
export const getPagos = (matricula) => schoolDAO.getPagos(matricula);
export const realizarPago = (matricula, pagoData) => schoolDAO.realizarPago(matricula, pagoData);
export const getHistorialPagos = (matricula) => schoolDAO.getHistorialPagos(matricula);
export const getPerfil = (matricula) => schoolDAO.getPerfil(matricula);
export const actualizarPerfil = (matricula, perfilData) => schoolDAO.actualizarPerfil(matricula, perfilData);

// Exportar la clase DAO y el error personalizado para uso avanzado
export { SchoolSystemDAO, APIError };
export default schoolDAO;