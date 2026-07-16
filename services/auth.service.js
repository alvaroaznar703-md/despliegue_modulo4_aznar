import "dotenv/config.js";
import usuario from "../database/models/usuario.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


export async function login(email, password) {
    
    const user= await usuario.findOne({
        where: { email }
    });

     if (!user) {
         return null;
    }
     const passwordValida = await bcrypt.compare( password, user.password);

    if (!passwordValida) {
        return null;
    }



    const token= jwt.sign(
        {
            id: user.id,
            email: user.email,
            rol: user.rol,
        },
         process.env.JWT_SECRET,
        { expiresIn: "2h" },
    );
    
     return {
        token,
        usuario: {
            id: user.id,
            nombre: user.nombre,
            email: user.email,
            rol: user.rol
        },
    };
}