import { body } from "express-validator";

export const loginValidator = [
    body("email")
        .notEmpty()
        .withMessage("El email es obligatorio")
        .isEmail()
        .withMessage("Debe ser un email válido"),

    body("password")
        .notEmpty()
        .withMessage("La contraseña es obligatoria")
];
