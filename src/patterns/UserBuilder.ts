/**
 * Builder Pattern
 * Separates the construction of a complex object from its representation.
 */

export class User {
    public firstName?: string;
    public lastName?: string;
    public email?: string;
    public age?: number;
    public address?: string;

    constructor() {}

    public toString(): string {
        return JSON.stringify(this, null, 2);
    }
}

export class UserBuilder {
    private user: User;

    constructor() {
        this.user = new User();
    }

    public setFirstName(firstName: string): UserBuilder {
        this.user.firstName = firstName;
        return this;
    }

    public setLastName(lastName: string): UserBuilder {
        this.user.lastName = lastName;
        return this;
    }

    public setEmail(email: string): UserBuilder {
        this.user.email = email;
        return this;
    }

    public setAge(age: number): UserBuilder {
        this.user.age = age;
        return this;
    }

    public setAddress(address: string): UserBuilder {
        this.user.address = address;
        return this;
    }

    public build(): User {
        const result = this.user;
        // Reset the builder for next use or just return the final product
        this.user = new User();
        return result;
    }
}
