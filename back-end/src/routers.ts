import { Router } from "express";
import { auth, login, register, logout } from "./controller/user-controller.js";
import { authMiddleware } from "./middlewares/auth.js";
import { getProducts, deleteProduct  } from "./controller/product-controller.js";

export const router = Router();

//Rostas de usuarios
router.post("/login", login);
router.post("/register", register);
router.get("/me", authMiddleware, auth);
router.post("/logout", authMiddleware, logout);


// Rota de produto
router.get("/get-products", getProducts);
router.delete("/delete-product/:id", authMiddleware, deleteProduct);