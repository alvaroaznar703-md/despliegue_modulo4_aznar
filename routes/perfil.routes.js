import { Router } from "express";
import { verificarToken } from "../middlewares/auth.middleware.js";
import { perfil } from "../controllers/perfil.controller.js";

const router = Router();

router.get("/perfil", verificarToken, perfil);

export default router;
