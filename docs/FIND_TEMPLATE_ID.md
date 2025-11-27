# 🔍 Cómo Encontrar tu Template ID de EmailJS

## Método 1: Desde el Dashboard

1. Ve a [https://dashboard.emailjs.com/admin](https://dashboard.emailjs.com/admin)
2. Haz clic en **"Email Templates"** en el menú lateral
3. Haz clic en el template que creaste
4. El **Template ID** aparecerá en:
   - La URL del navegador (ej: `.../template/template_xxxxx`)
   - O en la parte superior de la página del template

## Método 2: Desde la Lista de Templates

1. Ve a **"Email Templates"**
2. En la lista de templates, verás una columna con el ID
3. El ID se verá como: `template_xxxxx` o `template_abc123`

## ⚠️ Importante

El Template ID es diferente al Service ID. Asegúrate de copiar el **Template ID**, no el Service ID.

## 📝 Variables que debe tener tu Template

Asegúrate de que tu template incluya estas variables:

- `{{from_name}}` - Nombre del remitente
- `{{from_email}}` - Email del remitente  
- `{{subject}}` - Asunto del mensaje
- `{{message}}` - Mensaje del usuario

## ✅ Ejemplo de Template

```
Subject: {{subject}}

Nuevo mensaje de contacto desde tu portafolio

De: {{from_name}}
Email: {{from_email}}

Asunto: {{subject}}

Mensaje:
{{message}}
```

