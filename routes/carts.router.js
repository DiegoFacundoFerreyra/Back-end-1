const express = require("express");
const CartManager = require("../manager/CartManager");

const router = express.Router();
const cartManager = new CartManager();

router.post("/", (req, res) => {
  const newCart = cartManager.createCart();
  res.status(201).json(newCart);
});

router.get("/:cid", (req, res) => {
  const cart = cartManager.getCartById(Number(req.params.cid));

  cart
    ? res.json(cart.products)
    : res.status(404).json({ error: "Carrito no encontrado" });
});

router.post("/:cid/product/:pid", (req, res) => {
  const cart = cartManager.addProductToCart(
    Number(req.params.cid),
    Number(req.params.pid),
  );

  cart
    ? res.json(cart)
    : res.status(404).json({ error: "Carrito no encontrado" });
});

module.exports = router;
