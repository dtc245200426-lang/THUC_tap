import { ConfigurationManager } from "./configuration-manager";

const config1 = ConfigurationManager.getInstance();
const config2 = ConfigurationManager.getInstance();

console.log("=== SINGLETON PATTERN ===");

console.log(`App name: ${config1.get("APP_NAME")}`);
console.log(`App port: ${config1.get("APP_PORT")}`);
console.log(`Environment: ${config1.get("APP_ENV")}`);

console.log(`Same instance: ${config1 === config2}`);

config1.set("APP_PORT", "8080");

console.log(`Updated port from config1: ${config1.get("APP_PORT")}`);
console.log(`Updated port from config2: ${config2.get("APP_PORT")}`);