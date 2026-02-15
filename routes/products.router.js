//OJO CON ESTE ARCHIVO, AHY COSAS SIN DEFINIR Y ESTA RARO

const express = require("express");
const ProductManager = require("../manager/ProductManager");

const router = express.Router();
const productManager = new ProductManager();

router.get("/", (req, res) => {
  res.json(productManager.getProducts());
});

router.get("/:pid", (req, res) => {
  const product = productManager.getProductById(Number(req.params.pid));
  product
    ? res.json(product)
    : res.status(404).json({ error: "Producto no encontrado" });
});

router.post("/", (req, res) => {
  const newProduct = productManager.addProduct(req.body);
  res.status(201).json(newProduct);
});

router.put("/:pid", (req, res) => {
  const updated = productManager.updateProduct(
    Number(req.params.pid),
    req.body,
  );

  updated
    ? res.json(updated)
    : res.status(404).json({ error: "Producto no encontrado" });
});

router.delete("/:pid", (req, res) => {
  productManager.deleteProduct(Number(req.params.pid));
  res.json({ message: "Producto eliminado" });
});

module.exports = router;
