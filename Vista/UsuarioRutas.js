const express = require('express');
const router = express.Router();
const Usuariocontrolador = require('../controlador/Usuariocontrolador');

router.get('/', Usuariocontrolador.obtenerUsuario,);
router.post('/', Usuariocontrolador.crearUsuario);
router.put('/:documento', Usuariocontrolador.actuatilzarUsuario);
router.delete('/:idUsuario', Usuariocontrolador.eliminarUsuario);

module.exports = router;
