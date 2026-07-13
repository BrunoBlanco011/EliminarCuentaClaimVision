# Eliminación de cuenta - ClaimVision

Página estática con un formulario para que los usuarios de ClaimVision soliciten la
eliminación de su cuenta. El formulario se envía a través de [Formspree](https://formspree.io)
al correo `cynderdigital@gmail.com`, sin necesidad de backend propio.

## Configuración de Formspree

1. Crea una cuenta gratuita en https://formspree.io.
2. Crea un nuevo formulario y conéctalo a `cynderdigital@gmail.com` como destinatario.
3. Copia el ID del formulario (la parte final de la URL que te da Formspree, ej. `xyzabcd`).
4. En `index.html`, reemplaza `TU_FORM_ID` en el atributo `action` del `<form>` por ese ID:
   ```html
   <form id="delete-account-form" action="https://formspree.io/f/xyzabcd" method="POST">
   ```
5. Envía un formulario de prueba desde la página. Formspree enviará un correo de
   confirmación a `cynderdigital@gmail.com` la primera vez — hay que confirmarlo para
   que los siguientes envíos lleguen automáticamente.

## Estructura

- `index.html` — formulario (nombre de usuario, correo, motivo de eliminación).
- `styles.css` — estilos.
- `script.js` — envío por AJAX (sin recargar la página) y mensajes de éxito/error.

## Probar localmente

Puedes abrir `index.html` directamente en el navegador, o servirlo con cualquier
servidor estático, por ejemplo:

```bash
npx serve .
```

## Despliegue

Al ser un sitio 100% estático, se puede desplegar en cualquier hosting estático, por ejemplo:

- **GitHub Pages**: sube el repo y activa Pages apuntando a la rama/carpeta raíz.
- **Netlify** / **Vercel**: conecta el repositorio y despliega sin configuración adicional
  (no requiere build step).
