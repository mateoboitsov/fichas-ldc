#!/bin/bash
# Script que se ejecuta después de crear el Codespace

echo "🚀 Configurando Fichas LDC..."

# Instalar dependencias
npm install

echo "✅ Configuración completada!"
echo ""
echo "Para iniciar el servidor de desarrollo, ejecuta:"
echo "  npm run dev"
echo ""
echo "El servidor estará disponible en el puerto 5173"
