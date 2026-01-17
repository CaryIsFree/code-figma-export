# Figma to Code (shadcn/ui)

[![GitHub stars](https://img.shields.io/github/stars/CarylsFree/code-figma-export?style=social)](https://github.com/CarylsFree/code-figma-export)
[![npm version](https://img.shields.io/npm/v/code-figma-export?color=black)](https://www.npmjs.com/package/code-figma-export)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Free forever, open source, built by shadcn developers for shadcn developers.**

Instantly convert Figma designs into production-ready React code using Tailwind CSS and shadcn/ui. Stop manually transcribing styling properties and get clean, accessible code that matches your high standards.

## ✨ Features (v1.0)

We focus on quality over quantity. v1.0 delivers precise mapping for the core essentials:

- **🧱 Smart Component Detection:** Automatically recognizes and exports 5 core shadcn/ui components:
  - `Button`
  - `Card`
  - `Input`
  - `Badge`
  - `Avatar`
- **📐 Auto-Layout Intelligence:** Flawlessly translates Figma Auto Layout to Tailwind Flexbox classes (gap, padding, alignment).
- **🎨 Token-Aware Output:** Generates clean Tailwind utility classes (e.g., `text-primary`, `bg-muted`) instead of hardcoded hex values.
- **🛡️ Type-Safe:** Outputs strict TypeScript code with proper interface definitions.
- **🚀 Production Ready:** Zero "spaghetti code". The output is structured, readable, and ready to drop into your `src` folder.

## 🛠️ Installation & Usage

Currently in **Developer Preview**. To run the plugin locally:

1.  **Clone the repository**

    ```bash
    git clone https://github.com/CarylsFree/code-figma-export.git
    cd code-figma-export
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Build the plugin**

    ```bash
    npm run build
    ```

4.  **Load in Figma**
    - Open Figma Desktop App
    - Go to **Menu** > **Plugins** > **Development** > **Import plugin from manifest...**
    - Select the `manifest.json` file in this directory (or the `dist` folder if applicable).

## 🤝 Contributing

We welcome contributions from the community! Whether it's adding new component detectors, improving layout logic, or fixing bugs.

Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌍 Community

Join the conversation and help shape the future of open-source design tools:

- [💬 Join our Discord](https://discord.gg/placeholder)
- [🐛 Report Issues](https://github.com/CarylsFree/code-figma-export/issues)
- [🐦 Follow on Twitter](https://twitter.com/placeholder)
