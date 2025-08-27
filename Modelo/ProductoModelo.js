let producto = [];

const getAllProducto = () => producto;
const getProductoById = (idProducto) =>
  producto.find(m => m.idProducto === idProducto);

const addProducto = (producto) => {
  producto.push(producto);
  return producto;
};

const updateProducto = (idProducto, data) => {
  const index = producto.findIndex(m => m.idProducto === idProducto);
  if (index === -1) return null;

  producto[index] = { ...producto[index], ...data };
  return producto[index];
};

const deleteProducto = (idProducto) => {
  const index = producto.findIndex(m => m.idProducto === idProducto);
  if (index === -1) return null;

  const eliminado = producto.splice(index, 1);
  return eliminado[0];
};

module.exports = {
  getAllProducto,
  getProductoById,
  addProducto,
  updateProducto,
  deleteProducto
};
