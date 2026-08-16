# 🏢 AI PG Manager - Owner Panel

A high-performance, fully-typed **React 19 + TypeScript + Vite + Tailwind CSS v4** production boilerplate for building modern enterprise management dashboards. Features pre-configured **Redux Toolkit**, **TanStack React Query v5**, a modular **CSS Variables architecture**, and comprehensive example modules.

---

## ⚡ Tech Stack & Architecture

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with native CSS Variables integration (`public/css/`)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) (`@reduxjs/toolkit` + `react-redux`)
- **Data Fetching & Caching**: [TanStack React Query v5](https://tanstack.com/query/v5) + [Axios](https://axios-http.com/)
- **Routing**: [React Router v7](https://reactrouter.com/) with `PrivateRoutes` and `PublicRoutes` guards
- **Icons & UI Utilities**: [MUI Icons](https://mui.com/material-ui/material-icons/), [Formik](https://formik.org/), `clsx`, `tailwind-merge`

---

## ✨ Features

- 🔌 **Dynamic Port Configuration**: Reads `VITE_PORT` or `PORT` from `.env` with fallback to port **4001**.
- 🎨 **Modular CSS System (`public/css/`)**:
  - `fonts.css`: Google Fonts `@import` for **Poppins** across weights **200 to 900**.
  - `variables.css`: Complete HSL/Hex color palettes for Primary & Secondary shades (`50`-`950`), neutrals, font weights (`200`-`900`), line heights, letter spacing, radiuses (`xs`-`3xl`, `full`), and dark theme overrides (`[data-theme="dark"]`).
  - `typography.css` & `components.css`: Reusable UI classes (`.btn`, `.card`, `.input-control`, `.badge`) powered by CSS variables.
- 📦 **Strict Barrel Exports (`index.ts`)**: Modular imports across `Types`, `Constants`, `Utils`, `Store`, `Api`, `Components`, and `Pages`.
- 🔐 **Authentication & Route Protection**: Built-in auth state persistence in LocalStorage with automatic token injection in HTTP requests.
- 🚀 **Example Modules Included**:
  - **Dashboard**: Overview statistics, Redux counter, and theme showcase.
  - **Sign In Form**: Form validation, error handling, and Redux login action.
  - **CRUD Showcase**: Complete item creation, list rendering, deletion, and toast notifications.
  - **User Profile**: Profile information display with security options.

---

## 📁 Project Structure

```text
AI-PG-Manager-Owner-panel/
├── .env                       # Environment variables (VITE_PORT, API URL)
├── .env.example               # Template for environment variables
├── index.html                 # Main HTML entry point
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.app.json          # TypeScript compiler configuration for React
├── vite.config.ts             # Vite bundler configuration with custom port
├── public/
│   └── css/
│       ├── fonts.css          # Poppins font imports (200-900)
│       ├── variables.css      # CSS custom properties (colors, radiuses, weights)
│       ├── typography.css     # Heading and body typography styles
│       ├── components.css     # Button, Card, Input, and Badge component styles
│       └── styles.css         # Global resets and scrollbar styles
└── src/
    ├── main.tsx / index.tsx   # React 19 entry point
    ├── index.css              # Main CSS importing public/css & Tailwind @theme
    ├── App.tsx                # Providers (Redux, React Query, Router)
    ├── Api/                   # Axios methods, Query & Mutation hooks
    │   ├── Methods/           # Get, Post, Put, Delete wrappers
    │   ├── ReactQuery/        # useQueries and useMutations generic hooks
    │   ├── Queries.ts         # Query hook definitions
    │   └── Mutations.ts       # Mutation hook definitions
    ├── Attribute/             # Form fields and Global Notification Toast
    ├── Components/            # Reusable UI components (Card, Badge, etc.)
    ├── Constants/             # Route paths, Query keys, Storage keys, API URLs
    ├── Data/                  # Static menu navigation data
    ├── Layout/                # Main app layout, Header, Sidebar, Loader
    ├── Pages/                 # Page components (Dashboard, SignIn, Profile, CrudDemo)
    ├── Routers/               # React Router configuration & Auth Guards
    ├── Store/                 # Redux store & Slices (AuthSlice, ThemeSlice, ExampleSlice)
    ├── Types/                 # TypeScript interfaces (Auth, Layout, Form, Common)
    └── Utils/                 # LocalStorage wrapper, Helpers (cn, ErrorMessage), Hooks
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/AI-PG-Manager-Owner-panel.git
   cd AI-PG-Manager-Owner-panel
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env` if not present:
   ```bash
   cp .env.example .env
   ```

---

## ⚙️ Environment Variables

Configure your `.env` file in the root directory:

```env
# Application Port (Defaults to 4001 if omitted)
VITE_PORT=4001

# API Base URL
VITE_API_BASE_URL=https://api.example.com/v1

# App Environment
VITE_APP_ENV=development
```

---

## 💻 Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the application in development mode with Hot Module Replacement (HMR).  
Open [http://localhost:4001](http://localhost:4001) to view it in the browser.

### `npm run build`
Compiles TypeScript (`tsc -b`) and builds the production bundle into the `dist` folder using Vite.

### `npm run preview`
Locally previews the production build created in the `dist` directory.

---

## 🎨 Using CSS Variables & Tailwind

### CSS Variables (`public/css/variables.css`)
```css
/* Accessing in custom CSS */
.my-custom-card {
  background-color: var(--bg-card);
  border-radius: var(--radius-xl);
  color: var(--text-main);
}
```

### Tailwind CSS Classes
Tailwind v4 theme variables map directly to CSS custom properties:
```tsx
<div className="bg-primary-600 text-white rounded-xl p-6 shadow-md font-poppins font-bold tracking-wide">
  Tailwind styled card with custom CSS variables
</div>
```

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
