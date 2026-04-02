import { InferAttributes, Model } from "sequelize";
import db from "./connect"
import { Auto, Imagen } from './models/associations';

const autosPrueba = [
  {
    VIN: 102938475,
    marca: "Toyota",
    modelo: "Corolla",
    año: 2022,
    version: "SE Hybrid",
    tipo_de_carroceria: "Sedán",
    kilometraje: 15000,
    precio: 24500.00
  },
  {
    VIN: 987654321,
    marca: "Honda",
    modelo: "Civic",
    año: 2021,
    version: "Sport",
    tipo_de_carroceria: "Sedán",
    kilometraje: 32000,
    precio: 21000.50
  },
  {
    VIN: 554433221,
    marca: "Ford",
    modelo: "F-150",
    año: 2023,
    version: "Lariat",
    tipo_de_carroceria: "Pickup",
    kilometraje: 5000,
    precio: 58000.00
  },
  {
    VIN: 112233445,
    marca: "Tesla",
    modelo: "Model 3",
    año: 2023,
    version: "Long Range",
    tipo_de_carroceria: "Sedán",
    kilometraje: 8000,
    precio: 45900.00
  },
  {
    VIN: 667788990,
    marca: "Volkswagen",
    modelo: "Tiguan",
    año: 2020,
    version: "Comfortline",
    tipo_de_carroceria: "SUV",
    kilometraje: 45000,
    precio: 27800.00
  },
  {
    VIN: 334455667,
    marca: "Mazda",
    modelo: "CX-5",
    año: 2019,
    version: "Grand Touring",
    tipo_de_carroceria: "SUV",
    kilometraje: 62000,
    precio: 23500.00
  },
  {
    VIN: 998877665,
    marca: "BMW",
    modelo: "M3",
    año: 2024,
    version: "Competition",
    tipo_de_carroceria: "Sedán",
    kilometraje: 1200,
    precio: 82000.00
  },
  {
    VIN: 445566778,
    marca: "Jeep",
    modelo: "Wrangler",
    año: 2021,
    version: "Rubicon",
    tipo_de_carroceria: "Todoterreno",
    kilometraje: 28000,
    precio: 42000.00
  },
  {
    VIN: 223344556,
    marca: "Hyundai",
    modelo: "Tucson",
    año: 2022,
    version: "Limited",
    tipo_de_carroceria: "SUV",
    kilometraje: 19500,
    precio: 31200.00
  },
  {
    VIN: 778899001,
    marca: "Chevrolet",
    modelo: "Camaro",
    año: 2018,
    version: "SS",
    tipo_de_carroceria: "Coupé",
    kilometraje: 54000,
    precio: 35000.00
  }
];

async function seedDatabase() {
    const autos = await Auto.bulkCreate(autosPrueba);
    console.log('Seed realizado exitosamente')
}

seedDatabase();