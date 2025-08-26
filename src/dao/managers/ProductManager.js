import fs from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';

export default class ProductManager {
  constructor(path) {
    this.path = path;
  }

  async getProducts() {
    try {
      const data = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async getProductById(id) {
    const products = await this.getProducts();
    return products.find(p => p.id === id);
  }

  async addProduct(product) {
    const requiredFields = ["title", "description", "price", "code", "stock", "status", "category", "thumbnails"];
    for (const field of requiredFields) {
      if (!(field in product)) {
        throw new Error(`El campo "${field}" es obligatorio`);
      }
    }

    if (typeof product.title !== "string" || 
        typeof product.description !== "string" || 
        typeof product.price !== "number" || 
        typeof product.code !== "string" || 
        typeof product.stock !== "number" || 
        typeof product.status !== "boolean" || 
        typeof product.category !== "string" || 
        !Array.isArray(product.thumbnails)) {
      throw new Error("Los tipos de datos de las propiedades son invalidos");
    }

    const products = await this.getProducts();

    if (products.some(p => p.code === product.code)) {
      throw new Error(`El codigo "${product.code}" ya existe`);
    }

    const newProduct = { ...product, id: uuidv4() };
    products.push(newProduct);
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return newProduct;
  }

  async updateProduct(id, updatedFields) {
    const products = await this.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...updatedFields, id };
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.getProducts();
    const filtered = products.filter(p => p.id !== id);
    await fs.writeFile(this.path, JSON.stringify(filtered, null, 2));
    return id;
  }
}
