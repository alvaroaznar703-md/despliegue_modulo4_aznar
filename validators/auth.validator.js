import { body } from "express-validator";

export const loginValidator = [
    body("email")
        .notEmpty()
        .withMessage("El email es obligatorio")
        .isEmail()
        .withMessage("Debe ser un email válido"),

];
