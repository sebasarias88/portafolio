# 📧 Configuración de EmailJS para el Formulario de Contacto

Este documento explica cómo configurar EmailJS para que el formulario de contacto envíe correos reales.

## 🚀 Pasos para Configurar EmailJS

### 1. Crear una Cuenta en EmailJS

1. Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
2. Crea una cuenta gratuita (hasta 200 emails/mes gratis)
3. Verifica tu correo electrónico

### 2. Crear un Email Service

1. En el dashboard de EmailJS, ve a **Email Services**
2. Haz clic en **Add New Service**
3. Selecciona tu proveedor de correo (Gmail, Outlook, etc.)
4. Sigue las instrucciones para conectar tu cuenta de correo
5. **Copia el Service ID** (se verá como `service_xxxxx`)

### 3. Crear un Email Template

1. Ve a **Email Templates**
2. Haz clic en **Create New Template**
3. Usa este template como base:

```
Subject: {{subject}}

Mensaje de: {{from_name}}
Email: {{from_email}}

Asunto: {{subject}}

Mensaje:
{{message}}
```

4. **Variables del Template** (asegúrate de incluir estas):
   - `{{from_name}}` - Nombre del remitente
   - `{{from_email}}` - Email del remitente
   - `{{subject}}` - Asunto del mensaje
   - `{{message}}` - Mensaje del usuario

5. **Copia el Template ID** (se verá como `template_xxxxx`)

### 4. Obtener tu Public Key

1. Ve a **Account** → **General**
2. Encuentra tu **Public Key** (User ID)
3. **Copia el Public Key**

### 5. Configurar las Variables de Entorno

1. En la raíz del proyecto, crea un archivo `.env` (si no existe)
2. Agrega las siguientes variables con tus valores:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id_aqui
VITE_EMAILJS_TEMPLATE_ID=tu_template_id_aqui
VITE_EMAILJS_PUBLIC_KEY=tu_public_key_aqui
```

**Ejemplo:**
```env
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

### 6. Reiniciar el Servidor de Desarrollo

Después de crear el archivo `.env`, reinicia el servidor:

```bash
# Detén el servidor (Ctrl+C) y vuelve a iniciarlo
npm run dev
```

## ✅ Verificación

1. Abre el portafolio en el navegador
2. Ve a la sección de Contacto
3. Llena el formulario con datos de prueba
4. Envía el formulario
5. Revisa tu bandeja de entrada - deberías recibir el correo

## 🔒 Seguridad

- **NUNCA** subas el archivo `.env` al repositorio
- El archivo `.env` ya está en `.gitignore` para proteger tus credenciales
- Las credenciales de EmailJS son públicas (Public Key), pero aún así es buena práctica no compartirlas

## 🐛 Solución de Problemas

### El formulario muestra error al enviar

1. Verifica que todas las variables de entorno estén correctamente configuradas
2. Asegúrate de haber reiniciado el servidor después de crear el `.env`
3. Verifica que el Service ID, Template ID y Public Key sean correctos
4. Revisa la consola del navegador para ver errores específicos

### No recibo los correos

1. Verifica que el Email Service esté correctamente conectado
2. Revisa la carpeta de spam
3. Verifica que el template tenga todas las variables necesarias
4. Revisa el dashboard de EmailJS para ver si hay errores en los logs

## 📚 Recursos

- [Documentación de EmailJS](https://www.emailjs.com/docs/)
- [Guía de Integración React](https://www.emailjs.com/docs/examples/reactjs/)

## 💡 Nota

Si prefieres usar otro servicio de envío de correos (como Formspree, SendGrid, etc.), puedes modificar el archivo `src/features/contact/useContactForm.js` para usar ese servicio en su lugar.

