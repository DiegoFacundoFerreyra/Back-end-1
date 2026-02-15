const fs = require("fs");
const path = require("path");

class CartManager {
  constructor() {
    this.path = path.join(__dirname, "../data/carts.json");
  }

  getCarts() {
    if (!fs.existsSync(this.path)) return [];
    return JSON.parse(fs.readFileSync(this.path, "utf-8"));
  }

  getCartById(id) {
    const carts = this.getCarts();
    return carts.find((c) => c.id === id);
  }

  createCart() {
    const carts = this.getCarts();

    const newCart = {
      id: carts.length ? carts[carts.length - 1].id + 1 : 1,
      products: [],
    };

    carts.push(newCart);

    fs.writeFileSync(this.path, JSON.stringify(carts, null, 2));

    return newCart;
  }

  addProductToCart(cid, pid) {
    const carts = this.getCarts();
    const cart = carts.find((c) => c.id === cid);

    if (!cart) return null;

    const productInCart = cart.products.find((p) => p.product === pid);

    if (productInCart) {
      productInCart.quantity++;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    fs.writeFileSync(this.path, JSON.stringify(carts, null, 2));

    return cart;
  }
}

module.exports = CartManager;
