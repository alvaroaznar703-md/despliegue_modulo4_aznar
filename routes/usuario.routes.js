import { Router } from "express";
import {crear, obtenerTodos, obtenerPorId, actualizar, eliminar} from "../controllers/usuario.controller.js";
import { validarCrearUsuario, manejarErroresValidacion, validarActualizarUsuario } from "../validators/usuario.validator.js";


const router= Router();

router.post("/",validarCrearUsuario, manejarErroresValidacion, crear);

router.get("/", obtenerTodos);

router.get("/:id", obtenerPorId);

router.put("/:id",validarActualizarUsuario, manejarErroresValidacion, actualizar);

router.delete("/:id", eliminar);

export default router;