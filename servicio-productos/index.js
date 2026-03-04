const express = require('express');
const app = express();
const port = 3002;

app.get('/productos', (req, res) => {
    res.json([
        { id: 1, nombre: 'Laptop Profesional', precio: 3500 },
        { id: 2, nombre: 'Smartphone 5G', precio: 2200 }
    ]);
});

app.get('/productos/estado', (req, res) => {
    res.json({ mensaje: "Microservicio de productos activo" });
});

app.listen(port, () => {
    console.log(`Servicio de productos ejecutándose en el puerto ${port}`);
});
