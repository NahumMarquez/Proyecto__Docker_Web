const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const PORT = 3000;

// Servir archivos HTML, CSS y JavaScript
app.use(express.static(path.join(__dirname, '../public')));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API de información del contenedor
app.get('/api/info', (req, res) => {
    res.json({
        estado: 'Activo y Aislado',
        contenedorId: os.hostname(),
        sistema: `${os.type()} ${os.release()} (${os.arch()})`,
        hora: new Date().toLocaleTimeString()
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor web ejecutándose en el puerto ${PORT}`);
});