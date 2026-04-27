# 📋 GUÍA PASO A PASO: GitHub → Vercel

## ⚡ En 5 minutos: De cero a producción

---

## PASO 1: Descarga los archivos

1. En Claude, he generado estos archivos en `/mnt/user-data/outputs/`:
   - `package.json`
   - `README.md`
   - `.gitignore`
   - `public/index.html`
   - `src/index.js`
   - `src/App.jsx`

2. **Descargalos todos** (presiona el botón de descargar en la interfaz Claude)

3. Crea una carpeta en tu máquina:
   ```
   miede-ai-leaders/
   ├── package.json
   ├── README.md
   ├── .gitignore
   ├── public/
   │   └── index.html
   └── src/
       ├── index.js
       └── App.jsx
   ```

---

## PASO 2: Crear repositorio en GitHub

### Opción A: Desde GitHub web (más fácil)

1. Ve a **github.com** → Login
2. Click en **"+"** (arriba a la derecha) → **"New repository"**
3. Llena:
   - **Repository name:** `miede-ai-leaders`
   - **Description:** "MIEDE AI Leaders - Programa de capacitación online"
   - **Visibility:** `Public` ✅
   - **Initialize with:** NO marques nada (lo haremos desde terminal)
4. Click **"Create repository"**

5. Verás una pantalla que dice "Quick setup" con una URL como:
   ```
   https://github.com/TU_USUARIO/miede-ai-leaders.git
   ```
   **Cópiala.**

---

## PASO 3: Subir archivos a GitHub (desde terminal)

1. **Abre terminal** en la carpeta `miede-ai-leaders`

2. Inicializa git:
   ```bash
   git init
   ```

3. Añade tu nombre y email de GitHub:
   ```bash
   git config user.name "Tu Nombre"
   git config user.email "tu-email@gmail.com"
   ```

4. Agrega todos los archivos:
   ```bash
   git add .
   ```

5. Haz el primer commit:
   ```bash
   git commit -m "Initial commit - MIEDE AI Leaders Business Model"
   ```

6. Conecta con GitHub (pega la URL que copiaste antes):
   ```bash
   git remote add origin https://github.com/TU_USUARIO/miede-ai-leaders.git
   git branch -M main
   git push -u origin main
   ```

   **Nota:** Si te pide autenticación, usa un **Personal Access Token**:
   - Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token"
   - Permisos mínimos: `repo` (todo)
   - Copia el token
   - En terminal, pega el token cuando pida contraseña

7. ¡Listo! Recarga **github.com/TU_USUARIO/miede-ai-leaders** — verás todos tus archivos ahí.

---

## PASO 4: Conectar con Vercel (1 minuto)

1. Ve a **vercel.com** → **Sign up/Login** (usa tu GitHub)

2. Una vez logueado, click en **"Add New" → "Project"**

3. GitHub te pedirá conectar. Click en **"Connect Git Repository"** → **"Continue"**

4. Verás un listado de tus repos. **Busca y selecciona** `miede-ai-leaders`

5. En la pantalla "Import Project":
   - **Project Name:** `miede-ai-leaders` (auto-llenado)
   - **Framework Preset:** `React` (auto-detectado)
   - **Root Directory:** `.` (déjalo en blanco = raíz)
   - **Environment Variables:** Déjalo vacío (no necesitamos)
   
6. Click **"Deploy"** → Vercel empezará a buildear (espera ~2 minutos)

7. ¡Listo! Cuando termine, verás:
   ```
   ✅ Deployment successful!
   https://miede-ai-leaders.vercel.app
   ```

   **Esa es tu URL pública.** 🎉

---

## PASO 5: Prueba tu app

1. Click en el link de Vercel o abre `https://miede-ai-leaders.vercel.app` en tu navegador

2. Deberías ver:
   - Header con el logo MIEDE AI Leaders
   - 6 tabs: Visión, Assessment, Programa, Tiers, Funnel, Financiero
   - Contenido interactivo con acordeones expandibles

3. ¡Navega! Todo debe funcionar sin errores.

---

## PASO 6: Deployments automáticos (bonus)

Ahora, **cada vez que hagas cambios:**

```bash
git add .
git commit -m "Actualización: [describe qué cambiaste]"
git push origin main
```

Vercel **automáticamente** detecta el push y redeploya en ~30 segundos. No tienes que hacer nada más.

---

## 🔧 Si algo falla

### Error: "Build failed"
- Vercel muestra los logs. Haz click en el deployment fallido
- Busca el error rojo en los logs
- Probablemente falte `npm install` — ejecuta:
  ```bash
  npm install
  npm run build
  ```
  Localmente, y haz `git push` de nuevo

### La app se carga pero está vacía / rota
- Abre DevTools (F12) → Console
- Busca errores rojos
- Probablemente sea un error de sintaxis en `App.jsx`

### "Cannot find module 'react'"
```bash
rm -rf node_modules
npm install
```

---

## 📱 Versión móvil

La app está diseñada para ser responsive. 

Para probarlo:
1. En Vercel, copia la URL
2. Abre en tu teléfono
3. O en desktop: F12 → Device Toggle (teléfono)

Deberías ver todo funcionar igual en móvil que en desktop.

---

## 🎯 Qué hacer ahora

✅ Los archivos están listos para descargar  
✅ Sigue los 6 pasos arriba  
✅ En 10 minutos tendrás una URL pública que puedes compartir

**Para compartir tu modelo de negocio con líderes:**
```
🔗 https://miede-ai-leaders.vercel.app
```

Eso es. Sin instalaciones extra, sin servidores propios. Solo GitHub + Vercel.

---

## 📞 Si tienes dudas

- **GitHub no conecta:** Revisa tu token de autenticación
- **Vercel no detecta React:** Asegúrate que `package.json` esté en la raíz (no en subcarpeta)
- **App no carga contenido:** Revisa el navegador console (F12)

¡Adelante! 🚀
