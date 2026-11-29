# Guía y Archivos Base — VERTICAL ESTUDIO WEB

Sigue estos pasos para dejar tu proyecto listo en tu carpeta **Documentos**:

---

## Opción Rápida (Automática en Windows)
1. Crea una carpeta llamada `vertical-estudio-web` dentro de tu carpeta **Documentos**.
2. Guarda los archivos que aparecen más abajo dentro de esa carpeta con sus nombres exactos.
3. Crea dentro una subcarpeta `src` (con `main.jsx`, `index.css` y tu `App.jsx` descargado desde el editor de la derecha) y una subcarpeta `public/renders/` (con `proyecto-1042` y `proyecto-1043`).

---

## 1. Archivos en la raíz (`Documentos\vertical-estudio-web\`)

### `package.json`
```json
{
  "name": "vertical-estudio-web",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.460.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "vite": "^5.4.11"
  }
}
```

### `index.html`
```html
<!doctype html>
<html lang="es" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>VERTICAL ESTUDIO | Arquitectura, BIM y Construcción — Tacna</title>
    <meta
      name="description"
      content="Estudio de arquitectura, diseño BIM y ejecución de obra en Tacna dirigido por el Arq. Alberto Aguilar Chanini (CAP N° 25735)."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#F5F4F0] text-[#141413] antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `vite.config.js`
```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

### `tailwind.config.js`
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

### `postcss.config.js`
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## 2. Archivos dentro de `src/` (`Documentos\vertical-estudio-web\src\`)

### `src/main.jsx`
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    background-color: #F5F4F0;
    color: #141413;
  }

  h1, h2, .font-editorial {
    font-family: 'Cormorant Garamond', Georgia, serif;
  }
}
```

### `src/App.jsx`
* Descarga o copia todo el código del archivo **`App.jsx`** que tienes abierto en el editor de la derecha (`Vertical Estudio Editorial`) y guárdalo dentro de `Documentos\vertical-estudio-web\src\App.jsx`.

---

## 3. Estructura Final Verificada
```text
Documentos/
└── vertical-estudio-web/
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    ├── public/
    │   └── renders/
    │       ├── proyecto-1042/
    │       │   ├── fachada-dia.jpg
    │       │   ├── fachada-noche-2.jpg
    │       │   ├── sala-escalera.jpg
    │       │   └── dormitorio-balcon.jpg
    │       └── proyecto-1043/
    │           ├── fachada-perspectiva.jpg
    │           ├── fachada-frontal.jpg
    │           ├── interior-mezzanine.jpg
    │           └── interior-logistica.jpg
    └── src/
        ├── App.jsx
        ├── index.css
        └── main.jsx
```