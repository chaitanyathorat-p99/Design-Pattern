/**
 * Singleton Logger Pattern
 * Ensures only one instance of the logger exists throughout the application.
 */
export class Logger {
    private static instance: Logger;
    private logs: string[] = [];

    private constructor() {
        // Private constructor prevents direct instantiation
        console.log("Logger Initialized (Singleton)");
    }

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    public log(message: string): void {
        const timestamp = new Date().toLocaleTimeString();
        const fullMessage = `[${timestamp}] ${message}`;
        
        // Log to console
        console.log(`%c${fullMessage}`, "color: #00ffcc; font-weight: bold;");
        
        // Log to simulated "file" (internal state)
        this.logs.push(fullMessage);
        
        // Persist to localStorage to simulate a physical file persistence
        localStorage.setItem("app_logs", JSON.stringify(this.logs));
    }

    public getLogs(): string[] {
        return this.logs;
    }

    public clearLogs(): void {
        this.logs = [];
        localStorage.removeItem("app_logs");
    }
}
