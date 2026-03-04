const express = require('express');
const app = express();
const port = 3001;

app.get('/usuarios', (req, res) => {
    res.json([
        { id: 1, nombre: 'Carlos Rodríguez', rol: 'Administrador' },
        { id: 2, nombre: 'Laura Martínez', rol: 'Cliente' }
    ]);
});

app.get('/usuarios/saludo', (req, res) => {
    res.json({ mensaje: "Microservicio de usuarios funcionando correctamente" });
});

app.listen(port, () => {
    console.log(`Servicio de usuarios ejecutándose en el puerto ${port}`);
});
