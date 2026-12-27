import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./shared/logger";

app.listen(env.PORT, "0.0.0.0", () => {

    logger.info({
        port: env.PORT,
        environment: env.NODE_ENV
    }, "Server started");

});
