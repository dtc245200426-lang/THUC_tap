export class ConfigurationManager {
    private static instance: ConfigurationManager;

    private readonly settings: Map<string, string> = new Map();

    private constructor() {
        this.settings.set("APP_NAME", "E-commerce");
        this.settings.set("APP_PORT", "3000");
        this.settings.set("APP_ENV", "development");
    }

    public static getInstance(): ConfigurationManager {
        if (!ConfigurationManager.instance) {
            ConfigurationManager.instance =
                new ConfigurationManager();
        }

        return ConfigurationManager.instance;
    }

    public get(key: string): string | undefined {
        return this.settings.get(key);
    }

    public set(key: string, value: string): void {
        this.settings.set(key, value);
    }
}