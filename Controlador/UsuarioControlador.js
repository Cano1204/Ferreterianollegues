const modelo = require('../modelo/UsuarioModelo');

const obtenerUsuario = (req, res) => {
  const Usuario = modelo.getAllUsuario();
  res.json(Usuario);
};

const crearUsuario = (req, res) => {
 const {t1 :idUsuario,t2 :documento,t3 :nombres,t4 :telefono,t5 : correo } =req.body;

  if (modelo.getUsuarioById(idUsuario)) {
    return res.status(400).json({ error: 'El usuario ya existe' });
  }

  const nuevo = {
    idUsuario,
    documento,
    nombres,
    telefono,
    correo
  };

  const usuarioCreado =modelo.addUsuario(nuevo);
  res.status(201).json(usuarioCreado);
};

const actuatilzarUsuario =(req, res) => {
  const documento = req.params.documento;
  const data = req.body;

  const actualizado = modelo.updateUsuario(documento, data);
  if (!actualizado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json(actualizado);
};

const eliminarUsuario =(req, res) => {
  const documento = req.params.idUsuario;

  const eliminado = modelo.deleteUsuario(documento);
  if (!eliminado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({ mensaje: "suario eliminado correctamente", usuaruio: eliminado});
};

module.exports = {
 obtenerUsuario,
 crearUsuario,
 actuatilzarUsuario,
 eliminarUsuario
};