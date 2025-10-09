import { SchoolSystemDAO, APIError, login, getMaterias } from '../api';

// Mock de fetch
global.fetch = jest.fn();

describe('API - Patrón DAO', () => {
  let dao;
  
  beforeEach(() => {
    dao = new SchoolSystemDAO();
    fetch.mockClear();
  });

  describe('APIError', () => {
    test('debe crear error con propiedades correctas', () => {
      const error = new APIError('Test error', 404, { code: 'NOT_FOUND' });
      
      expect(error.message).toBe('Test error');
      expect(error.status).toBe(404);
      expect(error.data).toEqual({ code: 'NOT_FOUND' });
      expect(error.name).toBe('APIError');
    });
  });

  describe('SchoolSystemDAO', () => {
    describe('constructor', () => {
      test('debe inicializar con configuración por defecto', () => {
        expect(dao.baseURL).toBe('https://api-gateway-bimt.onrender.com/api');
        expect(dao.timeout).toBe(10000);
        expect(dao.retryAttempts).toBe(3);
      });

      test('debe inicializar con configuración personalizada', () => {
        const customConfig = {
          BASE_URL: 'http://localhost:3000/api',
          TIMEOUT: 5000,
          RETRY_ATTEMPTS: 2
        };
        
        const customDAO = new SchoolSystemDAO(customConfig);
        expect(customDAO.baseURL).toBe('http://localhost:3000/api');
        expect(customDAO.timeout).toBe(5000);
        expect(customDAO.retryAttempts).toBe(2);
      });
    });

    describe('request method', () => {
      test('debe realizar petición exitosa', async () => {
        const mockResponse = { data: 'test' };
        fetch.mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockResponse)
        });

        const result = await dao.request('/test');
        
        expect(fetch).toHaveBeenCalledWith(
          'https://api-gateway-bimt.onrender.com/api/test',
          expect.objectContaining({
            timeout: 10000,
            headers: { 'Content-Type': 'application/json' }
          })
        );
        expect(result).toEqual(mockResponse);
      });

      test('debe manejar error HTTP', async () => {
        const mockResponse = {
          ok: false,
          status: 404,
          json: () => Promise.resolve({ message: 'Not Found' })
        };
        fetch.mockResolvedValue(mockResponse);

        await expect(dao.request('/test')).rejects.toThrow(APIError);
        await expect(dao.request('/test')).rejects.toThrow('Not Found');
      });

      test('debe manejar error de red', async () => {
        fetch.mockRejectedValue(new Error('Network error'));

        await expect(dao.request('/test')).rejects.toThrow(APIError);
        await expect(dao.request('/test')).rejects.toThrow('Error de conexión: Network error');
      });
    });

    describe('requestWithRetry method', () => {
      test('debe reintentar en errores 5xx', async () => {
        const mockResponse = { data: 'success' };
        
        // Primer intento falla con 500, segundo éxito
        fetch
          .mockResolvedValueOnce({
            ok: false,
            status: 500,
            json: () => Promise.resolve({ message: 'Server Error' })
          })
          .mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve(mockResponse)
          });

        const result = await dao.requestWithRetry(() => dao.request('/test'));
        
        expect(fetch).toHaveBeenCalledTimes(2);
        expect(result).toEqual(mockResponse);
      });

      test('debe fallar después de agotar intentos', async () => {
        fetch.mockResolvedValue({
          ok: false,
          status: 500,
          json: () => Promise.resolve({ message: 'Server Error' })
        });

        await expect(dao.requestWithRetry(() => dao.request('/test'))).rejects.toThrow(APIError);
        expect(fetch).toHaveBeenCalledTimes(3); // 3 intentos por defecto
      });

      test('debe no reintentar en errores 4xx', async () => {
        fetch.mockResolvedValue({
          ok: false,
          status: 404,
          json: () => Promise.resolve({ message: 'Not Found' })
        });

        await expect(dao.requestWithRetry(() => dao.request('/test'))).rejects.toThrow(APIError);
        expect(fetch).toHaveBeenCalledTimes(1); // Solo un intento
      });
    });

    describe('login method', () => {
      test('debe autenticar con credenciales válidas', async () => {
        const result = await dao.login('12345', 'password123');
        
        expect(result).toEqual({
          id: 1,
          nombre: 'Miguel Alumno',
          matricula: '12345',
          email: 'miguel.alumno@universidad.edu',
          carrera: 'Ingeniería en Desarrollo de Software',
          cuatrimestre: '7mo',
          grupo: 'A',
          permisos: ['read:inscripciones', 'write:inscripciones', 'read:pagos']
        });
      });

      test('debe rechazar credenciales inválidas', async () => {
        await expect(dao.login('invalid', 'invalid')).rejects.toThrow(APIError);
        await expect(dao.login('invalid', 'invalid')).rejects.toThrow('Credenciales inválidas');
      });
    });

    describe('getMaterias method', () => {
      test('debe obtener materias con reintentos', async () => {
        const mockMaterias = [
          { id: 1, nombre: 'Matemáticas' },
          { id: 2, nombre: 'Física' }
        ];
        
        fetch.mockResolvedValue({
          ok: true,
          json: () => Promise.resolve(mockMaterias)
        });

        const result = await dao.getMaterias();
        
        expect(fetch).toHaveBeenCalledWith(
          'https://api-gateway-bimt.onrender.com/api/inscripciones/materias',
          expect.any(Object)
        );
        expect(result).toEqual(mockMaterias);
      });
    });

    describe('inscribirMateria method', () => {
      test('debe inscribir materia correctamente', async () => {
        const mockResponse = { success: true, materiaId: 'mat1' };
        
        fetch.mockResolvedValue({
          ok: true,
          json: () => Promise.resolve(mockResponse)
        });

        const result = await dao.inscribirMateria('12345', 'mat1');
        
        expect(fetch).toHaveBeenCalledWith(
          'https://api-gateway-bimt.onrender.com/api/inscripciones/inscribir',
          expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({ matricula: '12345', materiaId: 'mat1' })
          })
        );
        expect(result).toEqual(mockResponse);
      });
    });

    describe('realizarPago method', () => {
      test('debe realizar pago correctamente', async () => {
        const mockResponse = { success: true, pagoId: 'pago1' };
        const pagoData = { monto: 1000, concepto: 'Inscripción' };
        
        fetch.mockResolvedValue({
          ok: true,
          json: () => Promise.resolve(mockResponse)
        });

        const result = await dao.realizarPago('12345', pagoData);
        
        expect(fetch).toHaveBeenCalledWith(
          'https://api-gateway-bimt.onrender.com/api/pagos/realizar',
          expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({ matricula: '12345', ...pagoData })
          })
        );
        expect(result).toEqual(mockResponse);
      });
    });
  });

  describe('Funciones exportadas', () => {
    test('login debe funcionar correctamente', async () => {
      const result = await login('12345', 'password123');
      
      expect(result).toEqual({
        id: 1,
        nombre: 'Miguel Alumno',
        matricula: '12345',
        email: 'miguel.alumno@universidad.edu',
        carrera: 'Ingeniería en Desarrollo de Software',
        cuatrimestre: '7mo',
        grupo: 'A',
        permisos: ['read:inscripciones', 'write:inscripciones', 'read:pagos']
      });
    });

    test('getMaterias debe funcionar correctamente', async () => {
      const mockMaterias = [{ id: 1, nombre: 'Test' }];
      
      fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockMaterias)
      });

      const result = await getMaterias();
      expect(result).toEqual(mockMaterias);
    });
  });

  describe('Manejo de timeouts', () => {
    test('debe configurar timeout correctamente', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({})
      });

      await dao.request('/test');
      
      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          timeout: 10000
        })
      );
    });
  });

  describe('Headers por defecto', () => {
    test('debe incluir Content-Type por defecto', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({})
      });

      await dao.request('/test');
      
      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json'
          })
        })
      );
    });

    test('debe permitir headers personalizados', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({})
      });

      await dao.request('/test', {
        headers: {
          'Authorization': 'Bearer token123'
        }
      });
      
      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer token123'
          })
        })
      );
    });
  });
});
