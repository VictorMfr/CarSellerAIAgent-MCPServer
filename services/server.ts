import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import z from "zod";
import { Auto, Imagen } from '../db/models/associations';

export default function getMCPServer() {
    const server = new McpServer({ name: 'Agente de ventas', version: '1.0.0' });

    server.registerTool(
        'greet',
        {
            description: 'Greets a person with a given name.',
            inputSchema: z.object({
                name: z.string().describe('The name of the person to greet.')
            }),
        },
        async ({ name }) => {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Hello, ${name}!`
                    }
                ]
            }
        }
    );

    server.registerTool(
        'listar_autos',
        {
            description: 'Listar los autos disponibles',
        },
        async () => {

            const cars = await Auto.findAll({
                include: Imagen
            });

            const result = JSON.stringify(cars);

            return {
                content: [
                    {
                        type: 'text',
                        text: `Aqui tienes los datos de los vehiculos: ${result}`
                    }
                ]
            }
        }
    )

    return server;
}
