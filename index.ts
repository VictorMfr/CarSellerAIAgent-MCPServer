import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { Request, Response } from "express";
import getMCPServer from "./services/server";

const app = createMcpExpressApp();

app.post('/mcp', async (req: Request, res: Response) => {
    try {
        console.log('Recibiendo una llamada POST: ', req.body)
        const server = getMCPServer();
        const transport = new StreamableHTTPServerTransport();
        await server.connect(transport);
        return transport.handleRequest(req, res, req.body);
    } catch (error) {
        console.error('Error handling MCP request:', error);
        if (!res.headersSent) {
            res.status(500).json({
                jsonrpc: '2.0',
                error: {
                    code: -32603,
                    message: 'Internal server error'
                },
                id: null
            });
        }
    }
});

app.listen(3080, () => console.log('MCP server listening on port 3080'));