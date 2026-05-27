# Design System Lit

This is a demonstration of a Design System using Lit to generate native Web Components styled with Material Web Components (`@material/web`).

## 🌟 Key Features

* **Lit**: Building standard Web Components using the `lit` framework.
* **Material Web Components**: Leveraging `@material/web` for Material Design 3 guidelines.
* **Dark Mode**: Fully supports a light/dark mode switch.
* **Vite**: Super fast build tool and development server.
* **Tailwind CSS v4**: Utility-first CSS framework for layout styling.

## 📦 Emulated Monorepo Architecture

* `src/libs/ds-components`: Simulates a separate library containing UI components.
* `src/libs/ds-components/registry.ts`: The central point that imports and registers all Lit Custom Elements.

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/design-system-lit.git
   cd design-system-lit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000/`.

---
*Developed with a focus on building framework-agnostic design systems with Lit and Web Components.*
