import { DataTypes } from "sequelize";
import db from "../connect";

const Auto = db.define('Auto', {
    VIN: DataTypes.INTEGER,
    marca: DataTypes.TEXT,
    modelo: DataTypes.TEXT,
    año: DataTypes.INTEGER,
    version: DataTypes.TEXT,
    tipo_de_carroceria: DataTypes.TEXT,
    kilometraje: DataTypes.INTEGER,
    precio: DataTypes.DECIMAL(10,2)
}, {
    tableName: 'autos'
});

export default Auto;