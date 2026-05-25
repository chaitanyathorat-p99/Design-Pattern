/**
 * Factory Pattern
 * Defines an interface for creating objects, but lets subclasses decide which class to instantiate.
 */

export interface Notification {
    send(message: string): string;
}

class EmailNotification implements Notification {
    send(message: string): string {
        return `📧 Email sent: ${message}`;
    }
}

class SMSNotification implements Notification {
    send(message: string): string {
        return `💬 SMS sent: ${message}`;
    }
}

class PushNotification implements Notification {
    send(message: string): string {
        return `🔔 Push Notification sent: ${message}`;
    }
}

export type NotificationType = "EMAIL" | "SMS" | "PUSH";

export class NotificationFactory {
    public static createNotification(type: NotificationType): Notification {
        switch (type) {
            case "EMAIL":
                return new EmailNotification();
            case "SMS":
                return new SMSNotification();
            case "PUSH":
                return new PushNotification();
            default:
                throw new Error("Invalid notification type");
        }
    }
}
