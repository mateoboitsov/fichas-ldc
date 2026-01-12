# Fichas de Construcción

Aplicación minimalista para crear fichas de construcción con checklist.

## Características

- **Título**: Campo editable para el nombre del proyecto
- **Responsable del equipo**: Campo para el responsable
- **Voluntarios**: Lista de voluntarios con posibilidad de agregar/eliminar
- **Tiempo estimado**: Input de tiempo para estimar duración
- **EPIS necesarios**: Checklist de EPIS con posibilidad de agregar/eliminar items
- **Materiales necesarios**: Checklist de materiales con posibilidad de agregar/eliminar items
- **Herramientas necesarios**: Checklist de herramientas con posibilidad de agregar/eliminar items
- **Paso a paso**: Checklist de pasos con posibilidad de agregar/eliminar items
- **Compartir**: Generar enlace compartido con código QR
- **Exportar PDF**: Generar PDF de la ficha
- **Vista compartida**: Modo interactivo para fichas compartidas

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Construcción

```bash
npm run build
```

## Uso en GitHub Codespaces

Este proyecto está configurado para funcionar en GitHub Codespaces. Simplemente:

1. Abre el repositorio en GitHub
2. Haz clic en "Code" > "Codespaces" > "Create codespace on main"
3. Espera a que se instalen las dependencias automáticamente
4. El servidor de desarrollo se iniciará automáticamente en el puerto 5173

## Tecnologías

- React 18
- Vite
- React Router DOM
- Lucide React (iconos)
- jsPDF (generación de PDFs)
- html2canvas (captura de pantalla)
- qrcode.react (códigos QR)
