import {body, validationResult} from "express-validator";

export const validarCrearUsuario =[
    body("nombre")
    .notEmpty()
    .withMessage("El nombre es obligatorio.")
    .isLength({ min: 2 })
    .withMessage("El nombre debe tener al menos 2 caracteres."),

    body("email")
    .notEmpty()
    .withMessage("El email es obligatorio.")
    .isEmail()
    .withMessage("Debe ser un email valido."),


    body("password")
    .notEmpty()
    .withMessage("La contraseña es obligatoria.")
    .isLength({ min: 6 })
    .withMessage("La contraseña debe tener al menos 6 caracteres."),


    body("rol")
    .optional()
    .isIn(["admin", "usuario"])
    .withMessage("El rol debe ser `admin` o `usuario`.")
];

export const validarActualizarUsuario = [
    body("nombre")
        .optional()
        .isLength({ min: 2 })
        .withMessage("El nombre debe tener al menos 2 caracteres."),

    body("email")
        .optional()
        .isEmail()
        .withMessage("Debe ser un email válido."),

    body("password")
        .optional()
        .isLength({ min: 6 })
        .withMessage("La contraseña debe tener al menos 6 caracteres."),

    body("rol")
        .optional()
        .isIn(["admin", "usuario"])
        .withMessage("El rol debe ser 'admin' o 'usuario'.")
];


export const manejarErroresValidacion = (req, res, next) => {
    const errores = validationResult(req);

    if (!errores.isEmpty()) {
        return res.status(422).json({
            error: "datos invalidos",
            detalles: errores.array(),
        });
    }

    next();
};