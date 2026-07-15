import Usuario from "../database/models/usuario.js";

export async function obtenerPerfil(id) {

    const usuario = await Usuario.findByPk(id, {
        attributes: ["id", "nombre", "email", "rol"]
    });

    if (!usuario) {
        return null;
    }

    return usuario;
}
