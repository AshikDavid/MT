const router= require("express").Router;
const {
  createProduct,
  deleteProduct,
  getProductBySlug,
  getProducts,
  updateProduct
} = require("../controllers/productController.js");



router.get("/", getProducts);
router.get("/:slug", getProductBySlug);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
