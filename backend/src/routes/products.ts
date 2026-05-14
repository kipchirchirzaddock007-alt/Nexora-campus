import { Router } from "express";
import * as productController from "../controllers/productController";

const router = Router();

// Get all products
router.get("/", productController.getAllProducts);

// Get product by ID
router.get("/:productId", productController.getProductById);

// Create product
router.post("/", productController.createProduct);

// Update product
router.put("/:productId", productController.updateProduct);

// Delete product
router.delete("/:productId", productController.deleteProduct);

// Get products by seller
router.get("/seller/:sellerId", productController.getProductsBySeller);

export default router;
