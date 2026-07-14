import {crearUsuario, obtenerUsuarios, obtenerUsuarioPorId, actualizarUsuario, eliminarUsuario} from "../services/usuario.service.js";

export async function crear(req, res) {
    try {
        const usuario = await crearUsuario(req.body);

        res.status(201).json({
            mensaje: "Usuario creado correctamente",
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol,
            },
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error interno del servidor",
            error: error.message
        });
    }
}

export async function obtenerTodos(req, res) {
    try {
        const usuarios = await obtenerUsuarios();

        res.status(200).json(usuarios);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
}

export async function obtenerPorId(req, res) {
    try {
        const usuario = await obtenerUsuarioPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado por ID"
            });
        }
    
            res.status(200).json(usuario);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
}

export async function actualizar(req, res) {
    try {
        const usuario = await actualizarUsuario(
            req.params.id,
            req.body
        );

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Usuario actualizado correctamente",
            usuario
        });

    } catch (error) {
        res.status(500).json({
             mensaje: "Error interno del servidor",
            error: error.message
        });
    }
}

export async function eliminar(req, res) {
    try {
        const usuario = await eliminarUsuario(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Usuario eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje:"Error en el servidor"
        });
    }
}