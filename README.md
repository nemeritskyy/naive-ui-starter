# ☕ Support My Work
If you enjoy this project and want to help me create more useful tools that make life easier, consider buying me a coffee! Your support keeps me motivated and fuels future development.
[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/O4O51JFE2V)
# 🚀 Naive UI Starter Template

A modern **Vue 3** + **TypeScript** starter template powered by:
- ⚡ Vite for fast builds
- 🎨 Naive UI as the main UI library
- 📦 Pinia for state management
- 📡 Axios for HTTP requests
- 🛠 ESLint + Prettier for code quality & formatting
- 🐶 Husky + lint-staged for pre-commit checks
- 🎯 SCSS support out of the box
- ⚙️ Auto-imports for components and icons

Perfect for building scalable admin panels, dashboards, or any modern SPA with Naive UI.

---

## 📦 Features

- **Vue 3 + TypeScript**
- **Naive UI** components with auto-import support
- **Pinia** state management
- **Axios** for API calls
- **SCSS** support
- **ESLint** + **Prettier** configured with flat config
- **Husky** + **lint-staged** to lint/format on commit
- Auto-imported icons via **unplugin-icons**
- Auto-imported components via **unplugin-vue-components**

---

## 📥 Installation & Setup

### 1. Clone the repository
```
git clone https://github.com/nemeritskyy/naive-ui-starter.git
cd naive-ui-starter
```

### 2. Install dependencies
```
npm install
# or
pnpm install
```

### 3. Install Prettier (if not installed globally)
```
npm install --save-dev prettier
```

### 4. Install Husky & lint-staged
```
npm install --save-dev husky lint-staged
```

### 5. Enable Husky
```
npm run prepare
```

### 6. Create a pre-commit hook
```
npx husky add .husky/pre-commit "npx lint-staged"
```

Now, every time you commit, **Husky** will run `lint-staged`, which will:
- Lint and fix staged files using ESLint
- Format staged files using Prettier

---

## 🏃 Scripts

| Command                | Description                                         |
|------------------------|-----------------------------------------------------|
| `npm run dev`          | Start development server with hot-reload            |
| `npm run build`        | Build for production                                |
| `npm run preview`      | Preview the production build                        |
| `npm run lint`         | Run ESLint checks                                   |
| `npm run lint:fix`     | Auto-fix ESLint issues                              |
| `npm run format`       | Check formatting with Prettier                      |
| `npm run format:fix`   | Format code with Prettier                           |
| `npm run check`        | Run both ESLint and Prettier checks                 |

---

## 🔍 Pre-commit Hook

**lint-staged** config in `package.json`:
```
"lint-staged": {
  "*.{ts,tsx,vue,js,scss}": [
    "eslint --fix",
    "prettier --write"
  ]
}
```
This ensures only staged files are linted and formatted — keeping commits fast.

---

## 🗂 Project Structure

```
├── public/                # Static assets
├── src/
│   ├── assets/            # SCSS, images, fonts
│   ├── components/        # Vue components
│   ├── pages/             # Page components (used in router)
│   ├── store/             # Pinia stores
│   ├── services/          # Axios API services
│   ├── router/            # Vue Router configuration
│   ├── styles/            # Global SCSS
│   ├── App.vue            # Root component
│   ├── main.ts            # Entry file
│   └── shims.d.ts         # TypeScript shims
├── .husky/                # Husky hooks
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## ⚙️ Auto Imports

This project uses:
- **unplugin-auto-import** for Vue composables, Naive UI hooks, Pinia, etc.
- **unplugin-vue-components** for automatic component registration
- **unplugin-icons** for icon auto-import

No need to manually import most components or icons — just use them directly.

---

## 🖌 SCSS Support

You can write `.scss` styles in components or global style files.  
Global SCSS variables/mixins can be imported in `vite.config.ts`.

---

## 📜 License

MIT © 2025 - Built with ❤️ using Vue 3 & Naive UI
