// api-gateway/server.js (CONFIGURACIÓN LOCAL)
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración para desarrollo local

const inscripcionesURL = 'http://localhost:3001';
const pagosURL = 'http://localhost:3002';

console.log(`🚀 Modo: DESARROLLO LOCAL`);
console.log(`📚 Servicio Inscripciones: ${inscripcionesURL}`);
console.log(`💳 Servicio Pagos: ${pagosURL}`);

// Proxy para el servicio de inscripciones
app.use('/api/inscripciones', createProxyMiddleware({
    target: inscripcionesURL,
    changeOrigin: true,
    pathRewrite: {
        '^/api/inscripciones': '', // Regla de reescritura de ruta corregida
    },
}));

// Proxy para el servicio de pagos
app.use('/api/pagos', createProxyMiddleware({
    target: pagosURL,
    changeOrigin: true,
    pathRewrite: {
        '^/api/pagos': '', // Regla de reescritura de ruta corregida
    },
}));

// Endpoint para perfil (simulado en el gateway)
app.get('/api/perfil/:matricula', (req, res) => {
    const { matricula } = req.params;
    console.log(`[API Gateway] Obteniendo perfil para: ${matricula}`);
    
    // Simulación de perfil
    const perfil = {
        id: 1,
        nombre: 'Miguel Alumno',
        matricula: matricula,
        email: 'miguel.alumno@universidad.edu',
        carrera: 'Ingeniería en Desarrollo de Software',
        cuatrimestre: '7mo',
        grupo: 'A',
        telefono: '555-0123',
        direccion: 'Calle Principal 123'
    };
    
    res.json(perfil);
});

// Endpoint para actualizar perfil
app.put('/api/perfil/:matricula', (req, res) => {
    const { matricula } = req.params;
    const perfilData = req.body;
    console.log(`[API Gateway] Actualizando perfil para: ${matricula}`);
    
    res.json({
        success: true,
        message: 'Perfil actualizado exitosamente',
        perfil: { ...perfilData, matricula }
    });
});

// Endpoint de salud para tests de integración
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'API Gateway',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.listen(PORT, () => {
    console.log(`🚀 API Gateway escuchando en el puerto ${PORT}`);
    console.log(`🌐 Accede a: http://localhost:${PORT}`);
});

