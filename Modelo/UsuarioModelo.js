let usuario = [];

const getAllUsuario  = () => usuario;

const getUsuarioById = (idUsuario) =>
  usuario.find(m => m.idUsuario === idUsuario);

const addUsuario = (usuario) => {
  usuario.push(usuario);
  return usuario;
};

const updateUsuario = (idUsuario, data) => {
  const index = usuario.findIndex(m => m.idUsuario === idUsuario);
  if (index === -1) return null;

  usuario[index] = { ...usuario[index], ...data };
  return usuario[index];
};

const deleteUsuario = (idUsuario) => {
  const index = usuario.findIndex(m => m.idUsuario === idUsuario);
  if (index === -1) return null;

  const eliminado = usuario.splice(index, 1);
  return eliminado[0];
};

module.exports = {
  getAllUsuario,
  getUsuarioById,
  addUsuario,
  updateUsuario,
  deleteUsuario
};
