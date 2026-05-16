# 🌿 WebLucera – Proyecto Web para Casa Rural Lucera

WebLucera es un proyecto construido desde cero la página web de mi Casa Rural Lucera, con el objetivo de independizarme totalmente de WebConstructor y tener un sitio web propio, limpio, profesional y completamente gestionado por mí.  
---

## 📁 Estructura del proyecto

El proyecto está organizado en una estructura clara y modular para facilitar el mantenimiento y futuras ampliaciones:


- **css/** → estilos personalizados  
- **img/** → imágenes del sitio  
- **js/** → scripts del calendario y validaciones  
- **php/** → lógica del servidor (eventos, solicitudes, correo)  
- **vendor/** → librerías instaladas con Composer  
- **reservas.html** → formulario de solicitud y calendario  
- **index.html** → página principal  

---

## 🔧 Tecnologías utilizadas

- **HTML5** y **CSS3**  
- **JavaScript**  
- **PHP**  
- **PHPMailer**  
- **ICS Parser**  
- **Composer**  
- **Git + GitHub**  

---

## 📆 Integración del calendario de disponibilidad

El sistema de reservas muestra las fechas ocupadas en tiempo real gracias a la lectura de archivos **iCal (.ics)** provenientes de:

- Booking  
- EscapadaRural  

El archivo `php/eventos.php`:

- Lee los archivos .ics  
- Extrae los rangos de fechas ocupadas  
- Los convierte en un array  
- Los envía al frontend en formato JSON  

En el formulario, el JavaScript compara las fechas seleccionadas con las fechas ocupadas:

```js
const eventos = window._eventosCargados || [];

git init
git add .
git commit -m "Versión inicial del proyecto WebLucera"
git remote add origin https://github.com/crilitcun/WebLucera.git
git branch -M main
git push -u origin main



