# Clima Vibes

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=for-the-badge) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=for-the-badge) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)

App del clima que consume la API gratuita de Open-Meteo. El fondo cambia de color según el cielo: despejado, nublado, lluvia, nieve, tormenta o noche.

**🔗 Demo en vivo:** https://estela-oviedo-data.github.io/clima-vibes/

![Captura de Clima Vibes en escritorio](images/captura-escritorio.png)

## ✨ Funcionalidades

- Búsqueda de cualquier ciudad (geocoding)
- Clima actual: temperatura, sensación, humedad y viento
- Pronóstico de 7 días
- Degradado de fondo según el código de clima
- Datos de ejemplo si no hay conexión

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid, animaciones, diseño responsive)
- JavaScript moderno (ES6+), sin frameworks ni librerías
- Fuentes de Google Fonts: Lexend

## 🧠 Lo que practiqué

- `fetch` + `async/await`
- Manejo de errores con `try/catch` y `throw`
- Encadenar dos APIs
- Optional chaining (`?.`)
- `encodeURIComponent`
- Atributos `data-*` controlando el CSS

## 🎨 Diseño

- **Paleta:** Degradados dinámicos: atardecer, lluvia, tormenta, nieve y noche
- **Tipografía:** Lexend
- Responsive desde 360 px, foco visible con teclado y respeto por `prefers-reduced-motion`.

<img src="images/captura-movil.png" alt="Vista en celular" width="260">

## 📁 Estructura

```
clima-vibes/
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/main.js
├── docs/DOCUMENTACION.md
├── images/              # capturas
├── tests/               # pruebas automáticas
└── version_history/CHANGELOG.md
```

## ▶️ Cómo verlo

1. Descargá o cloná el repositorio: `git clone https://github.com/estela-oviedo-data/clima-vibes.git`
2. Abrí `index.html` con doble clic, o usá la extensión **Live Server** de VS Code.

## ✅ Pruebas

Con Node.js instalado, desde la carpeta del proyecto:

```bash
node --test tests/test_estructura.mjs
```

Verifica SEO básico, semántica, accesibilidad de imágenes y que existan los archivos CSS y JS.

## 🚀 Próximas mejoras

- [ ] Usar la ubicación del navegador (Geolocation API)
- [ ] Guardar ciudades favoritas
- [ ] Gráfico de temperatura por hora

## 👩‍💻 Autora

**Estela Oviedo Cortez** — Desarrolladora Full Stack en formación.
[LinkedIn](https://www.linkedin.com/in/estela-oviedo-cortez-796303228) · [GitHub](https://github.com/estela-oviedo-data)

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).
