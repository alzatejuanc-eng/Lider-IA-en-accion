# MIEDE AI Leaders — Modelo de Negocio Interactivo

Plataforma de visualización del modelo de negocio completo para MIEDE AI Leaders, el programa de capacitación online que convierte líderes en arquitectos de IA exitosa.

## 🎯 Sobre el Proyecto

Aplicación React interactiva que documenta:
- **Visión del programa** y propuesta de valor
- **MIEDE Personal Assessment** integrado al currículo
- **8 semanas de programa** con entregables reales por pilar
- **5 tiers de precios** y su estructura
- **Funnel de adquisición** paso a paso
- **Proyección financiera** conservadora (Año 1–3)

Diseñado para CEOs y C-Suite que buscan implementar IA en sus empresas latinoamericanas.

## 📋 Requisitos

- Node.js 16+ 
- npm o yarn
- Cuenta en GitHub y Vercel (para deployment)

## 🚀 Instalación Local

```bash
# 1. Clona el repositorio
git clone https://github.com/TU_USUARIO/miede-ai-leaders.git
cd miede-ai-leaders

# 2. Instala dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm start
```

La aplicación se abrirá en **http://localhost:3000**

## 📦 Estructura del Proyecto

```
miede-ai-leaders/
├── public/
│   └── index.html          # Punto de entrada HTML
├── src/
│   ├── index.js            # Inicialización React
│   └── App.jsx             # Componente principal (8 tabs)
├── package.json            # Dependencias
├── .gitignore              # Archivos ignorados por git
└── README.md               # Este archivo
```

## 🌐 Deploy en Vercel

### Opción 1: Desde GitHub (Recomendado — automático)

1. **Sube a GitHub:**
```bash
git add .
git commit -m "Initial commit - MIEDE AI Leaders"
git push -u origin main
```

2. **Conecta con Vercel:**
   - Ve a **vercel.com** → Login con GitHub
   - Click en **"Add New" → "Project"**
   - Selecciona el repo `miede-ai-leaders`
   - Framework Preset: **React** (auto-detectado)
   - Click **"Deploy"** → ¡Listo en ~1 minuto!

3. **Resultado:** Tu app en una URL pública como:
   ```
   https://miede-ai-leaders.vercel.app
   ```

4. **Deployments automáticos:** Cada vez que hagas `git push` a `main`, Vercel redeploya automáticamente.

### Opción 2: CLI de Vercel (Manual)

```bash
# Instala Vercel CLI (una sola vez)
npm install -g vercel

# Deploy desde la carpeta del proyecto
vercel

# Sigue las instrucciones interactivas
```

## 🛠️ Build para Producción

```bash
npm run build
```

Genera la carpeta `/build` lista para servir. Vercel hace esto automáticamente.

## 📱 Características

✅ **8 Secciones navegables:**
1. Visión General
2. MIEDE Personal Assessment
3. Estructura del Programa (8 semanas + Sem 0)
4. 5 Tiers de Precios
5. Funnel de Adquisición
6. Proyección Financiera

✅ **Diseño:**
- Tema ejecutivo: Negro + Dorado + Acentos de color
- Responsive (mobile, tablet, desktop)
- Tipografía: Crimson Pro (Google Fonts)
- Dark mode nativo

✅ **Interactivo:**
- Tabs navegables
- Acordeones expandibles (tiers, semanas)
- Gráficos de barras para ingresos
- Códigos de color por pilar y tier

## 🔧 Personalización

### Cambiar colores
En `App.jsx`, busca el objeto `G` (línea ~3):
```javascript
const G = {
  bg: "#0A0B0F",           // Background
  gold: "#C9A84C",         // Color primario (dorado)
  // ... más colores
};
```

### Cambiar contenido
- **Tiers:** Array `tiers` (línea ~40)
- **Semanas:** Array `weeks` (línea ~100)
- **Pilares:** Array `pillars` (línea ~20)
- **Datos financieros:** Array `revenues` (línea ~300)

## 📊 Variables de Entorno

Este proyecto no usa variables de entorno (no tiene backend).

Si en el futuro necesitas añadir APIs:
```javascript
// .env.local
REACT_APP_API_URL=https://api.example.com
```

Accedible como: `process.env.REACT_APP_API_URL`

## 🚨 Troubleshooting

**"Port 3000 already in use"**
```bash
npm start -- --port 3001
```

**"Module not found: Can't resolve 'react'"**
```bash
rm -rf node_modules package-lock.json
npm install
```

**App se ve roto en Vercel**
- Vercel auto-detecta React. Asegúrate que `package.json` esté en la raíz.
- Si dice "build failed", revisa los logs en Vercel dashboard.

## 📄 Licencia

Propiedad intelectual de **Transformación ExO**. Todos los derechos reservados.

## 👨‍💼 Autor

**Juan Carlos Alzate García**  
Founder, Certified ExO Coach  
ExO Mindset Award Latin America  
Guayaquil, Ecuador

---

**Última actualización:** Abril 2026  
**Versión:** 2.0
