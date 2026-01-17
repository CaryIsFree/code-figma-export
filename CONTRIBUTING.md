# Contributing to FigmaExport

First off, thank you for considering contributing to FigmaExport! It's people like you that make the open source community such an amazing place to learn, inspire, and create.

Whether you're fixing a bug, adding a new feature, or improving documentation, we welcome your help to make this tool better for everyone.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create a new issue and include:

- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior vs. actual behavior
- Screenshots or console logs if applicable
- Your environment details (OS, Node version, etc.)

### Feature Requests

Have an idea? We'd love to hear it! Open an issue using the "Feature Request" template. Please verify that your idea fits within the project's scope (check `docs/PRODUCT.md` and `docs/ROADMAP.md`).

### Pull Requests

1.  **Fork** the repository to your own GitHub account.
2.  **Clone** the project to your machine.
3.  **Create a branch** for your fix or feature (e.g., `git checkout -b feature/amazing-feature`).
4.  **Commit** your changes with clear, descriptive commit messages.
5.  **Push** to your fork.
6.  **Open a Pull Request** against our `main` branch.

## 🛠️ Development Setup

1.  **Prerequisites:**
    - Node.js 18+ (LTS recommended)
    - npm 9+

2.  **Installation:**

    ```bash
    git clone https://github.com/CarylsFree/code-figma-export.git
    cd code-figma-export
    npm install
    ```

3.  **Start Development Server:**

    ```bash
    npm run dev
    ```

    This will start the build process in watch mode.

4.  **Running Tests:**
    ```bash
    npm run test        # Run unit tests
    npm run test:e2e    # Run end-to-end tests
    ```

## 📝 Code Style & Guidelines

We maintain high standards for code quality to ensure the plugin remains reliable and maintainable.

**Please carefully read [`AGENTS.md`](./AGENTS.md) for detailed coding conventions.**

Key highlights:

- **TypeScript Strict Mode:** We do not allow `as any`, `@ts-ignore`, or implicit `any` types.
- **Naming:**
  - Files: `kebab-case.ts`
  - Components: `PascalCase.tsx`
  - Functions: `camelCase`
- **Tailwind Class Order:** Follow the specific ordering defined in `AGENTS.md` (Layout -> Flex -> Spacing -> Sizing -> etc.).
- **Testing:** New features should include unit tests.

## 🚀 Pull Request Process

- **Small is better:** Keep PRs focused on a single task.
- **Description:** Clearly explain what your PR does and link to any relevant issues.
- **Tests:** Ensure all existing tests pass (`npm run test`) and add new tests for your changes.
- **Linting:** Run `npm run lint` before submitting to ensure your code follows our style guide.

## ❤️ Community Guidelines

We are committed to providing a friendly, safe, and welcoming environment for all.

- **Be Respectful:** Treat everyone with respect and kindness.
- **Assume Good Intent:** Constructive criticism is welcome, but please be kind and helpful.
- **Harassment-Free:** We do not tolerate harassment or abuse of any kind.

## 📄 License

By contributing, you agree that your contributions will be licensed under its MIT License.

---

**Happy Coding!** 🚀
