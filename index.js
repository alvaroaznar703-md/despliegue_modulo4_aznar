import "dotenv/config.js";
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import sequelize from "./database/connection.js";
import usuario from "./database/models/usuario.js";
import usuarioRoutes from "./routes/usuario.routes.js";
import authRoutes from "./routes/auth.routes.js";
import perfilRoutes from "./routes/perfil.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/usuarios", usuarioRoutes);

app.use("/api", authRoutes);

app.use("/api", perfilRoutes);





async function iniciar() {
    try {
        await sequelize.authenticate();
        await sequelize.sync({force: false});
        console.log("tablas sincronizadas")

        app.listen(PORT, ()=>{
            console.log(`servidor corriendo en http://localhost:${PORT}/api/usuarios`);
            console.log(`servidor corriendo en http://localhost:${PORT}/api/login`);
              console.log(`servidor corriendo en http://localhost:${PORT}/api/perfil`);

        });
    } catch (error) {
         console.error("Error al iniciar:", error.message);
        process.exit(1);
    }
    
}
iniciar();