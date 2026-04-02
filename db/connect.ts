import { Sequelize } from "sequelize";
import { config } from "dotenv";

config();

const { DB_HOST, DB_DATABASE, DB_USERNAME, DB_PASSWORD } = process.env;

if (!DB_HOST || !DB_DATABASE || !DB_USERNAME || !DB_PASSWORD) {
    throw new Error('No se han cargado las variables de entorno para la conexión a la BD');
}

const db = new Sequelize({
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    dialect: 'mysql'
});

try {
    db.authenticate();
    console.log('Connection has been established successfully.');
} catch (error) {
    console.error('Unable to connect to the database:', error);
}

export default db;

