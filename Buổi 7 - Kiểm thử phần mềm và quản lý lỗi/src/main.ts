import { createApiServer } from "./exceptions/api-server";

const PORT = 3000;

const server = createApiServer(true);

server.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});