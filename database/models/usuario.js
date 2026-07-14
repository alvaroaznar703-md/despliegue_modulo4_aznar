import { DataTypes } from "sequelize";
import sequelize from "../connection.js";

 const usuario = sequelize.define("usuarios", {
id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
},
nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
},
email:{
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
},
password: {
    type: DataTypes.STRING(230),
    allowNull: false,
},
rol: {
    type:DataTypes.STRING(60),
    allowNull: false,
    defaultValue: "admin",
},
 },
  {
    timestamps: true,
    tableName: "usuarios",
  }
);
export default usuario;