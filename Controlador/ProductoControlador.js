const modelo = require('../modelo/ProductoModelo');

const obtenerProducto = (req, res) => {
  const Producto = modelo.getAllProducto();
  res.json(Producto);
};

const crearProducto = (req, res) => {
 const {t1 :idProducto,t2 :producto,t3 :valorUnitario} = req.body;

  if (modelo.getProductoById(idProducto)) {
    return res.status(400).json({ error: 'El producto ya existe' });
  }

  const nuevo = {
    idProducto,
    producto,
    valorUnitario
  };

  const productoCreado =modelo.addProducto(nuevo);
  res.status(201).json(productoCreado);
};

const actuatilzarProducto =(req, res) => {
  const id = req.params.idProducto;
  const data = req.body;

  const actualizado = modelo.updateProducto(idProducto, data);
  if (!actualizado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(actualizado);
};

const eliminarProducto =(req, res) => {
  const idProducto  = req.params.idProducto;

  const eliminado = modelo.deleteProducto(idProducto);
  if (!eliminado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json({ mensaje: "Producto eliminado correctamente", producto: eliminado});
};

module.exports = {
 obtenerProducto,
 crearProducto,
 actuatilzarProducto,
 eliminarProducto
};
