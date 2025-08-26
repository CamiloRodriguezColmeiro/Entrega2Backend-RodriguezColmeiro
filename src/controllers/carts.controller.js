import CartManager from '../dao/managers/CartManager.js';

const cartManager = new CartManager('./src/data/carts.json');

export const createCart = async (req, res) => {
  try {
    const cart = await cartManager.createCart();
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear carrito', details: error.message });
  }
};

export const getCartById = async (req, res) => {
  try {
    const cart = await cartManager.getCartById(req.params.cid);
    cart ? res.json(cart) : res.status(404).json({ error: 'Carrito no encontrado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar carrito', details: error.message });
  }
};

export const addProductToCart = async (req, res) => {
  try {
    const updatedCart = await cartManager.addProductToCart(req.params.cid, req.params.pid);
    updatedCart ? res.json(updatedCart) : res.status(404).json({ error: 'No se pudo agregar el producto' });
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar producto al carrito', details: error.message });
  }
};