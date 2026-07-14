import bcrypt from "bcryptjs";
import usuario from "../database/models/usuario.js";

const SALT_ROUNDS = 10;

export async function crearUsuario(datos) {
    const { nombre, email, password, rol } = datos;

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const nuevoUsuario = await usuario.create({
        nombre,
        email,
        password: passwordHash,
        rol,
    });

    const { password: _, ...usuarioSinPassword } = nuevoUsuario.toJSON();

    return usuarioSinPassword;
}

export async function obtenerUsuarios() {
     const usuarios = await usuario.findAll();
     return usuarios.map((user) => {
        const { password:_, ...usuarioSinPassword } = user.toJSON();
        return usuarioSinPassword;
    });
}

export async function obtenerUsuarioPorId(id) {
    const usuarioEncontrado = await usuario.findByPk(id);

    if (!usuarioEncontrado) {
        return null;
    }

    const { password: _, ...usuarioSinPassword } = usuarioEncontrado.toJSON();

    return usuarioSinPassword;
}

export async function actualizarUsuario(id, datos) {
    const { nombre, email, password } = datos;

    const usuarioEncontrado = await usuario.findByPk(id);

    if (!usuarioEncontrado) {
        return null;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    await usuarioEncontrado.update({
        nombre,
        email,
        password: passwordHash,
    });

    const { password: _, ...usuarioSinPassword } = usuarioEncontrado.toJSON();

    return usuarioSinPassword;
}

export async function eliminarUsuario(id) {

    const cantidadEliminados = await usuario.destroy({
        where: {
            id: id
        }
    });

    return cantidadEliminados;
}