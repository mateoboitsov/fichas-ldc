# Configuración para GitHub Codespaces

Este proyecto está listo para usar en GitHub Codespaces.

## Pasos para publicar en Codespaces

### 1. Inicializar repositorio Git (si no lo has hecho)

```bash
git init
git add .
git commit -m "Initial commit: Fichas de construcción"
```

### 2. Crear repositorio en GitHub

1. Ve a [GitHub](https://github.com) y crea un nuevo repositorio
2. No inicialices con README, .gitignore o licencia (ya los tenemos)
3. Copia la URL del repositorio

### 3. Conectar el repositorio local con GitHub

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

### 4. Crear Codespace

1. Ve a tu repositorio en GitHub
2. Haz clic en el botón verde "Code"
3. Selecciona la pestaña "Codespaces"
4. Haz clic en "Create codespace on main"
5. Espera a que se configure el entorno (toma unos minutos)

### 5. Iniciar la aplicación

Una vez que el Codespace esté listo:

```bash
npm run dev
```

El servidor se iniciará automáticamente y GitHub te mostrará una notificación para abrir el puerto 5173 en tu navegador.

## Características del Codespace

- ✅ Node.js 18 preinstalado
- ✅ Dependencias instaladas automáticamente
- ✅ Puerto 5173 configurado para Vite
- ✅ Extensiones de VS Code recomendadas
- ✅ Formateo automático configurado

## Notas

- Los datos se guardan en `localStorage` del navegador
- El puerto 5173 se abre automáticamente cuando inicias el servidor
- Puedes compartir el Codespace con otros colaboradores
