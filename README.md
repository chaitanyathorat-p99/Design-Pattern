# 🌌 PatternLabs: The Interactive Design Patterns Laboratory

**PatternLabs** is a premium, highly aesthetic dark-mode dashboard built with **TypeScript**, **React 19**, and **Vite**. It serves as an interactive playground to demonstrate and learn classic **Gang of Four (GoF)** software design patterns through live visual execution, micro-interactions, and real-time state tracking.

---

## 🎨 Visual Preview & Theme
The application is crafted using a custom **Outfit font** and a mathematical **dark-mode glassmorphic interface**, which utilizes rich radial backdrop gradients, high-blur filters (`backdrop-filter`), glowing focus rings, and CSS micro-animations.

---

## 📂 Project Directory Structure

```text
design-patterns-assignment/
├── .gitignore              # Configured to exclude node_modules, build directories, and logs
├── eslint.config.js        # Strict ESLint linter configuration
├── index.html              # Core HTML structure loading our Outfit typography
├── package.json            # Scripts, dependencies (React 19), and devDependencies (Vite, TS)
├── tsconfig.json           # Global TypeScript configuration
├── vite.config.ts          # Optimized Vite bundler configuration
└── src/
    ├── App.css             # Main component layout styles
    ├── App.tsx             # Interactive dashboard and state controller
    ├── index.css           # Global design system tokens and glassmorphism styling
    ├── main.tsx            # Application entrypoint
    └── patterns/           # Pure, decouplable design pattern implementations
        ├── Logger.ts              # Creational: Singleton Logger
        ├── NotificationFactory.ts # Creational: Notification Factory
        ├── UserBuilder.ts         # Creational: Complex User Builder
        ├── ApiAdapter.ts          # Structural: Legacy XML Adapter
        └── AuthDecorator.ts       # Structural: Dynamic Handler Decorator
```

---

## 🏗️ Implemented Design Patterns

### 1. Creational Patterns
Creational patterns focus on object creation mechanisms, increasing flexibility and reuse of existing code.

#### 🌌 **Singleton Logger** (`src/patterns/Logger.ts`)
*   **Concept**: Restricts a class to a single global instance and provides a global access point to it.
*   **Implementation**: 
    *   Utilizes a `private constructor` to prevent direct instantiation.
    *   Exposes a static `getInstance()` method for thread-safe access.
    *   Simulates real-world disk write operations by persisting messages to `localStorage` alongside active console tracking.
    *   Features a **live-polling event monitor** on the frontend.

#### 📧 **Notification Factory** (`src/patterns/NotificationFactory.ts`)
*   **Concept**: Defines an interface for creating objects, letting subclasses decide which class to instantiate.
*   **Implementation**:
    *   Exposes a unified `Notification` interface with a `send(message)` signature.
    *   Implements concrete delivery services: `EmailNotification`, `SMSNotification`, and `PushNotification`.
    *   A static `NotificationFactory` class instantiates the correct service type dynamically using type-safe enums (`"EMAIL" | "SMS" | "PUSH"`).

#### 🛠️ **Complex User Builder** (`src/patterns/UserBuilder.ts`)
*   **Concept**: Separates the step-by-step construction of a complex object from its final representation.
*   **Implementation**:
    *   The `User` object maintains optional, multi-attribute profiles (`firstName`, `lastName`, `email`, `age`, `address`).
    *   The `UserBuilder` class implements method chaining (`setFirstName(name).setEmail(mail)...`) returning its own builder context.
    *   The final product is yielded only when calling `.build()`, which automatically resets the internal builder state for subsequent constructions.

---

### 2. Structural Patterns
Structural patterns explain how to assemble objects and classes into larger structures while keeping these structures flexible and efficient.

#### 🔌 **Legacy API Adapter** (`src/patterns/ApiAdapter.ts`)
*   **Concept**: Allows objects with incompatible interfaces to collaborate.
*   **Implementation**:
    *   A mock `LegacyApiService` acts as the Adaptee, outputting strictly formatted XML documents using an incompatible method signature `getLegacyXmlData()`.
    *   Our modern UI targets the asynchronous JSON interface `ModernApiService`.
    *   The `ApiAdapter` wraps the legacy service, processes the XML using regular expressions, maps status codes, and returns parsed JSON payloads dynamically.

#### 🛡️ **Handler Decorator** (`src/patterns/AuthDecorator.ts`)
*   **Concept**: Attaches new behaviors to objects dynamically by placing them inside wrapper components.
*   **Implementation**:
    *   A base `DataHandler` processes raw incoming strings.
    *   We introduce dynamic wrappers through abstract `HandlerDecorator` composition.
    *   `AuthDecorator` checks authentication toggles at runtime and intercepts queries before passing them down.
    *   `LoggingDecorator` listens to and logs operational payloads to the terminal.
    *   Enables nesting decorators (e.g., `new AuthDecorator(new LoggingDecorator(handler), status)`) to create modular execution pipelines.

---

## ⚡ Getting Started (Local Development)

### Prerequisites
*   [Node.js](https://nodejs.org/) (Version 18+ recommended)
*   [NPM](https://www.npmjs.com/) 

### 1. Install Dependencies
Navigate to the root directory and install all React, TypeScript, and Vite dependencies:
```bash
npm install
```

### 2. Run the Development Server
Launch the local dev environment. It will start instantly with Vite:
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser to interact with the dashboard.

### 3. Build & Preview for Production
To bundle the application with strict type checks and optimize assets:
```bash
npm run build
npm run preview
```

---

## 🚀 Future Roadmap: Behavioral Patterns
The architectural design of **PatternLabs** makes it easily extensible. You can integrate **Behavioral Patterns** next:
*   **Strategy Pattern**: Dynamically toggle compression algorithms (e.g., ZIP vs GZIP) on text streams.
*   **Observer Pattern**: Subscribe UI panels to live events fired from a central broker.
*   **Command Pattern**: Implement an undo/redo queue of state changes across the dashboard cards.
