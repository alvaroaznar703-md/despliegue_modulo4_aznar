import * as authService from "../services/auth.service.js";

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        const resultado = await authService.login(email, password);

        if (!resultado) {
            return res.status(401).json({
                mensaje: "Email o contraseña incorrectos"
            });
        
        }

        return res.status(200).json({
            mensaje: "Login exitoso.",
            token: resultado.token,
            usuario: resultado.usuario
        });

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error interno del servidor.",
            error: error.message
        });
    }
}

