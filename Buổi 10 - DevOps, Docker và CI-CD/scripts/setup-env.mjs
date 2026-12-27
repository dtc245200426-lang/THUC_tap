import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

if (existsSync(".env")) {
    console.log(".env already exists. Skipping setup.");
    process.exit(0);
}

if (!existsSync(".env.example")) {
    throw new Error(".env.example not found");
}

let content = readFileSync(".env.example", "utf8");

const secrets = [
    "POSTGRES_PASSWORD",
    "REDIS_PASSWORD",
    "RABBITMQ_PASSWORD",
    "JWT_ACCESS_SECRET",
    "JWT_REFRESH_SECRET"
];

for (const key of secrets) {
    const value = randomBytes(32).toString("hex");
    const pattern = new RegExp(`^${key}=.*$`, "m");

    if (pattern.test(content)) {
        content = content.replace(pattern, `${key}=${value}`);
    } else {
        content += `\n${key}=${value}\n`;
    }
}

writeFileSync(".env", content, {
    encoding: "utf8",
    mode: 0o600
});

console.log("Environment initialized successfully");
