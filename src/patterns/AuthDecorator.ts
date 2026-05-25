/**
 * Decorator Pattern
 * Attaches new behaviors to objects by placing these objects inside special wrapper objects that contain the behaviors.
 */

export interface RequestHandler {
    handle(request: string): string;
}

// Concrete Component: A simple data handler
export class DataHandler implements RequestHandler {
    public handle(request: string): string {
        return `✅ Handling data request: ${request}`;
    }
}

// Base Decorator
export abstract class HandlerDecorator implements RequestHandler {
    protected component: RequestHandler;

    constructor(component: RequestHandler) {
        this.component = component;
    }

    public handle(request: string): string {
        return this.component.handle(request);
    }
}

// Concrete Decorator: Adds Authentication check
export class AuthDecorator extends HandlerDecorator {
    private isAuthenticated: boolean;

    constructor(component: RequestHandler, isAuthenticated: boolean) {
        super(component);
        this.isAuthenticated = isAuthenticated;
    }

    public handle(request: string): string {
        if (!this.isAuthenticated) {
            return `❌ Authentication Failed for: ${request}`;
        }
        console.log("Authentication successful, applying behavior additions...");
        const response = super.handle(request);
        return `${response} (Authenticated Session)`;
    }
}

// Concrete Decorator: Adds Logging
export class LoggingDecorator extends HandlerDecorator {
    public handle(request: string): string {
        console.log(`[LOG] Incoming request: ${request}`);
        const response = super.handle(request);
        console.log(`[LOG] Response generated: ${response}`);
        return response;
    }
}
