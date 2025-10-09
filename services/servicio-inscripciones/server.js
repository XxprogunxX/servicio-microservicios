// servicio-inscripciones/server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración para desarrollo local
console.log(`📚 Servicio Inscripciones - Modo: DESARROLLO LOCAL`);

// Simulación de base de datos en memoria
const materiasDB = {
    'MAT101': { id: 'MAT101', nombre: 'Cálculo Diferencial', cupo: 25, inscritos: 10 },
    'FIS201': { id: 'FIS201', nombre: 'Física Clásica', cupo: 30, inscritos: 28 },
    'PROG301': { id: 'PROG301', nombre: 'Estructura de Datos', cupo: 20, inscritos: 20 },
    'DB401': { id: 'DB401', nombre: 'Bases de Datos Avanzadas', cupo: 25, inscritos: 15 },
};
const inscripcionesDB = [];

// Endpoint para obtener todas las materias (usado por el frontend)
app.get('/materias', (req, res) => {
    console.log(`[Inscripciones] Obteniendo lista de materias`);
    res.json(Object.values(materiasDB));
});

// Endpoint para obtener materias inscritas por estudiante
app.get('/estudiante/:matricula', (req, res) => {
    const { matricula } = req.params;
    console.log(`[Inscripciones] Obteniendo materias inscritas para estudiante: ${matricula}`);
    
    // Simulación de materias inscritas
    const materiasInscritas = [
        { id: 'MAT101', nombre: 'Cálculo Diferencial', estado: 'CONFIRMADA' },
        { id: 'PROG301', nombre: 'Estructura de Datos', estado: 'CONFIRMADA' }
    ];
    
    res.json(materiasInscritas);
});

// Endpoint para inscribir materia
app.post('/inscribir', (req, res) => {
    const { matricula, materiaId } = req.body;
    console.log(`[Inscripciones] Inscripción solicitada - Estudiante: ${matricula}, Materia: ${materiaId}`);

    const materia = materiasDB[materiaId];
    if (!materia) {
        return res.status(404).json({ error: 'Materia no encontrada' });
    }

    if (materia.inscritos >= materia.cupo) {
        return res.status(400).json({ error: 'No hay cupo disponible.' });
    }

    // Simulación de inscripción exitosa
    res.status(201).json({ 
        success: true, 
        message: 'Inscripción exitosa',
        materia: materia
    });
});

// Endpoint para cancelar inscripción
app.delete('/cancelar', (req, res) => {
    const { matricula, materiaId } = req.body;
    console.log(`[Inscripciones] Cancelación solicitada - Estudiante: ${matricula}, Materia: ${materiaId}`);

    res.status(200).json({ 
        success: true, 
        message: 'Inscripción cancelada exitosamente'
    });
});

// Endpoint para procesar una inscripción
app.post('/inscripciones', (req, res) => {
    const { materiaId } = req.body;
    console.log(`[Inscripciones] Solicitud recibida para materia: ${materiaId}`);

    const materia = materiasDB[materiaId];
    if (!materia) {
        return res.status(404).json({ error: 'Materia no encontrada' });
    }

    if (materia.inscritos >= materia.cupo) {
        return res.status(400).json({ error: 'No hay cupo disponible.' });
    }

    // Lógica de pre-inscripción
    const nuevaInscripcion = { materiaId, status: 'PENDIENTE_PAGO', timestamp: new Date() };
    inscripcionesDB.push(nuevaInscripcion);

    console.log(`[Inscripciones] Pre-inscripción exitosa para ${materiaId}`);
    res.status(201).json({ success: true, message: 'Pre-inscripción exitosa. Realiza el pago para confirmar.' });
});

// Endpoint para confirmar una inscripción (llamado internamente por el servicio de pagos)
app.post('/inscripciones/confirmar', (req, res) => {
    const { materiaId } = req.body;
    console.log(`[Inscripciones] Confirmando inscripción para: ${materiaId}`);
    
    const materia = materiasDB[materiaId];
    if (materia) {
        materia.inscritos++;
        console.log(`[Inscripciones] Cupo actualizado para ${materiaId}: ${materia.inscritos}/${materia.cupo}`);
    }
    
    // Aquí también se actualizaría el estado en la base de datos de inscripciones
    res.status(200).json({ success: true, message: 'Inscripción confirmada.' });
});


// Endpoint de salud para tests de integración
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'Servicio Inscripciones',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.listen(PORT, () => {
    console.log(`📚 Microservicio de Inscripciones escuchando en el puerto ${PORT}`);
});