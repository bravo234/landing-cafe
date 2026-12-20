# ☕ Cerro Tostado · Landing page

Landing page para una tostaduría de café de especialidad **ficticia** en Valparaíso. Está hecha con HTML, CSS y JavaScript, sin frameworks.

🔗 **Demo en vivo:** https://bravo234.github.io/landing-cafe/

## 🎨 Decisiones de diseño

- **Paleta porteña**: azul, amarillo de ascensor, rosa de fachada y verde calamina, sacados de las casas de los cerros de Valparaíso.
- **Tipografía de letrero**: *Big Shoulders Display*, condensada como la señalética del puerto, combinada con *Work Sans* para el texto.
- **Elemento protagonista**: un cerro de casas de colores dibujado en SVG, con un ascensor que sube y baja por su riel en una animación CSS.
- **Cafés como etiquetas de carga**: cada origen aparece en una etiqueta con ojal, hecha con `clip-path`.

## ✨ Funcionalidades

- Armador de suscripción que **calcula el precio en vivo** según cantidad, molienda y frecuencia.
- Botones de opción accesibles, hechos con `<input type="radio">` y el selector `:has()`.
- Respeta `prefers-reduced-motion`: el ascensor se queda quieto si el usuario desactiva las animaciones.
- Metadatos Open Graph para que el enlace se vea bien al compartirlo, enlace para saltar al contenido y foco visible con teclado.
- Responsive desde 320 px.

## 🛠️ Tecnologías

HTML5 semántico · CSS (Grid, `clip-path`, `:has()`, animaciones) · SVG · JavaScript (`FormData`, `Intl.NumberFormat`)

---
Marca ficticia creada como proyecto de portafolio por [Gabriel V](https://github.com/bravo234).
