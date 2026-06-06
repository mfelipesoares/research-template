# Research Template

A modern and lightweight template based on **Web Components** and **Vanilla JavaScript**, optimized for creating academic papers and research documentation with high performance.

## 🚀 Technologies
* **Runtime:** [Bun](https://bun.sh/)
* **Structure:** Web Components (Shadow DOM)
* **Bundler:** Bun Build (native minification)
* **Server:** Express.js (with local HTTPS support)
* **Math:** KaTeX
* **Markdown:** Marked.js + DOMPurify

## 📂 Project Structure
* `src/`: Main source code.
    * `components/`: Reusable Web Components (Header, Authors, Math, Markdown, etc.).
    * `data/`: External resources (Markdown, BibTeX, and images).
    * `server/`: Development and production server with Express.
    * `set.js`: Automation script for build and minification.
* `build/`: Optimized and minified version ready for deployment (generated automatically).

## 🛠 Available Commands

| Command | Description |
| :--- | :--- |
| `bun dev` | Starts the server in development mode (with `--watch`). |
| `bun start` | Starts the server in production mode (serving the `/build` folder). |
| `bun produce` | Executes the build, minifies components, and prepares the `/build` folder. |
| `bun keys` | It generates self-signed keys for local development. |
| `bun clean` | Clears the entire directory. |

## ⚙️ How to Use

1. **Installation:**
   Make sure you have Bun installed on your system:
   ```bash
   $ bun install

2. **Development:**
   To see your changes in real-time:
   ```bash
   $ bun keys
   $ bun dev

   Access https://localhost:8443.

3. **Production / Deploy::**
   Generate the minified bundle:
   ```bash
   $ bun produce

   GitHub Actions is configured to perform this process automatically when you push to the main branch, deploying directly to GitHub Pages.

## 📦 Deploy (GitHub Pages)
This project is configured for continuous deployment via GitHub Actions. The .github/workflows/deploy.yml workflow detects pushes to the main branch, executes the build script, and automatically publishes the contents of the build/ folder.