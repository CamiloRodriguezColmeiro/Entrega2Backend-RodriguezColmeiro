import ProductManager from '../dao/managers/ProductManager.js';

const productManager = new ProductManager('./src/data/products.json');

export const getProducts = async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos', details: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await productManager.getProductById(req.params.pid);
    product ? res.json(product) : res.status(404).json({ error: 'Producto no encontrado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar producto', details: error.message });
  }
};


export const createProduct = async (req, res) => {
  try {
    const newProduct = await productManager.addProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ error: 'Datos invalidos o faltantes', details: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updated = await productManager.updateProduct(req.params.pid, req.body);
    updated ? res.json(updated) : res.status(404).json({ error: 'Producto no encontrado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar producto', details: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await productManager.deleteProduct(req.params.pid);
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar producto', details: error.message });
  }
};