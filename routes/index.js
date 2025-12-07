const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const pedidoController = require('../controllers/pedidoController');

// Rutas Usuarios
router.post('/usuarios', usuarioController.create);
router.get('/usuarios', usuarioController.list);
router.put('/usuarios/:id', usuarioController.update);
router.delete('/usuarios/:id', usuarioController.delete);

// Rutas Pedidos
router.post('/pedidos', pedidoController.create);
router.get('/usuarios/:id/pedidos', pedidoController.listPorUsuario);

module.exports = router;