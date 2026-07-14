import "dotenv/config.js";
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import sequelize from "./database/connection.js";
import usuario from "./database/models/usuario.js";
import usuarioRoutes from "./routes/usuario.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/usuarios", usuarioRoutes);

app.use("/api", authRoutes);





async function iniciar() {
    try {
        await sequelize.authenticate();
        await sequelize.sync({force: false});
        console.log("tablas sincronizadas")

        app.listen(PORT, ()=>{
            console.log(`servidor corriendo en http://localhost:${PORT}/api/usuarios`);

        });
    } catch (error) {
         console.error("Error al iniciar:", error.message);
        process.exit(1);
    }
    
}
iniciar();