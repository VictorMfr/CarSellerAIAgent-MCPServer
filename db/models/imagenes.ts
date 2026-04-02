import { DataTypes } from "sequelize";
import db from "../connect";

const Imagen = db.define('Imagen', {
    url: DataTypes.TEXT,
    descripcion: DataTypes.TEXT 
}, {
    tableName: 'imagenes'
});

export default Imagen;

