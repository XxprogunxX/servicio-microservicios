// servicio-pagos/server.js
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración para desarrollo local
const inscripcionesURL = 'http://localhost:3001';

console.log(`💳 Servicio Pagos - Modo: DESARROLLO LOCAL`);
console.log(`📚 Comunicándose con Inscripciones: ${inscripcionesURL}`);

const pagosDB = [];

// Endpoint para obtener pagos del estudiante
app.get('/estudiante/:matricula', (req, res) => {
    const { matricula } = req.params;
    console.log(`[Pagos] Obteniendo pagos para estudiante: ${matricula}`);
    
    // Simulación de pagos
    const pagos = [
        { id: 'PAY001', concepto: 'Inscripción MAT101', monto: 1500, fecha: '2024-01-15', estado: 'COMPLETADO' },
        { id: 'PAY002', concepto: 'Inscripción PROG301', monto: 1500, fecha: '2024-01-20', estado: 'COMPLETADO' }
    ];
    
    res.json(pagos);
});

// Endpoint para realizar pago
app.post('/realizar', async (req, res) => {
    const { matricula, concepto, monto } = req.body;
    console.log(`[Pagos] Pago solicitado - Estudiante: ${matricula}, Concepto: ${concepto}, Monto: ${monto}`);

    const pagoId = `PAY-${Date.now()}`;
    const nuevoPago = {
        id: pagoId,
        matricula,
        concepto,
        monto,
        fecha: new Date().toISOString(),
        estado: 'COMPLETADO'
    };
    
    pagosDB.push(nuevoPago);
    
    res.status(201).json({
        success: true,
        pago: nuevoPago,
        message: 'Pago realizado exitosamente'
    });
});

// Endpoint para obtener historial de pagos
app.get('/historial/:matricula', (req, res) => {
    const { matricula } = req.params;
    console.log(`[Pagos] Obteniendo historial para estudiante: ${matricula}`);
    
    const historial = pagosDB.filter(pago => pago.matricula === matricula);
    res.json(historial);
});

app.post('/pagos', async (req, res) => {
    const { inscripcionId } = req.body;
    console.log(`[Pagos] Solicitud de pago recibida para inscripción: ${inscripcionId}`);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const pagoId = `PAY-${Date.now()}`;
    pagosDB.push({ id: pagoId, inscripcionId, status: 'COMPLETADO' });

    console.log(`[Pagos] Pago ${pagoId} completado.`);

    try {
        console.log(`[Pagos] Notificando al servicio de inscripciones...`);
        
        // Comunicación con el servicio de inscripciones (local o producción)
        const response = await fetch(`${inscripcionesURL}/inscripciones/confirmar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ materiaId: inscripcionId }),
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Falló la confirmación de la inscripción: ${errorText}`);
        }
        console.log('[Pagos] Notificación a inscripciones fue exitosa.');
    } catch (error) {
        console.error("[Pagos] Error al comunicarse con el servicio de inscripciones:", error.message);
    }

    res.status(201).json({ success: true, comprobanteId: pagoId, message: 'Pago completado y materia inscrita.' });
});

// Endpoint de salud para tests de integración
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'Servicio Pagos',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.listen(PORT, () => {
    console.log(`💳 Microservicio de Pagos escuchando en el puerto ${PORT}`);
});

