import * as perfilService from "../services/perfil.service.js";

export async function perfil(req, res) {

    const usuario = await perfilService.obtenerPerfil(req.usuario.id);

    if (!usuario) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    return res.status(200).json({mensaje:"Acceso permitido.",
        usuario
    });
}
