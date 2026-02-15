const fs = require("fs");
const path = require("path");

class ProductManager {
  constructor() {
    this.path = path.join(__dirname, "../data/products.json");
  }

  getProducts() {
    if (!fs.existsSync(this.path)) return [];
    return JSON.parse(fs.readFileSync(this.path, "utf-8"));
  }

  getProductById(id) {
    const products = this.getProducts();
    return products.find((p) => p.id === id);
  }

  addProduct(productData) {
    const products = this.getProducts();

    const newProduct = {
      id: products.length ? products[products.length - 1].id + 1 : 1,
      ...productData,
    };

    products.push(newProduct);
    fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
    return newProduct;
  }

  updateProduct(id, updatedFields) {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) return null;

    delete updatedFields.id;

    products[index] = {
      ...products[index],
      ...updatedFields,
    };

    fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
    return products[index];
  }

  deleteProduct(id) {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);

    fs.writeFileSync(this.path, JSON.stringify(filtered, null, 2));
    return true;
  }
}

module.exports = ProductManager;
