import db from "./connect";
import './models/associations'

export default async function syncDB() {
    await db.sync({ force: true });

    console.log('Database sync success')

    await db.close();
}

syncDB();