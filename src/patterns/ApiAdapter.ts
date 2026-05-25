/**
 * Adapter Pattern
 * Allows objects with incompatible interfaces to collaborate.
 */

// A "Legacy" API that returns XML-like strings and has a weird method name
class LegacyApiService {
    public getLegacyXmlData(endpoint: string): string {
        console.log(`Connecting to Legacy XML API at ${endpoint}...`);
        return `<response><status>200</status><data>Success from ${endpoint}</data></response>`;
    }
}

// Target interface (the one our modern React app wants to use)
export interface ModernApiService {
    fetchJson(url: string): Promise<{ status: number; message: string }>;
}

// The Adapter
export class ApiAdapter implements ModernApiService {
    private legacyService: LegacyApiService;

    constructor() {
        this.legacyService = new LegacyApiService();
    }

    public async fetchJson(url: string): Promise<{ status: number; message: string }> {
        // Translate modern URL to legacy endpoint
        const endpoint = url.split('/').pop() || 'default';
        
        // Call the legacy method
        const xmlResponse = this.legacyService.getLegacyXmlData(endpoint);
        
        // Parse the "XML" (simulated)
        const statusMatch = xmlResponse.match(/<status>(.*)<\/status>/);
        const dataMatch = xmlResponse.match(/<data>(.*)<\/data>/);
        
        // Return modern JSON format
        return {
            status: statusMatch ? parseInt(statusMatch[1]) : 500,
            message: dataMatch ? dataMatch[1] : 'Error'
        };
    }
}
